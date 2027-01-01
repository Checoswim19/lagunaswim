"""Herramientas para construir, esqueletar, animar, renderizar y exportar personajes con bpy.
Unidades: metros. Z arriba, el personaje mira hacia -Y; su izquierda es +X."""
import math, os
import bpy
from mathutils import Vector


def nuevo():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def _activar(o):
    bpy.ops.object.select_all(action='DESELECT')
    o.select_set(True)
    bpy.context.view_layer.objects.active = o


def _lineal(h):
    h = h.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c] + [1]


def bola(p, r):
    """Elipsoide: r es un número o (rx, ry, rz)."""
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=20, location=p)
    o = bpy.context.object
    o.scale = (r, r, r) if isinstance(r, (int, float)) else r
    return o


def tramo(a, b, ra, rb):
    """Cono entre dos puntos con puntas redondas: brazos, piernas, cuello."""
    a, b = Vector(a), Vector(b)
    d = b - a
    bpy.ops.mesh.primitive_cone_add(vertices=32, radius1=ra, radius2=rb, depth=d.length, location=(a + b) / 2)
    o = bpy.context.object
    o.rotation_mode = 'QUATERNION'
    o.rotation_quaternion = d.to_track_quat('Z', 'Y')
    return [o, bola(a, ra), bola(b, rb)]


def _plano(piezas):
    for p in piezas:
        if isinstance(p, (list, tuple)):
            yield from _plano(p)
        else:
            yield p


def unir(piezas, nombre):
    """Junta piezas SIN fundirlas (accesorios)."""
    piezas = list(_plano(piezas))
    bpy.ops.object.select_all(action='DESELECT')
    for p in piezas:
        p.select_set(True)
    bpy.context.view_layer.objects.active = piezas[0]
    if len(piezas) > 1:
        bpy.ops.object.join()
    o = bpy.context.object
    o.name = nombre
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    return o


def fundir(piezas, nombre, voxel=.012, suave=6, triangulos=6000):
    """Funde las piezas en una sola piel continua, la suaviza y la deja ligera para el celular."""
    o = unir(piezas, nombre)
    m = o.modifiers.new('fundir', 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = voxel
    bpy.ops.object.modifier_apply(modifier=m.name)
    m = o.modifiers.new('suave', 'SMOOTH'); m.factor = .5; m.iterations = suave
    bpy.ops.object.modifier_apply(modifier=m.name)
    o.data.calc_loop_triangles()
    n = len(o.data.loop_triangles)
    if n > triangulos:
        m = o.modifiers.new('ligero', 'DECIMATE'); m.ratio = triangulos / n
        bpy.ops.object.modifier_apply(modifier=m.name)
    bpy.ops.object.shade_smooth()
    return o


def cortar(o, punto, normal, zona=None):
    """Mete una arista nítida donde el plano cruza la malla, para que dos colores no queden dentados.
    zona: función(x, y, z) -> bool que limita el corte. Úsalo antes de pintar."""
    import bmesh
    bm = bmesh.new(); bm.from_mesh(o.data)
    caras = [f for f in bm.faces if zona is None or any(zona(*v.co) for v in f.verts)]
    geo = list({v for f in caras for v in f.verts}) + list({e for f in caras for e in f.edges}) + caras
    bmesh.ops.bisect_plane(bm, geom=geo, plane_co=punto, plane_no=normal, dist=1e-5)
    bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 4])
    bm.to_mesh(o.data); bm.free()


def pintar(o, color, rugosidad=.55):
    """Color por cara. color: '#rrggbb' o función(x, y, z) del centro de la cara -> '#rrggbb'.
    En las fronteras entre colores usa cortar() antes."""
    f = color if callable(color) else (lambda x, y, z: color)
    capa = o.data.color_attributes.new('Color', 'BYTE_COLOR', 'CORNER')
    o.data.color_attributes.active_color = capa
    for p in o.data.polygons:
        c = _lineal(f(*p.center))
        for i in p.loop_indices:
            capa.data[i].color = c
    nombre = 'piel_%d' % round(rugosidad * 100)
    m = bpy.data.materials.get(nombre)
    if not m:
        m = bpy.data.materials.new(nombre)
        m.use_nodes = True
        n = m.node_tree.nodes
        b = next(x for x in n if x.type == 'BSDF_PRINCIPLED')
        b.inputs['Roughness'].default_value = rugosidad
        a = n.new('ShaderNodeVertexColor'); a.layer_name = 'Color'
        m.node_tree.links.new(a.outputs['Color'], b.inputs['Base Color'])
    o.data.materials.clear(); o.data.materials.append(m)
    return o


def esqueleto(huesos):
    """huesos: [(nombre, padre|None, cabeza, cola)], padres primero."""
    bpy.ops.object.armature_add(location=(0, 0, 0))
    a = bpy.context.object
    a.name = 'Esqueleto'
    bpy.ops.object.mode_set(mode='EDIT')
    e = a.data.edit_bones
    e.remove(e[0])
    for n, padre, c, k in huesos:
        b = e.new(n); b.head = c; b.tail = k
        if padre:
            b.parent = e[padre]
    bpy.ops.object.mode_set(mode='OBJECT')
    return a


def vestir(piel, arm, rigidos=()):
    """Pesos automáticos para la piel; rigidos = [(objeto, hueso)] siguen a un solo hueso.
    Falla en voz alta si queda algún vértice sin hueso."""
    bpy.ops.object.select_all(action='DESELECT')
    piel.select_set(True); arm.select_set(True)
    bpy.context.view_layer.objects.active = arm
    bpy.ops.object.parent_set(type='ARMATURE_AUTO')
    _activar(piel)
    bpy.ops.object.vertex_group_limit_total(group_select_mode='ALL', limit=4)
    bpy.ops.object.vertex_group_normalize_all(group_select_mode='ALL', lock_active=False)
    sueltos = sum(1 for v in piel.data.vertices if sum(g.weight for g in v.groups) < .5)
    if sueltos:
        raise RuntimeError('%d vértices sin hueso: acerca los huesos al centro del volumen' % sueltos)
    for o, hueso in rigidos:
        o.vertex_groups.new(name=hueso).add(range(len(o.data.vertices)), 1, 'REPLACE')
        o.parent = arm
        o.modifiers.new('Esqueleto', 'ARMATURE').object = arm


def animar(arm, nombre, cuadros, fps=30):
    """cuadros: {cuadro: {hueso: (x, y, z) en grados, ejes LOCALES del hueso}}.
    Lo que no se menciona queda en reposo. Para un ciclo repite el primer cuadro al final."""
    bpy.context.scene.render.fps = fps
    d = arm.animation_data or arm.animation_data_create()
    act = bpy.data.actions.new(nombre); act.use_fake_user = True
    d.action = act
    usados = {h for c in cuadros.values() for h in c}
    for f, pose in sorted(cuadros.items()):
        for h in usados:
            p = arm.pose.bones[h]; p.rotation_mode = 'XYZ'
            p.rotation_euler = [math.radians(v) for v in pose.get(h, (0, 0, 0))]
            p.keyframe_insert('rotation_euler', frame=f)
    ini, fin = min(cuadros), max(cuadros)
    pista = d.nla_tracks.new(); pista.name = nombre
    pista.strips.new(nombre, int(ini), act); pista.mute = True
    d.action = None
    for p in arm.pose.bones:
        p.rotation_mode = 'XYZ'; p.rotation_euler = (0, 0, 0)
    return ini, fin


def _ver(arm, nombre):
    for t in arm.animation_data.nla_tracks:
        t.mute = t.name != nombre


def _camara(mallas, lado, ancho, alto):
    pts = [o.matrix_world @ Vector(c) for o in mallas for c in o.bound_box]
    lo = Vector(min(p[i] for p in pts) for i in range(3)); hi = Vector(max(p[i] for p in pts) for i in range(3))
    c = (lo + hi) / 2
    dirs = {'frente': (0, -1, 0), 'lado': (1, 0, 0), 'atras': (0, 1, 0), 'tres_cuartos': (.7, -1, .25)}
    v = Vector(dirs[lado]).normalized()
    cam = bpy.data.objects.get('Camara') or bpy.data.objects.new('Camara', bpy.data.cameras.new('Camara'))
    if cam.name not in bpy.context.scene.collection.objects:
        bpy.context.scene.collection.objects.link(cam)
    cam.data.type = 'ORTHO'
    t = hi - lo
    w = max(t.x, t.y)
    cam.data.ortho_scale = max(t.z, w * alto / ancho) * 1.12 * (max(ancho, alto) / alto)
    cam.location = c + v * 10
    cam.rotation_euler = (-v).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.scene.camera = cam


def _luces():
    s = bpy.context.scene
    if not s.world:
        s.world = bpy.data.worlds.new('Mundo')
    s.world.use_nodes = True
    for n in s.world.node_tree.nodes:
        if n.type == 'BACKGROUND':
            n.inputs[0].default_value = (.75, .85, 1, 1); n.inputs[1].default_value = .55
    for n, rot, e in (('sol', (50, 0, 35), 2.6), ('contra', (-60, 0, 20), 1.6)):
        if n not in bpy.data.objects:
            l = bpy.data.lights.new(n, 'SUN'); l.energy = e; l.angle = .2
            o = bpy.data.objects.new(n, l); o.rotation_euler = [math.radians(r) for r in rot]
            s.collection.objects.link(o)


def renderizar(ruta, lado='frente', arm=None, accion=None, cuadro=1, ancho=480, alto=640, muestras=24):
    """PNG con fondo transparente (sirve directo para comparar.py)."""
    import addon_utils
    addon_utils.enable('cycles')
    s = bpy.context.scene
    if arm and arm.animation_data:
        _ver(arm, accion)
        for p in arm.pose.bones:    # que no se herede la pose de otra acción
            p.rotation_euler = (0, 0, 0)
    s.frame_set(int(cuadro))
    _luces()
    _camara([o for o in s.objects if o.type == 'MESH'], lado, ancho, alto)
    s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'
    s.cycles.samples = muestras; s.cycles.use_denoising = False
    s.render.film_transparent = True
    s.view_settings.view_transform = 'Standard'
    s.render.resolution_x, s.render.resolution_y = ancho, alto
    s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'
    s.render.filepath = os.path.abspath(ruta)
    bpy.ops.render.render(write_still=True)
    return ruta


def hoja(rutas, salida, fondo=(58, 44, 30)):
    """Pega varios renders en una sola imagen para revisarlos de un vistazo."""
    import cv2, numpy as np
    filas = []
    for r in rutas:
        i = cv2.imread(r, cv2.IMREAD_UNCHANGED).astype(float)
        a = i[..., 3:] / 255
        filas.append((i[..., :3] * a + np.array(fondo) * (1 - a)).astype('uint8'))
    cv2.imwrite(salida, np.hstack(filas))


def exportar(ruta, arm=None):
    """GLB con piel, esqueleto y una animación por acción."""
    s = bpy.context.scene
    if arm and arm.animation_data:
        for t in arm.animation_data.nla_tracks:
            t.mute = False
    s.frame_set(1)
    bpy.ops.object.select_all(action='DESELECT')
    for o in s.objects:
        o.select_set(o.type in ('MESH', 'ARMATURE'))
    bpy.ops.export_scene.gltf(filepath=os.path.abspath(ruta), export_format='GLB', use_selection=True,
                              export_animations=arm is not None, export_animation_mode='NLA_TRACKS',
                              export_vertex_color='MATERIAL')
    return os.path.getsize(ruta)

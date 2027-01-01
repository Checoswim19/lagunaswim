"""Ejemplo completo: waterpolista con gorro, traje, esqueleto y dos animaciones.
Uso: ejemplo_waterpolista.py carpeta_de_salida"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import estudio as E

sal = sys.argv[1]; os.makedirs(sal, exist_ok=True)
E.nuevo()
PIEL, TRAJE, GORRO, ORO = '#c98f68', '#0b2a5b', '#1456b8', '#f2b632'

piezas = [
    E.bola((0, 0, 1.63), (.088, .102, .125)), E.bola((0, -.045, 1.575), (.062, .068, .06)),
    E.bola((0, -.105, 1.615), (.016, .024, .024)),
    E.tramo((0, .01, 1.42), (0, 0, 1.56), .066, .058),
    E.bola((0, 0, 1.32), (.185, .112, .16)), E.bola((0, .005, 1.12), (.145, .095, .2)),
    E.tramo((0, .005, 1.24), (0, .005, .98), .125, .115),
    E.bola((0, .005, .96), (.158, .108, .12)),
]
for s in (1, -1):
    piezas += [
        E.bola((s * .075, -.055, 1.345), (.095, .062, .07)), E.tramo((s * .06, .01, 1.455), (s * .19, .005, 1.41), .05, .066),
        E.bola((s * .2, 0, 1.4), .075),
        E.tramo((s * .21, 0, 1.39), (s * .43, 0, 1.2), .057, .043),
        E.tramo((s * .43, 0, 1.2), (s * .63, -.02, 1.03), .044, .03),
        E.bola((s * .675, -.025, .99), (.045, .03, .045)),
        E.tramo((s * .69, -.025, .98), (s * .745, -.03, .925), .022, .014),
        E.tramo((s * .66, -.05, .985), (s * .675, -.085, .945), .017, .012),
        E.tramo((s * .085, 0, .9), (s * .105, 0, .5), .09, .056),
        E.tramo((s * .105, 0, .5), (s * .11, .015, .1), .057, .037), E.bola((s * .107, .03, .37), (.052, .055, .11)),
        E.tramo((s * .11, .02, .055), (s * .125, -.13, .035), .042, .028),
    ]
cuerpo = E.fundir(piezas, 'Cuerpo')
# traje: cintura recta y piernas en diagonal
CIN, TIRO, SUBE = .985, .8, .75
zona = lambda x, y, z: abs(x) < .24 and .74 < z < 1.02
E.cortar(cuerpo, (0, 0, CIN), (0, 0, 1), zona)
for s in (1, -1):
    E.cortar(cuerpo, (0, 0, TIRO), (-s * SUBE, 0, 1), lambda x, y, z, s=s: zona(x, y, z) and x * s > -.005)
E.pintar(cuerpo, lambda x, y, z: TRAJE if zona(x, y, z) and TIRO + SUBE * abs(x) < z < CIN else PIEL)

# accesorios: cada uno es su propia malla y sigue a la cabeza
cas = E.bola((0, .008, 1.655), (.1, .113, .118)); gorro = E.unir([cas], 'Gorro')
import bmesh
bm = bmesh.new(); bm.from_mesh(gorro.data)
bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, -.04, 1.655), plane_no=(0, .6, 1), clear_inner=True)
bm.to_mesh(gorro.data); bm.free()
E._activar(gorro); m = gorro.modifiers.new('g', 'SOLIDIFY'); m.thickness = .004; E.bpy.ops.object.modifier_apply(modifier='g')
E.bpy.ops.object.shade_smooth(); E.pintar(gorro, GORRO, .35)
orejas = E.unir([E.bola((s * .099, .005, 1.615), (.014, .035, .04)) for s in (1, -1)], 'Orejeras')
E.bpy.ops.object.shade_smooth(); E.pintar(orejas, ORO, .35)
ojos = E.unir([E.bola((s * .034, -.088, 1.632), (.013, .01, .011)) for s in (1, -1)], 'Ojos')
E.bpy.ops.object.shade_smooth(); E.pintar(ojos, '#1c1410', .2)

H = [('cadera', None, (0, 0, .92), (0, 0, 1.06)), ('torso', 'cadera', (0, 0, 1.06), (0, 0, 1.4)),
     ('cuello', 'torso', (0, 0, 1.42), (0, 0, 1.54)), ('cabeza', 'cuello', (0, 0, 1.54), (0, 0, 1.74))]
for n, s in (('I', 1), ('D', -1)):
    H += [('brazo' + n, 'torso', (s * .2, 0, 1.4), (s * .43, 0, 1.2)), ('antebrazo' + n, 'brazo' + n, (s * .43, 0, 1.2), (s * .63, -.02, 1.03)),
          ('mano' + n, 'antebrazo' + n, (s * .63, -.02, 1.03), (s * .74, -.03, .93)),
          ('muslo' + n, 'cadera', (s * .085, 0, .9), (s * .105, 0, .5)), ('pierna' + n, 'muslo' + n, (s * .105, 0, .5), (s * .11, .015, .09)),
          ('pie' + n, 'pierna' + n, (s * .11, .015, .09), (s * .125, -.13, .035))]
arm = E.esqueleto(H)
E.vestir(cuerpo, arm, [(gorro, 'cabeza'), (orejas, 'cabeza'), (ojos, 'cabeza')])
SALUDO = {'brazoD': (0, 0, 95), 'antebrazoD': (0, 0, 35)}
E.animar(arm, 'saludo', {1: {**SALUDO}, 12: {'brazoD': (0, 0, 95), 'antebrazoD': (0, 0, 75)}, 24: {**SALUDO}})
P = lambda s: {'musloI': (28 * s, 0, 0), 'musloD': (-28 * s, 0, 0), 'brazoI': (0, 0, 0)}
E.animar(arm, 'patada', {1: P(1), 10: P(-1), 20: P(1)})

vistas = [E.renderizar(f'{sal}/{v}.png', v) for v in ('frente', 'tres_cuartos', 'lado', 'atras')]
vistas.append(E.renderizar(f'{sal}/saludo.png', 'frente', arm, 'saludo', 12))
vistas.append(E.renderizar(f'{sal}/patada.png', 'lado', arm, 'patada', 1))
E.hoja(vistas, f'{sal}/hoja.png')
print('GLB', E.exportar(f'{sal}/waterpolista.glb', arm), 'bytes')

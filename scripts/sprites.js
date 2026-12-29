/**
 * sprites.js — pixel art original, escrito como texto.
 *
 * Cada sprite es una lista de filas donde cada letra es un color de su paleta
 * y el punto "." es transparente. Se puede editar en cualquier editor de texto:
 * cambia una letra y cambia el dibujo. Todas las filas de un sprite deben medir
 * lo mismo (hay una comprobación automática al cargar).
 *
 * Al iniciar, cada sprite se "cocina" una sola vez en un lienzo fuera de pantalla
 * y luego se dibuja con drawImage, que es muchísimo más rápido que pintar
 * píxel por píxel en cada cuadro.
 */

/* ---------------------------------------------------------------
   PALETAS
   --------------------------------------------------------------- */
const P_JOSE = {
  p: "#ff5470", P: "#c2264a",           // gorra y visera
  s: "#ffd9a0", o: "#2b1b3d",           // piel y ojos
  c: "#38bdf8", C: "#0e7fb8",           // polo
  b: "#2c2a6b", z: "#171533",           // pantalón y zapatos
  m: "#ffd166",                          // mochila
};
const P_GAVIOTA = { w: "#f2f6ff", g: "#b9c6da", y: "#ffb020", k: "#241a2e" };
const P_ANCLA   = { a: "#9fb4c7", A: "#6c8195", r: "#e8654f", k: "#241a2e", w: "#ffffff" };
const P_CONTE   = { c: "#ff7847", C: "#c14a22", k: "#241a2e", w: "#ffffff", y: "#ffd166" };
const P_PULPO   = { p: "#a45cff", P: "#6b2fb5", w: "#ffffff", k: "#241a2e", y: "#ffd166" };
const P_PALOMA  = { g: "#9aa7c7", G: "#6b769a", w: "#eef2ff", y: "#ffb020", k: "#241a2e", v: "#67e8c3" };
const P_COMETA  = { r: "#ff5470", y: "#ffd166", c: "#38bdf8", k: "#241a2e", w: "#ffffff" };
const P_CONO    = { n: "#ff9f45", N: "#d96a1c", w: "#ffffff", k: "#241a2e" };
const P_COMBI   = { c: "#4ade80", C: "#1f9d5a", v: "#bde8ff", k: "#241a2e", y: "#ffd166", w: "#ffffff", r: "#ff5470" };
const P_OBJ     = { y: "#ffd166", Y: "#c9922a", w: "#fff6d8", k: "#241a2e",
                    r: "#ff5470", g: "#4ade80", c: "#38bdf8", s: "#f2f6ff", b: "#2c2a6b" };

/* ---------------------------------------------------------------
   PERSONAJE — José, el cachimbo economista (11 × 15)
   --------------------------------------------------------------- */
const JOSE_QUIETO = [
  "...ppppp...",
  "..ppppppp..",
  ".PPPPPPPPP.",
  "..sssssss..",
  "..sosssos..",
  "..sssssss..",
  "...sssss...",
  ".mcccccccm.",
  ".mcccccccm.",
  ".mcccccccm.",
  "..CCCCCCC..",
  "..bbbbbbb..",
  "..bbb.bbb..",
  "..bbb.bbb..",
  ".zzz...zzz.",
];
const JOSE_PASO_A = [
  "...ppppp...",
  "..ppppppp..",
  ".PPPPPPPPP.",
  "..sssssss..",
  "..sosssos..",
  "..sssssss..",
  "...sssss...",
  ".mcccccccm.",
  ".mcccccccm.",
  ".mcccccccm.",
  "..CCCCCCC..",
  "..bbbbbbb..",
  "..bbbbbb...",
  "...bb.bbb..",
  "..zzz..zzz.",
];
const JOSE_PASO_B = [
  "...ppppp...",
  "..ppppppp..",
  ".PPPPPPPPP.",
  "..sssssss..",
  "..sosssos..",
  "..sssssss..",
  "...sssss...",
  ".mcccccccm.",
  ".mcccccccm.",
  ".mcccccccm.",
  "..CCCCCCC..",
  "..bbbbbbb..",
  "...bbbbbb..",
  "..bbb.bb...",
  ".zzz..zzz..",
];
const JOSE_SALTA = [
  "...ppppp...",
  "..ppppppp..",
  ".PPPPPPPPP.",
  "..sssssss..",
  "..sosssos..",
  "..sssssss..",
  "s..sssss..s",
  "smcccccccms",
  ".mcccccccm.",
  ".mcccccccm.",
  "..CCCCCCC..",
  "..bbbbbbb..",
  ".bbb...bbb.",
  ".bb.....bb.",
  "zzz.....zzz",
];

/* ---------------------------------------------------------------
   BICHOS DEL CALLAO (14 × 12)
   --------------------------------------------------------------- */
const GAVIOTA = [
  "....wwwww.....",
  "...wwwwwww....",
  "..wwkwwwwww...",
  "..wwwwwwwwyy..",
  ".wwwwwwwwwy...",
  ".gwwwwwwww....",
  ".ggwwwwww.....",
  "..gggwww......",
  "...gggg.......",
  "....y..y......",
  "....y..y......",
  "...yy..yy.....",
];
const ANCLA = [
  "....aaaa......",
  "...akkkka.....",
  "...akwwka.....",
  "....aaaa......",
  "..aaaaaaaa....",
  "....aAAa......",
  "....aAAa......",
  "..r.aAAa.r....",
  ".rrraAAarrr...",
  ".rraaAAaarr...",
  "..raaaaaar....",
  "...aa..aa.....",
];
const CONTENEDOR = [
  "..cccccccccc..",
  ".cCCCCCCCCCCc.",
  ".cwkcccccckwc.",
  ".cCCCCCCCCCCc.",
  ".cyyccccccyyc.",
  ".cCCCCCCCCCCc.",
  ".ccccwwwwcccc.",
  ".cCCCCCCCCCCc.",
  ".cccccccccccc.",
  "..CCCCCCCCCC..",
  "...cc....cc...",
  "...cc....cc...",
];
const PULPO = [  // jefe del Callao (20 × 16)
  ".....pppppppp.......",
  "...pppppppppppp.....",
  "..pppppppppppppp....",
  "..ppwwwppppwwwpp....",
  "..ppwkwppppwkwpp....",
  "..ppwwwppppwwwpp....",
  "..pppppppppppppp....",
  "..ppppyyyyyypppp....",
  "..pppppppppppppp....",
  "...pppppppppppp.....",
  "..PppPppPppPppP.....",
  ".PpP.PpP.PpP.PpP....",
  ".Pp...Pp...Pp..P....",
  ".P.....P....P.......",
  "....................",
  "....................",
];

/* ---------------------------------------------------------------
   BICHOS DE SAN MIGUEL (14 × 12)
   --------------------------------------------------------------- */
const PALOMA = [
  "....gggg......",
  "...ggggggg....",
  "..ggkgggggg...",
  "..gggggggyy...",
  ".Gggggggg.....",
  ".GGgggggg.....",
  ".GGGwwwgg.....",
  "..GGGwwg......",
  "...GGGg.......",
  "....y..y......",
  "....y..y......",
  "...vv..vv.....",
];
const COMETA = [
  "......r.......",
  ".....rrr......",
  "....rryyr.....",
  "...rryyyyr....",
  "..rryyccyyr...",
  ".rryycckcyyr..",
  "..ryycccyyr...",
  "...ryyyyyr....",
  "....ryyyr.....",
  ".....rwr......",
  "......w.......",
  ".....w.w......",
];
const CONO = [
  "......nn......",
  "......nn......",
  ".....nnnn.....",
  ".....nwwn.....",
  "....nnwwnn....",
  "....nkkkkn....",
  "...nnnnnnnn...",
  "...nwwwwwwn...",
  "..nnnnnnnnnn..",
  "..NNNNNNNNNN..",
  ".NNNNNNNNNNNN.",
  ".NNNNNNNNNNNN.",
];
const COMBI = [  // jefe de San Miguel (20 × 16)
  "....cccccccccccc....",
  "...ccccccccccccccc..",
  "..cvvvvcccvvvvcccc..",
  "..cvvvvcccvvvvcccc..",
  "..cccccccccccccccc..",
  "..cyycccccccccyycc..",
  "..cccccccccccccccc..",
  "..crrccccccccccrcc..",
  "..cccccccccccccccc..",
  "..CCCCCCCCCCCCCCCC..",
  "..CCwwCCCCCCCwwCCC..",
  "...CkkkC....CkkkC...",
  "...CkkkC....CkkkC...",
  "....kkk......kkk....",
  "....................",
  "....................",
];

/* ---------------------------------------------------------------
   OBJETOS (12 × 12)
   --------------------------------------------------------------- */
const MONEDA_A = [
  "....yyyy....",
  "..yyYYYYyy..",
  "..yYwwwwYy..",
  ".yYwwYYwwYy.",
  ".yYwYYYYwYy.",
  ".yYwYYYYwYy.",
  ".yYwYYYYwYy.",
  ".yYwYYYYwYy.",
  ".yYwwYYwwYy.",
  "..yYwwwwYy..",
  "..yyYYYYyy..",
  "....yyyy....",
];
const MONEDA_B = [
  ".....yy.....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  ".....yy.....",
];
const BLOQUE = [
  "YYYYYYYYYYYY",
  "YyyyyyyyyyyY",
  "YyykkkkkyyyY",
  "YyykkykkyyyY",
  "YyyyyykkyyyY",
  "YyyyykkyyyyY",
  "YyyykkyyyyyY",
  "YyyyyyyyyyyY",
  "YyyykkyyyyyY",
  "YyyykkyyyyyY",
  "YyyyyyyyyyyY",
  "YYYYYYYYYYYY",
];
const BLOQUE_USADO = [
  "kkkkkkkkkkkk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kkkkkkkkkkkk",
];
const PUA = [
  "............",
  "............",
  "............",
  "............",
  "..s......s..",
  "..ss....ss..",
  ".sss.s..sss.",
  ".sss.ss.sss.",
  "ssssssssssss",
  "ssssssssssss",
  "bbbbbbbbbbbb",
  "bbbbbbbbbbbb",
];
const ITEM_VIDA = [   // 1-UP que sale de un bloque
  "............",
  "..rr....rr..",
  ".rrrr..rrrr.",
  "rrrrrrrrrrrr",
  "rrrrrrrrrrrr",
  "rrrrrrrrrrrr",
  ".rrrrrrrrrr.",
  "..rrrrrrrr..",
  "...rrrrrr...",
  "....rrrr....",
  ".....rr.....",
  "............",
];
const ITEM_ESTRELLA = [   // vuelve grande a José
  ".....yy.....",
  "....yyyy....",
  "....yyyy....",
  "yyyyyyyyyyyy",
  ".yyyyyyyyyy.",
  "..yyyyyyyy..",
  "..yyywwyyy..",
  "..yyyyyyyy..",
  ".yyyy..yyyy.",
  ".yyy....yyy.",
  "..y......y..",
  "............",
];
/* ---------------------------------------------------------------
   BICHOS DE PUEBLO LIBRE (14 × 12)
   --------------------------------------------------------------- */
const CUY = [
  "..............",
  "...bbbbbb.....",
  "..bbbbbbbb....",
  ".bbkbbbbbbb...",
  ".bbbbbbbbbbb..",
  ".wwbbbbbbbbb..",
  ".wwwbbbbbbbb..",
  "..wwbbbbbbb...",
  "...wwwbbbb....",
  "....y..y......",
  "....y..y......",
  "...yy..yy.....",
];
const P_CUY = { b: "#a8703f", k: "#241a2e", w: "#f2f6ff", y: "#ffb020" };

const FAROL = [   // farol colonial que se apagó de tanto discutir
  ".....kk.....",
  "....kkkk....",
  "...kyyyyk...",
  "..kyyyyyyk..",
  "..kyywwyyk..",
  "..kyywwyyk..",
  "..kyyyyyyk..",
  "...kyyyyk...",
  "....kkkk....",
  ".....kk.....",
  ".....kk.....",
  "....kkkk....",
];
const P_FAROL = { k: "#3b2a1a", y: "#ffd166", w: "#fff6d8" };

const TORITO = [  // Torito de Pucará: jefe de Pueblo Libre (20 × 16)
  "....................",
  "...cc..........cc...",
  "..cccc........cccc..",
  "...rrrrrrrrrrrrrr...",
  "..rrwwrrrrrrwwrrrr..",
  "..rrwkrrrrrrwkrrrr..",
  "..rrrrrrrrrrrrrrrr..",
  "..rryyrrrrrryyrrrr..",
  "..rrrrrrrrrrrrrrrr..",
  "..rrrggrrrrggrrrrr..",
  "..rrrrrrrrrrrrrrrr..",
  "..rrrrrrrrrrrrrrrr..",
  "...kk..kk..kk..kk...",
  "...kk..kk..kk..kk...",
  "....................",
  "....................",
];
const P_TORITO = { r: "#d9552f", c: "#f2e2c4", w: "#ffffff", k: "#241a2e", y: "#ffd166", g: "#4ade80" };

const FLOR = [   // la flor del Campo de Marte (12 × 12)
  "............",
  "....ppp.....",
  "...ppppp....",
  "..ppyyyypp..",
  "..ppywwypp..",
  "..ppyyyypp..",
  "...ppppp....",
  "....ppp.....",
  ".....g......",
  "....gg......",
  ".....g......",
  "....ggg.....",
];
const P_FLOR = { p: "#ff5ea8", y: "#ffd166", w: "#fff6d8", g: "#3f9d55" };

const BANCA = [   // banca del parque, hecha de barritas discretas (14 × 12)
  "..............",
  "..............",
  ".mmmmmmmmmmmm.",
  ".m..........m.",
  ".mmmmmmmmmmmm.",
  "..............",
  "mmmmmmmmmmmmmm",
  "mmmmmmmmmmmmmm",
  ".k..........k.",
  ".k..........k.",
  ".k..........k.",
  ".kk........kk.",
];
const P_BANCA = { m: "#c98a5e", k: "#3b2a1a" };

const ARDILLA = [   // ardilla de cola curva: su area nunca llega a 1 (13 × 12)
  ".........ttt.",
  "........tt.tt",
  "..bb....tt.tt",
  ".bbbb...tt.tt",
  ".bkbb...ttttt",
  ".bbbbbbbtttt.",
  "..bbbbbbbbtt.",
  "..wbbbbbbbtt.",
  "..wwbbbbbtt..",
  "...wwbbbb....",
  "...kk..kk....",
  "..kkk..kkk...",
];
const P_ARDILLA = { b: "#b5651d", t: "#d98c3f", k: "#241a2e", w: "#f2f6ff" };

const MONUMENTO = [  // jefe de Jesús María: el monumento que no acumula (20 × 16)
  "........cccc........",
  ".......cccccc.......",
  ".......ckkckc.......",
  ".......cccccc.......",
  "....c...cccc...c....",
  "....cccccccccccc....",
  "........cccc........",
  ".......cccccc.......",
  ".......cccccc.......",
  "......cccccccc......",
  ".....gggggggggg.....",
  "....gggggggggggg....",
  "....gggyyyyyyggg....",
  "....gggggggggggg....",
  "...gggggggggggggg...",
  "...gggggggggggggg...",
];
const P_MONUMENTO = { c: "#9db4c0", g: "#6b7683", k: "#2b3440", y: "#ffd166" };

const GLOBO = [   // globo de la feria: busca su percentil en la zona equivocada (12 × 12)
  "....rrrr....",
  "...rrrrrr...",
  "..rrrrrrrr..",
  "..rrrrwwrr..",
  "..rrrrrrrr..",
  "...rrrrrr...",
  "....rrrr....",
  ".....rr.....",
  ".....kk.....",
  "......k.....",
  ".....k......",
  "......k.....",
];
const P_GLOBO = { r: "#e0396b", w: "#ffd9e4", k: "#f2f6ff" };

const DIANA = [   // tiro al blanco: todos los tiros valen igual para ella (12 × 12)
  "............",
  "...rrrrrr...",
  "..rwwwwwwr..",
  ".rwwrrrrwwr.",
  ".rwrrwwrrwr.",
  ".rwrwkkwrwr.",
  ".rwrwkkwrwr.",
  ".rwrrwwrrwr.",
  ".rwwrrrrwwr.",
  "..rwwwwwwr..",
  "...rrrrrr...",
  "............",
];
const P_DIANA = { r: "#e0396b", w: "#f2f6ff", k: "#ffd166" };

const ALGODON = [   // algodón de azúcar: con la colita para un solo lado (12 × 12)
  "............",
  "...ppppp....",
  "..ppppppp...",
  ".ppppppppp..",
  ".ppppppppp..",
  "..ppppppp...",
  "...ppppp....",
  "....www.....",
  ".....w......",
  ".....w......",
  ".....w......",
  "............",
];
const P_ALGODON = { p: "#f472b6", w: "#e8dcc0" };

const PAYASO = [  // jefe de Lince: el payaso de Pearson (20 × 16)
  "...rr..........rr...",
  "..rrrr........rrrr..",
  "..rrrrr......rrrrr..",
  "....ccccccccccc.....",
  "...ccccccccccccc....",
  "...cckkccccckkcc....",
  "...ccccccccccccc....",
  "...cccccrrrccccc....",
  "...cckkkkkkkkkcc....",
  "....ccccccccccc.....",
  "......bbbbbbb.......",
  ".....bbyyyyybb......",
  "....bbbyyyyybbb.....",
  "....bbbbbbbbbbb.....",
  ".....bb.....bb......",
  "....kkk.....kkk.....",
];
const P_PAYASO = { r: "#e0396b", c: "#f7e3d0", k: "#241a2e", b: "#5b8ff0", y: "#ffd166" };

const MALETIN = [   // maletín de oficina: nunca devuelve lo que saca (12 × 12)
  "............",
  "....kkkk....",
  "....k..k....",
  "..bbbbbbbb..",
  "..bbbbbbbb..",
  "..bbbbbbbb..",
  "..bbbyybbb..",
  "..bbbyybbb..",
  "..bbbbbbbb..",
  "..bbbbbbbb..",
  "..bbbbbbbb..",
  "............",
];
const P_MALETIN = { b: "#7a4a2c", k: "#3b2a1a", y: "#ffd166" };

const CORBATA = [   // corbata de San Isidro: sigue buscando su primer éxito (12 × 12)
  "............",
  "...ww..ww...",
  "...wwwwww...",
  "....rrrr....",
  "....rrrr....",
  "....rrrr....",
  "...rrrrrr...",
  "...rrrrrr...",
  "...rrrrrr...",
  "....rrrr....",
  ".....rr.....",
  "............",
];
const P_CORBATA = { r: "#c02d4a", w: "#f2f6ff" };

const CAFE = [   // café del Olivar: llega en promedio cada tantos minutos (12 × 12)
  "............",
  "...vvv......",
  "..v.v.v.....",
  "............",
  ".wwwwwwww...",
  ".wkkkkkkw...",
  ".wkkkkkkwww.",
  ".wkkkkkkw.w.",
  ".wkkkkkkwww.",
  "..wwwwwww...",
  "...wwwww....",
  "............",
];
const P_CAFE = { w: "#f2f6ff", k: "#5b3a22", v: "#c9d4e0" };

const EJECUTIVO = [  // jefe de San Isidro: el ejecutivo binomial (20 × 16)
  ".......kkkkkk.......",
  "......kkkkkkkk......",
  "......ccccccccc.....",
  ".....ccccccccccc....",
  ".....cckkcccckkcc...",
  ".....ccccccccccc....",
  ".....ccckkkkkccc....",
  "......ccccccccc.....",
  "....nnnnwwwnnnn.....",
  "...nnnnnwrwnnnnn....",
  "...nnnnnwrwnnnnn....",
  "...nnnnnnwnnnnnn....",
  "...nnnnnnnnnnnnn....",
  "...nnnn.....nnnn....",
  "...nnnn.....nnnn....",
  "..kkkkk.....kkkkk...",
];
const P_EJECUTIVO = { k: "#241a2e", c: "#f7d9bd", n: "#2f3a56", w: "#f2f6ff", r: "#c02d4a" };

const ITEM_CEVICHE = [   // plato de ceviche: una vida más
  "............",
  "....gg......",
  "...ggg......",
  "..wwwwwwww..",
  ".wwrrwwrrww.",
  "wwwwwwwwwwww",
  "wwwwwwwwwwww",
  ".wwwwwwwwww.",
  "..wwwwwwww..",
  "...YYYYYY...",
  "............",
  "............",
];
const ITEM_RAYO = [      // chicha energética: velocidad por unos segundos
  "......yy....",
  ".....yyy....",
  "....yyy.....",
  "...yyyy.....",
  "..yyyyyyy...",
  ".....yyy....",
  "....yyy.....",
  "...yyy......",
  "..yyy.......",
  ".yy.........",
  "............",
  "............",
];
const ITEM_FOCO = [      // pista para usar en una pregunta
  "....wwww....",
  "..wwyyyyww..",
  ".wyyyyyyyyw.",
  ".wyyyyyyyyw.",
  ".wyyyyyyyyw.",
  "..wyyyyyyw..",
  "...wyyyyw...",
  "....kkkk....",
  "....wwww....",
  "....kkkk....",
  ".....kk.....",
  "............",
];
const MOTOTAXI = [   // torito: el vehículo del primer distrito (24 × 14)
  ".......rrrrrrrrrr.......",
  "......rrrrrrrrrrrr......",
  "......RRRRRRRRRRRR......",
  "......r..........r......",
  "...mmmm..........r......",
  "..mvvvm..........r......",
  "..mvvvmmmmmmmmmmmm......",
  "..mmmmmmmmmmmmmmmm......",
  "..mmmmmmmmmmmmmmmm......",
  "...kk........kk.........",
  "..kkkk......kkkk........",
  "..kkkk......kkkk........",
  "...kk........kk.........",
  "........................",
];
const P_MOTO = { r: "#ff5470", R: "#c2264a", m: "#4a5568", v: "#dff4ff", k: "#241a2e", y: "#ffd166" };

const LIMOSINA = [   // para los distritos más pitucos (32 × 12)
  "........kkkkkkkkkkkkkk..........",
  "......kkvvkkvvkkvvkkkk..........",
  "....kkkkkkkkkkkkkkkkkkkk........",
  "..kkkkkkkkkkkkkkkkkkkkkkkkkk....",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkky..",
  "KKKKKKKKKKKKKKKKKKKKKKKKKKKKKy..",
  "KKKKKKKKKKKKKKKKKKKKKKKKKKKKK...",
  "..nnn................nnn........",
  ".nnnnn..............nnnnn.......",
  ".nnwnn..............nnwnn.......",
  ".nnnnn..............nnnnn.......",
  "..nnn................nnn........",
];
const P_LIMO = { k: "#20202e", K: "#12121c", v: "#9fd6f5", y: "#ffd166", w: "#ffffff", n: "#2c2c3a" };

const TAXI = [   // el taxi amarillo de toda la vida (22 × 12)
  "......yyyyyyy.........",
  ".....yvvvvvvy.........",
  "....yyvvvvvvyy........",
  "..yyyyyyyyyyyyyyyy....",
  ".yyyyyyyyyyyyyyyyyy...",
  ".yyyyyyyyyyyyyyyyyy...",
  ".kyyyyyyyyyyyyyyyyk...",
  "..kkk........kkk......",
  ".kkkkk......kkkkk.....",
  ".kkwkk......kkwkk.....",
  ".kkkkk......kkkkk.....",
  "..kkk........kkk......",
];
const P_TAXI = { y: "#ffc93c", v: "#dff4ff", k: "#241a2e", w: "#ffffff" };

const BUS = [   // la combi que se lo lleva al siguiente distrito (24 × 14)
  "...cccccccccccccccccc...",
  "..cccccccccccccccccccc..",
  "..cvvvvcvvvvcvvvvcvvvc..",
  "..cvvvvcvvvvcvvvvcvvvc..",
  "..cccccccccccccccccccc..",
  "..cyyccccccccccccccyyc..",
  "..cccccccccccccccccccc..",
  "..crrccccccccccccccrrc..",
  "..CCCCCCCCCCCCCCCCCCCC..",
  "..CCwwCCCCCCCCCCwwCCCC..",
  "...kkk........kkk.......",
  "...kkk........kkk.......",
  "....k..........k........",
  "........................",
];
const P_BUS = { c: "#38bdf8", C: "#0e7fb8", v: "#dff4ff", k: "#241a2e", y: "#ffd166", w: "#ffffff", r: "#ff5470" };

const BANDERA = [   // checkpoint (12 × 16)
  "..bggggggg..",
  "..bgggggg...",
  "..bggggg....",
  "..bgggg.....",
  "..bggg......",
  "..b.........",
  "..b.........",
  "..b.........",
  "..b.........",
  "..b.........",
  "..b.........",
  "..b.........",
  "..b.........",
  "..b.........",
  ".bbb........",
  "bbbbb.......",
];
const META = [      // arco de meta (16 × 16)
  "rrrrrrrrrrrrrrrr",
  "rwwwwwwwwwwwwwwr",
  "rwrrrrrrrrrrrrwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
];

const PARAPENTE = [   // parapente del malecón: cree que en un punto exacto hay probabilidad (14 × 12)
  "..............",
  "...mmmmmmmm...",
  "..mmmmmmmmmm..",
  ".mmmmmmmmmmmm.",
  "..w........w..",
  "...w......w...",
  "....w....w....",
  ".....w..w.....",
  "......cc......",
  ".....kcck.....",
  "......kk......",
  ".....k..k.....",
];
const P_PARAPENTE = { m: "#e0562f", w: "#dfe7ef", c: "#f7d9bd", k: "#2f3a56" };

const TABLA = [   // tabla de surf: confunde la densidad con la probabilidad (12 × 12)
  "............",
  ".....ww.....",
  "....wwww....",
  "...wwwwww...",
  "...wwrrww...",
  "...wwrrww...",
  "...wwwwww...",
  "...wwrrww...",
  "...wwwwww...",
  "....wwww....",
  ".....ww.....",
  "............",
];
const P_TABLA = { w: "#f2f6ff", r: "#2f7fc4" };

const CANGREJO = [   // cangrejo del acantilado: se enreda tipificando (13 × 12)
  ".............",
  ".k.........k.",
  "..k.......k..",
  "...rrrrrrr...",
  "..rrrrrrrrr..",
  ".rrwkrrrkwrr.",
  ".rrrrrrrrrrr.",
  ".rrrrrrrrrrr.",
  "..rrrrrrrrr..",
  "...rrrrrrr...",
  "..k.k...k.k..",
  ".k...k.k...k.",
];
const P_CANGREJO = { r: "#d9482f", w: "#f2f6ff", k: "#241a2e" };

const GATO = [  // jefe de Miraflores: el gato del parque Kennedy (Est 2) (20 × 16)
  "...gg..........gg...",
  "..gggg........gggg..",
  "..ggpg........gpgg..",
  "....gggggggggggg....",
  "...gggggggggggggg...",
  "...ggkkggggggkkgg...",
  "...gggggggggggggg...",
  "...ggggwwppwwgggg...",
  "...gggggwwwwggggg...",
  "....gggggggggggg....",
  ".....gggggggggg.....",
  "....gggggggggggg....",
  "....gggggggggggg....",
  "....gggggggggggg....",
  "...gggg....gggg.....",
  "...kkkk....kkkk.....",
];
const P_GATO = { g: "#8a8d96", k: "#241a2e", p: "#f2a0b8", w: "#f7f2e8" };
const GUITARRA = [   // guitarra de peña: toca dos cuerdas y solo escucha una (12 × 12)
  "............",
  ".....kk.....",
  ".....kk.....",
  ".....kk.....",
  "....wwww....",
  "...wwwwww...",
  "...wwkkww...",
  "...wwwwww...",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "...wwwwww...",
  "....wwww....",
];
const P_GUITARRA = { w: "#c98a5e", k: "#3b2a1a" };

const AEROSOL = [   // aerosol de los murales: pinta un solo eje del mural (12 × 12)
  "............",
  ".....y......",
  "....kkk.....",
  "....kkk.....",
  "...rrrrr....",
  "...rwwwr....",
  "...rwwwr....",
  "...rrrrr....",
  "...rrrrr....",
  "...rrrrr....",
  "...rrrrr....",
  "............",
];
const P_AEROSOL = { r: "#e0396b", w: "#f2f6ff", k: "#241a2e", y: "#8ef2c0" };

const CAJON = [   // cajón peruano: le suena igual conjunta que condicional (12 × 12)
  "............",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "..wwwkkwww..",
  "..wwwkkwww..",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "..k......k..",
  "............",
];
const P_CAJON = { w: "#b5651d", k: "#241a2e" };

const BOHEMIO = [  // jefe de Barranco: el bohemio del Puente de los Suspiros (Est 2) (20 × 16)
  "....kkkkkkkkkk......",
  "...kkkkkkkkkkkk.....",
  "......kkkkkk........",
  "......cccccc........",
  ".....cccccccc.......",
  ".....ckkccckkc......",
  ".....cccccccc.......",
  "......cckkcc........",
  ".....cccccccc.......",
  "....rrrrrrrrrr......",
  "...nnnnnnnnnnnn.....",
  "...nnnnnnnnnnnn.....",
  "...nnnnnnnnnnnn.....",
  "...nnnn....nnnn.....",
  "...nnnn....nnnn.....",
  "..kkkkk...kkkkk.....",
];
const P_BOHEMIO = { k: "#241a2e", c: "#f7d9bd", n: "#5b4a7a", r: "#e0562f" };
/* =========================================================
   PARÍS — el mismo muelle del Sena que en Economía I, pero acá los
   bichos son de estadística inferencial, no de panadería.
   El fondo es piedra clara, zinc gris, agua verde y vereda arena, así
   que todo va con CONTORNO OSCURO y en tono medio: más oscuro que la
   piedra y más claro que el río.
   ========================================================= */
const METROPATRON = [  // el mètre étalon de la pared: confunde el parámetro con el estimador (18 × 10)
  "..................",
  ".kkkkkkkkkkkkkkkk.",
  ".kmmmmmmmmmmmmmmk.",
  ".kmgmmmmmmmmmmgmk.",
  ".kmggggggggggggmk.",
  ".kmgmgmgmgmgmgmmk.",
  ".kmmmmmmmmmmmmmmk.",
  ".kmmmmmmmmmmmmmmk.",
  ".kkkkkkkkkkkkkkkk.",
  "..................",
];
const P_METROPATRON = { k: "#2e3340", m: "#e8e4d8", g: "#c9962e" };

const TEODOLITO = [    // el círculo de Méchain: su promedio nunca da en el parámetro (16 × 16)
  "................",
  "......bbbb......",
  ".....bbbbbb.....",
  "....bb....bb....",
  "....b......b....",
  "....b......b....",
  "....bb....bb....",
  ".....bbbbbb.....",
  "......bbbb......",
  ".......tt.......",
  "......tttt......",
  ".....t.tt.t.....",
  "....t..tt..t....",
  "...t...tt...t...",
  "..t....tt....t..",
  "................",
];
const P_TEODOLITO = { b: "#c9962e", t: "#3a2d22" };

const VELETA = [       // el gallo de la veleta: gira con cada muestra y por eso desconfía (16 × 16)
  "................",
  "..........rr....",
  ".........rrrr...",
  "........kkkkkk..",
  "........kkkkkg..",
  "....kkkkkkkkk...",
  "...kkkkkkkkkk...",
  "..kkkkkkkkkkk...",
  "..kkkkkkkkk.....",
  "...kkkkkk.......",
  "....kkk.........",
  "......k.........",
  "...ggggggg......",
  "......k.........",
  "......k.........",
  "................",
];
const P_VELETA = { k: "#3b4048", r: "#c2264a", g: "#c9962e" };

const RELOJ = [        // el reloj de la Conciergerie: exige la hora exacta y no acepta un rango (16 × 14)
  "................",
  ".....gggggg.....",
  "...ggbbbbbbgg...",
  "..gbbbbwbbbbbg..",
  ".gbbbbbwbbbbbbg.",
  ".gbbbbbwbbbbbbg.",
  ".gbbbbbwbbbbbbg.",
  ".gbbbbbwwwwwbbg.",
  ".gbbbbbbbbbbbbg.",
  ".gbbbbbbbbbbbbg.",
  ".gbbbbbbbbbbbbg.",
  "..gbbbbbbbbbbg..",
  "...ggbbbbbbgg...",
  ".....gggggg.....",
];
const P_RELOJ = { g: "#e8c15a", b: "#1f3a6e", w: "#f2efe4" };

const CENSISTA = [     // jefe: el que no se fía de ninguna muestra y quiere medir a TODA la población (18 × 17)
  ".....kkkkkkkk.....",
  "....kkkkkkkkkk....",
  "...kk..kkkk..kk...",
  ".....ssssssss.....",
  ".....sksskss......",
  ".....ssmmss.......",
  "......ssss........",
  "....ccccccccc.....",
  "...cccccccccccc...",
  "..scccccccccccs...",
  "..sccgggggggccs...",
  "...cccccccccccc...",
  "....ccccccccc.....",
  "....cccc..cccc....",
  "....jjjj..jjjj....",
  "...kkkkk..kkkkk...",
  "..................",
];
const P_CENSISTA = { k: "#1c2033", s: "#d9a273", c: "#28304a", g: "#e8c15a", j: "#3b3630", m: "#8a3a2e" };

const GARGOLA = [  // la gárgola de la catedral: jura que siempre hay que producir en el Qmáx (18 × 13)
  "..................",
  "...dd........dd...",
  "..dggd......dggd..",
  "..dgggd....dgggd..",
  "...dggggggggggd...",
  "...dggyggggyggd...",
  "...dggggggggggd...",
  "....dgkkkkkkgd....",
  "....dggggggggd....",
  ".....dggggggd.....",
  "....dd......dd....",
  "...dd........dd...",
  "..................",
];
const P_GARGOLA = { g: "#9a9382", d: "#5f5a4c", y: "#f0a81e", k: "#2e2a23" };

const METRO = [    // el vagón del Métro de París, con su librea verde y su rótulo esmaltado (32 × 14)
  "...gggggggggggggggggggggggggg...",
  "..gggggggggggggggggggggggggggg..",
  ".gggwwwwwwwwwwwwwwwwwwwwwwwwggg.",
  ".ggwbbbbwwwbbbbwwwbbbbwwwbbbbgg.",
  ".ggwbbbbwwwbbbbwwwbbbbwwwbbbbgg.",
  ".ggwbbbbwwwbbbbwwwbbbbwwwbbbbgg.",
  ".ggwwwwwwwwwwwwwwwwwwwwwwwwwwgg.",
  ".gggggggggggggggggggggggggggggg.",
  ".ggggyyyyyggggggggggggyyyyygggg.",
  ".gggggggggggggggggggggggggggggg.",
  "..kkkkkkkkkkkkkkkkkkkkkkkkkkkk..",
  "...kkkkkkkkkkkkkkkkkkkkkkkkkk...",
  "....kk..kk............kk..kk....",
  "................................",
];
const P_METRO = { g: "#2f6b4a", w: "#f2efe4", b: "#44586a", y: "#e8c15a", k: "#2a2620" };

const GINSENG = [    // la raíz de ginseng: cree que la prueba no paramétrica solo sirve con datos normales (18 × 14)
  "....vvv.vv.vvv....",
  "....vvvvvvvvvv....",
  ".....vvvvvvvv.....",
  "......kkkkkk......",
  "......kuuuuk......",
  "......kukkuk......",
  "......kuuuuk......",
  "......kuuuuk......",
  ".....kkkkkkkk.....",
  ".....k.ku.kkk.....",
  "....kk.ku.kkkkk...",
  "....kk.ku.kk.kk...",
  "....kk.ku.kk.kk...",
  ".......kk.........",
];
const P_GINSENG = { k: "#1f1b16", u: "#d8b06a", v: "#4a7a3a" };

const TAMBOR = [     // el tambor: no distingue K categorías, homogeneidad e independencia (18 × 14)
  "..................",
  "............kkkkkk",
  "kkkkkk......kcccck",
  "kcccck......kcccck",
  "kcccckr.r.r.kcccck",
  "kcccckkkkkkkkcccck",
  "kcccckmmmmmmkcccck",
  "kcccckmmmmmmkcccck",
  "kcccckkkkkkkkcccck",
  "kcccckr.r.r.kcccck",
  "kcccck......kcccck",
  "kkkkkk......kcccck",
  "............kkkkkk",
  "..................",
];
const P_TAMBOR = { k: "#1f1b16", c: "#e4d8be", m: "#8a4a2c", r: "#c0392b" };

const BANDEJA = [    // la bandeja: no reparte bien los valores esperados de la tabla (18 × 14)
  "..................",
  "..................",
  "..kkkkkkkkkkkkkk..",
  "..kmmmmmmmmmmmmk..",
  "..................",
  "kkkkkkkkkkkkkkkkkk",
  "kmmmmmmmmmmmmmmmmk",
  "kmkkkmkkkmkkkmkkkk",
  "kmkckmkckmkckmkckk",
  "kmkrkmkvkmkrkmkvkk",
  "kmkkkmkkkmkkkmkkkk",
  "kmmmmmmmmmmmmmmmmk",
  "kkkkkkkkkkkkkkkkkk",
  "..kkkkkkkkkkkkkk..",
];
const P_BANDEJA = { k: "#1f1b16", m: "#8a4a2c", c: "#e4d8be", r: "#c0392b", v: "#4a7a3a" };

const POSTE = [      // el poste: se olvida de restar uno al contar los grados de libertad (18 × 14)
  "..................",
  "....kkkkkkkkkkk...",
  "....kafffffffak...",
  "....kafffffffak...",
  "....kkkkkkkkkkk...",
  ".....f..ksk.f.....",
  "......f.kskf......",
  "........ksk.......",
  "........ksk.......",
  "........ksk.......",
  "........ksk.......",
  "........ksk.......",
  "........ksk.......",
  ".....kkkkkkkkk....",
];
const P_POSTE = { k: "#1f1b16", s: "#8a9298", a: "#4a4e52", f: "#f6e28a" };

const GRUA = [       // la grúa: lee el valor P al revés (18 × 14)
  ".kkkk.............",
  ".kkkkkkkkkkkkkkkk.",
  "..koooooooooooook.",
  ".......kkk...k....",
  ".......kok...k....",
  ".......kkk...k....",
  ".......kok...k....",
  ".......kok..kkk...",
  ".......kkk..kkk...",
  ".......kok..kkk...",
  ".......kok........",
  ".......kkk........",
  ".......kok........",
  "....kkkkkkkkk.....",
];
const P_GRUA = { k: "#1f1b16", o: "#e0912a" };

const ENGRANAJE = [  // el engranaje: no reparte el total según la proporción que se prueba (18 × 14)
  ".......kkk........",
  "..kkk..kkk..kkk...",
  "..kkkkkkkkkkkkk...",
  "..krkkkssskkkkk...",
  "...kkssssssskk....",
  "...kkskkkkkskk....",
  "kkkksskkkkksskkkk.",
  "kkkksskkkkksskkkk.",
  "kkkksskkkkksskkkk.",
  "...kkskkkkkskk....",
  "...kkssssssskk....",
  "..kkkkkssskkkkk...",
  "..kkkkkkkkkkkrk...",
  "..kkk..kkk..kkk...",
];
const P_ENGRANAJE = { k: "#1f1b16", s: "#8a9298", r: "#b5542c" };

const CHAEBOL = [    // jefe: el gerente de la encuesta, que junta las tres pruebas en una (18 × 17)
  ".....kkkkkkkk.....",
  "....kkkkkkkkkk....",
  ".....kkkkkkkk.....",
  ".....ksskkssk.....",
  ".....kppppppk.....",
  ".....kppkkppk.....",
  ".....kkkkkkkk.....",
  "...kkkkcccckkkk...",
  "...knnnccccnnnk...",
  "...knnncrrkkkkk...",
  "...knnnnrrkookk...",
  "...knnnnrrkookk...",
  "...kkkkkrrkkkkk...",
  "...kkkkkkkkkkkk...",
  "....kkk....kkk....",
  "....kkk....kkk....",
  "...kkkkk..kkkkk...",
];
const P_CHAEBOL = { k: "#1f1b16", p: "#d9a273", n: "#2c3142", c: "#e8e8e0", r: "#c0392b", s: "#9fb4c0", o: "#8a6a3a" };

const KTX = [        // el KTX, el tren bala que es la salida del distrito (32 × 16)
  "................................",
  "................................",
  "................................",
  "................................",
  ".............kkkkkkkkkkkkkkkkkk.",
  "..........kccccccccccccccccccck.",
  ".......vkccccckkkkcckkkkcckkkkk.",
  ".....vvvvvcccckvvkcckvvkcckvvkk.",
  ".....vvvvvcccckkkkcckkkkcckkkkk.",
  "....kccccccccccccccccccccccccck.",
  "....krrrrrrrrrrrrrrrrrrrrrrrrrk.",
  "....kccccccccccccccccccccccccck.",
  "....kkkkkkkkkkkkkkkkkkkkkkkkkkk.",
  "....kkkkkkkkkkkkkkkkkkkkkkkkkkk.",
  "........kkkkk...kkkkk...kkkkk...",
  ".........kkk.....kkk.....kkk....",
];
const P_KTX = { k: "#1f1b16", c: "#e4e8ec", r: "#c0392b", v: "#5f8296" };

const PIZZA = [    // la pizza: no reconoce a qué distribución se parecen los datos (18 × 14)
  ".....kkkkkkkk.....",
  "...kkmmmmmmmmkk...",
  "..kmmmqqqqqqmmmk..",
  ".kmmqppqqqqqqqmmk.",
  "kmmqqppqqqqppqqmmk",
  "kmmqqqqqqqqppqqmmk",
  "kmqqqqqqqqqqqqqqmk",
  "kmqqqqqqqppqqqqqmk",
  "kmmqppqqqppqqqqmmk",
  "kmmqppqqqqqqqppmmk",
  ".kmmqqqqqqqqqppmk.",
  "..kmmmqppqqqmmmk..",
  "...kkmmppmmmmkk...",
  ".....kkkkkkkk.....",
];
const P_PIZZA = { k: "#2a1a12", q: "#e8c45a", m: "#c0682c", p: "#b5302a" };

const VESPA = [    // la vespa: se olvida de dividir la media entre el máximo de éxitos (18 × 14)
  ".kkkkkk...........",
  "knnnnnnk..........",
  ".kkcckk....kkkkk..",
  "..kcck....knnnnnk.",
  ".kkcck....kccccck.",
  "kfcccck...kccccck.",
  "kfcccck..kccccccck",
  ".kcccck..kccccccck",
  ".kcccckkkkccccccck",
  ".kcgngcccccccgngck",
  ".kgnnngcccccgnnngk",
  ".knnnnncccccnnnnnk",
  ".kgnnngkkkkkgnnngk",
  "..kgngk.....kgngk.",
];
const P_VESPA = { k: "#1a1a1c", c: "#57b4c6", n: "#2e2e34", f: "#f2e6a0", g: "#9a9aa2" };

const TORRE = [    // la torre: no fusiona las filas con esperado menor a 5 (18 × 14)
  "......kssssssk....",
  ".....kwwwwwwwwk...",
  ".....kssssssssk...",
  "....kwwwwwwwwk....",
  "....kssssssssk....",
  "....kwwwwwwwwk....",
  "....kssssssssk....",
  "...kwwwwwwwwk.....",
  "...kssssssssk.....",
  "...kwwwwwwwwk.....",
  "...kssssssssk.....",
  "..kwwwwwwwwk......",
  "..kssssssssk......",
  ".kssssssssssk.....",
];
const P_TORRE = { k: "#4e473c", w: "#f4eede", s: "#8a8070" };

const GELATO = [    // el gelato: estima beta sin usar la marca de clase (18 × 14)
  ".....kvvvvvk......",
  "....kvvvvvvvk.....",
  "....kvvvvvvvk.....",
  ".....kkkkkkk......",
  "....kwwwwwwwk.....",
  "....kwwwwwwwk.....",
  "....kkkkkkkkk.....",
  "...krrrrrrrrrk....",
  "...krrrrrrrrrk....",
  "..kcccccccccck....",
  "...kcccccccck.....",
  "....kcdcdcdk......",
  ".....kdcdkdk......",
  "......kkk.k.......",
];
const P_GELATO = { k: "#2a1a12", v: "#4a9a4a", w: "#f6f1e4", r: "#c0392b", c: "#c98a3c", d: "#9a6626" };

const ESPRESSO = [    // el espresso: se confunde con los grados de libertad (18 × 14)
  "......h...h.......",
  "......h....h......",
  ".......h...h......",
  "....kkkkkkkkk.....",
  "...kwwwwwwwwwkkk..",
  "...kwbbbbbbbwwwwk.",
  "...kwbbbbbbbwkkwk.",
  "...kwwwwwwwwwkkwk.",
  "...kwwwwwwwwwwwwk.",
  "...kwwwwwwwwwkkk..",
  "..kkwwwwwwwwwkkk..",
  ".kwwwwwwwwwwwwwwk.",
  ".kwwwwwwwwwwwwwwk.",
  "..kkkkkkkkkkkkkk..",
];
const P_ESPRESSO = { k: "#2a1a12", w: "#f4efe0", b: "#4a2c18", h: "#c9c4b4" };

const COLISEO = [    // el coliseo: no sabe leer el valor P del reporte de KS (18 × 14)
  "..................",
  ".......kkkkkkkkkk.",
  "......kssssssssssk",
  ".....ksssssssssssk",
  "....ksaassaassaask",
  "...kssaassaassaask",
  "..kassaassaassaask",
  ".kaassaassaassaask",
  ".ksssssssssssssssk",
  "ksaassaassaassaask",
  "ksaassaassaassaask",
  "ksaassaassaassaask",
  "ksaassaassaassaask",
  "kssssssssssssssssk",
];
const P_COLISEO = { k: "#4e473c", s: "#d8ccb0", a: "#4a443a" };

const NONNO = [    // jefe: el nonno sastre, que prueba si el traje de la distribución le queda a los datos (18 × 17)
  "...kggggggggggk...",
  "...kggggggggggk...",
  "..kggggggggggggk..",
  "...kkppppppppkk...",
  "....kpkppppkpk....",
  "....kppppppppk....",
  "....kpwwwwwwpk....",
  "....kppwwwwppk....",
  "..kkvvvwwwwvvvkk..",
  ".kppvvvwwwwvvvppk.",
  ".kppvvvwwwwvvvppk.",
  ".kppvvvwwwwvvvppk.",
  ".kppvvvwwwwvvvppk.",
  ".kppvvvwwwwvvvppk.",
  "..kkknnnkknnnkkk..",
  "....knnnkknnnk....",
  "....knnnkknnnk....",
];
const P_NONNO = { k: "#231a14", g: "#6b5a44", p: "#d9a273", w: "#efe9da", v: "#4a5a3a", n: "#3a3a44" };

const CINQUECENTO = [    // el autito redondo que motorizó al país, y acá es el vehículo de salida (32 × 16)
  "................................",
  "..............kkkk..............",
  "............kkcccckk............",
  "..........kkcccccccckk..........",
  ".........kvvvvvvcvvvvvk.........",
  "........kcvvvvvvcvvvvvck........",
  "....kkkkccvvvvvvcvvvvvcckkkk....",
  "..kkcccccccccccccccccccccccckk..",
  ".kffccccccccccccccccccccccccffk.",
  ".kffccccgggcccccccccccgggcccffk.",
  "..kccccgnnngcccccccccgnnngccck..",
  "..kcnngnnnnngnnnnnnngnnnnngnck..",
  "..kcnngnnnnngnnnnnnngnnnnngnck..",
  "...kkkgnnnnngkkkkkkkgnnnnngkk...",
  "......kgnnngk.......kgnnngk.....",
  ".......kgggk.........kgggk......",
];
const P_CINQUECENTO = { k: "#1a1a1c", c: "#c6b268", v: "#9fc2cc", n: "#2e2e34", f: "#f2e6a0", g: "#9a9aa2" };

const HORNO = [       // el horno: no sabe qué datos pide Jarque-Bera (18 × 14)
  "............hh....",
  "...........kkkk...",
  "...........kkkk...",
  "...........kkkk...",
  ".kkkkkkkkkkkkkkkk.",
  ".kmpppppppmmmmmmk.",
  ".kmpppppppmmmmmmk.",
  ".kkkkkkkkkkkkkkkk.",
  ".kmmkkkkkkkkkkmmk.",
  ".kmmkffffffffkmmk.",
  ".kkkkfoooooofkkkk.",
  ".kmmkfoooooofkmmk.",
  ".kmmkkkkkkkkkkmmk.",
  ".kkkkkkkkkkkkkkkk.",
];
const P_HORNO = { k: "#201c18", m: "#a5553a", f: "#3a2a22", o: "#e8923a", p: "#e0cfa4", h: "#b9c0bc" };

const GIRALDILLO = [  // el giraldillo: cree que Jarque-Bera mira cualquier cosa, y no la forma (18 × 14)
  "..................",
  "............kkkkk.",
  ".....kkkkkkkkoook.",
  ".....kboooobk.....",
  "..oookboooobk.....",
  "..kkkkboooobk.....",
  ".....kkkkkkkk.....",
  "........kk........",
  "........kk........",
  "........kk........",
  "........kk........",
  "........kk........",
  "........kk........",
  ".....kkkkkkkk.....",
];
const P_GIRALDILLO = { k: "#201c18", b: "#7a6a3a", o: "#c9a23c" };

const CASETA = [      // la caseta: lee al revés el valor P de Kolmogorov-Smirnov (18 × 14)
  "..................",
  "..................",
  "..................",
  "krrkkrrkkrrkkrrkkk",
  "kkkkkkkkkkkkkkkkkk",
  ".kkrvvrvvrvvrvvkk.",
  ".kkrvvrvvrvvrvvkk.",
  ".kkrvvkkkkkkrvvkk.",
  ".kkrvvkffffkrvvkk.",
  ".kkrvvkffffkrvvkk.",
  ".kkrvvkfffokrvvkk.",
  ".kkrvvkffffkrvvkk.",
  ".kkrvvkffffkrvvkk.",
  ".kkrvvkkkkkkrvvkk.",
];
const P_CASETA = { k: "#201c18", r: "#c0392b", v: "#e8e4d8", f: "#3a3028", o: "#c9a23c" };

const ANDAMIO = [     // el andamio: se queda con la prueba menos precisa (18 × 14)
  "..................",
  "..kk....kk....kk..",
  "..ss....ss....ss..",
  "..ssssssssssssss..",
  "..stttttss....ss..",
  "..stttttss....ss..",
  "..ssooo.ss....ss..",
  "..sskkk.ss....ss..",
  "..ssssssssssssss..",
  "..ss....stttttss..",
  "..ss....stttttss..",
  "..ss....ss....ss..",
  "..ss....ss....ss..",
  "..kksssskksssskk..",
];
const P_ANDAMIO = { k: "#201c18", s: "#8a9298", t: "#9a6a3a", o: "#c9a23c" };

const NARANJA = [     // la naranja: cree que Levene compara promedios (18 × 14)
  "..................",
  "...........vvvv...",
  "...vvvv...vkkkkv..",
  "..vvvvvvttvvvvvv..",
  "..vvvvvvttk.......",
  "......kkoookk.....",
  ".....kkaooookk....",
  ".....kaaaooook....",
  "....kooaooooook...",
  "....koooooooook...",
  "....koooooooook...",
  ".....koooooook....",
  ".....kkoooookk....",
  "......kkoookk.....",
];
const P_NARANJA = { k: "#201c18", o: "#e8822a", a: "#f8d8a0", t: "#6a4a28", v: "#4a7a3a" };

const PEINETA = [     // la peineta: mira los valores en Kruskal-Wallis, y no las posiciones (18 × 14)
  "..................",
  "......kkkkkk......",
  "....kkckckckkk....",
  "...kckckckckckk...",
  "...kckckckckckc...",
  "..kkckckckckckck..",
  "..ckckckckckckck..",
  "..kkkkkkkkkkkkkk..",
  "..kcccccccccccck..",
  "..kkkkkkkkkkkkkk..",
  "....kk.kk.kk.kk...",
  "....kk.kk.kk.kk...",
  "....kk.kk.kk.kk...",
  "....kk.kk.kk.kk...",
];
const P_PEINETA = { k: "#201c18", c: "#e8dcc4" };

const APAREJADOR = [  // jefe: el director de la Vuelta, que junta normalidad, varianzas y medianas (18 × 17)
  ".....oooooooo.....",
  "...kkkkkkkkkkkk...",
  ".....kkkkkkkk.....",
  ".....kpkppkpk.....",
  ".....kppppppk.....",
  ".....kpkkkkpk.....",
  ".....kkkkkkkk.....",
  "...kkkkkkkkkkkk...",
  "...kvvvvvvkkkkk...",
  "...kaaaaaakcckk...",
  "...kvvvvvvkcckk...",
  "...kaaaaaakkkkk...",
  "...kkkkkkkkkkkk...",
  "...kkkkkkkkkkkk...",
  "....kkk....kkk....",
  "....kkk....kkk....",
  "...kkkkk..kkkkk...",
];
const P_APAREJADOR = { k: "#201c18", p: "#d9a273", v: "#e8822a", a: "#e8dcc4", c: "#8fb4cc", o: "#c9a23c" };

const TRANVIA = [     // el tranvía de la Avenida, que es la salida del distrito (32 × 16)
  "ssssssssssssssssssssssssssssssss",
  "..............kkkk..............",
  "..............kkkk..............",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.",
  ".kvvvvvvvvvvvvvvvvvvvvvvvvvccck.",
  "aavkkkkkvkkkkkvkkkkkvkkkkkvccck.",
  "aavkccckvkccckvkccckvkccckvccck.",
  "aavkccckvkccckvkccckvkccckvccck.",
  ".kvkkkkkvkkkkkvkkkkkvkkkkkvccck.",
  ".krrrrrrrrrrrrrrrrrrrrrrrrrrrrk.",
  ".kvvvvvvvvvvvvvvvvvvvvvvvvvvvvk.",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.",
  ".....kkkkk....kkkkk....kkkkk....",
  "....kkkkkkk..kkkkkkk..kkkkkkk...",
  ".....kkkkk....kkkkk....kkkkk....",
];
const P_TRANVIA = { k: "#201c18", v: "#e8e4d8", c: "#8fb4cc", r: "#c0392b", a: "#f8e8b0", s: "#8a9298" };




/* ---------------------------------------------------------------
   LOS QUE LE FALTABAN AL PUERTO DEL AZAR (14 × 12)
   El Callao tenía tres bichos para siete preguntas, así que tres errores
   distintos compartían cara. Estos cuatro cierran la cuenta. La boya
   viene del Callao de Eco 2: el fondo del puerto es idéntico byte a byte
   en los cuatro repos, así que sus colores ya pelearon contra él.
   --------------------------------------------------------------- */
const DADO = [    // el dado del experimento aleatorio (14 × 12)
  ".kkkkkkkkkkkk.",
  "kbbbbbbbbbbbbk",
  "kbllllllllllbk",
  "kbbbbbbbbbbbbk",
  "kbbkkbbbbkkbbk",
  "kbbkkbbbbkkbbk",
  "kbbbbbkkbbbbbk",
  "kbbbbbkkbbbbbk",
  "kbbkkbbbbkkbbk",
  "kbbkkbbbbkkbbk",
  "kbbbbbbbbbbbbk",
  ".kkkkkkkkkkkk.",
];
const P_DADO = { k: "#1a1028", b: "#c9b6ff", l: "#d8c4ff" };

const BOLSA = [    // la bolsita del sorteo: con o sin reposición (14 × 12)
  "....kcccck....",
  "...kddddddk...",
  "...kddddddk...",
  "..kbbbbbbbbk..",
  "..kbbbbbbbbk..",
  ".kbbbbbbbbbbk.",
  ".kbbbddddbbbk.",
  ".kbbbddddbbbk.",
  ".kbbbddddbbbk.",
  ".kbbbddddbbbk.",
  ".kbbbbbbbbbbk.",
  "..kbbbbbbbbk..",
];
const P_BOLSA = { k: "#0a2224", b: "#28bdbd", d: "#0e3a3d", c: "#cfd8dc" };

const CARTA = [    // la carta donde un plato se repite (14 × 12)
  ".kddddddddddk.",
  ".kddddddddddk.",
  ".kbbbbbbbbbdk.",
  ".kbbllllllbdk.",
  ".kbbbbbbbbbdk.",
  ".kbbddddddbdk.",
  ".kbbbbbbbbbdk.",
  ".kbbllllllbdk.",
  ".kbbbbbbbbbdk.",
  ".kbbllllbbbdk.",
  ".kbbbbbbbbbdk.",
  ".kbbbbbbbbbdk.",
];
const P_CARTA = { k: "#2a0c22", b: "#f2e6d8", d: "#d94aae", l: "#8c6239" };

const BOYA = [    // la boya: marca dónde termina el territorio que el PBI cuenta (14 × 12)
  ".....kllk.....",
  ".....kmmk.....",
  "....kvvvvk....",
  "....kbbbbk....",
  "....kbbbbk....",
  "...kbbbbbbk...",
  "..kbbbbbbbbk..",
  "..kvvvvvvvvk..",
  "..kvvvvvvvvk..",
  "...kbbbbbbk...",
  "....kbbbbk....",
  ".....kkkk.....",
];
const P_BOYA = { k: "#0b2a1a", b: "#2fc96e", v: "#0e4a2b", m: "#14472e", l: "#ffd84a" };

/* ---------------------------------------------------------------
   REGISTRO Y COCINADO
   --------------------------------------------------------------- */

const P_TOMBOLA = { k: "#042a28", b: "#17d1c0", a: "#5ce8d6", d: "#07554f" };
const TOMBOLA = [    // le das vuelta y salen revueltas: no hay orden (14 × 12)
  "..kkkkkkkkkk..",
  ".kbbbbbbbbbbk.",
  ".kbbbbbbbbbbk.",
  "kkbbddddadbbkk",
  "aaabdaadadbaaa",
  "aaabdaadddbaaa",
  "kkbbddddddbbkk",
  ".kbbbbbbbbbbk.",
  ".kbbbbbbbbbbk.",
  ".kddddddddddk.",
  "..kddkkkkddk..",
  "..kddk..kddk..",
];

const P_SIGNOS = { k: "#2e0a28", b: "#d925c4", a: "#ffb8f2", d: "#4d0f42" };
const SIGNOS = [    // la «Y» multiplica, la «O» suma (14 × 12)
  "kbbbbbbbbbbbbk",
  "kbbbabbbbabbbk",
  "kbbbbaaaabbbbk",
  "kbbbbaaaabbbbk",
  "kbbbabbbbabbbk",
  "kbbbbbbbbbbbbk",
  "kddddddddddddk",
  "kdddddaadddddk",
  "kdddaaaaaadddk",
  "kdddaaaaaadddk",
  "kdddddaadddddk",
  "kddddddddddddk",
];

const P_CEREBRO = { k: "#1b0b2e", b: "#8c25f4", a: "#c9a0ff", d: "#4a0e8f" };
const CEREBRO = [    // posición predeterminada: solo cerebro y definiciones (14 × 12)
  "...kkkkkkkk...",
  "..kbbbddbbbk..",
  "..kbbbddbbbk..",
  ".kbaaaabbbbbk.",
  ".kbbbbbbaaaak.",
  ".kbbbbbbbbbbk.",
  ".kbaaabbbbbbk.",
  ".kbbbbbaaaabk.",
  "..kbbbbbbbbk..",
  "..kbbbbbbbbk..",
  "...kddddddk...",
  "....kkkkkk....",
];

const P_RAMITAS = { k: "#070f2e", b: "#2b4fd8", a: "#9fb4ff" };
const RAMITAS = [    // el diagrama de árbol y sus caminitos (14 × 12)
  "........kkkkk.",
  ".......kbbbbbk",
  "....kkkkbbbbbk",
  "kkkkaaaabbbbbk",
  "bbbbaaaabbbbbk",
  "bbbbkkkkkkkkk.",
  "bbbbkkkkkkkkk.",
  "bbbbaaaabbbbbk",
  "kkkkaaaabbbbbk",
  "....kkkkbbbbbk",
  ".......kbbbbbk",
  "........kkkkk.",
];

const P_PIZARRA = { k: "#07332a", b: "#12b886", a: "#63e6be", d: "#0b5d46" };
const PIZARRA = [    // la pizarra con el modelo matemático dibujado (14 × 12)
  ".kkkkkkkkkkkk.",
  "kbbbbbbbbbbbbk",
  "kbddddddddddbk",
  "kbdaddddddadbk",
  "kbdaddddddadbk",
  "kbdadddddaddbk",
  "kbddadddadddbk",
  "kbdddaaaddddbk",
  "kbddddddddddbk",
  "kbbbbbbbbbbbbk",
  ".kkbbkkkkbbkk.",
  "..kbbk..kbbk..",
];

const P_MONTON = { k: "#3d0a26", b: "#e8338f", a: "#ffa8d4", d: "#6b0f41" };
const MONTON = [    // el montón de datos cargado a un lado (asimetría) (14 × 12)
  "..............",
  "....kk........",
  "...kaak.......",
  "...kaak.......",
  "...kaakkk.....",
  "...kaakbbk....",
  ".kkkaakbbk....",
  "kbbkaakbbkkk..",
  "kbbkaakbbkbbk.",
  "kbbkaakbbkbbk.",
  "kbbkaakbbkbbkk",
  "dddddddddddddd",
];

const P_ESCALERA = { k: "#180d33", b: "#7c4dff", a: "#c5b3ff", d: "#2f1a6b" };
const ESCALERA = [    // la acumulada: escalones que solo suben (14 × 12)
  ".........kk...",
  "........kddk..",
  "........kddkk.",
  "........kaaaak",
  "........kaaaak",
  ".....kkkkaaaak",
  "....kaaaaaaaak",
  "....kbbbbbbbbk",
  ".kkkkbbbbbbbbk",
  "kaaaaaaaaaaaak",
  "kbbbbbbbbbbbbk",
  "kbbbbbbbbbbbbk",
];

const P_PORCENTAJE = { k: "#070f2e", b: "#2b6cd8", a: "#6f8aff", d: "#0a1f6b" };
const PORCENTAJE = [    // el CV, que se friega apenas le mueves la media (14 × 12)
  ".kkakk.....kk.",
  "kaaaaak...kbbk",
  "kaadaak..kbbk.",
  "kaadaak.kbbk..",
  "kaaaaakkbbk...",
  ".kkakkkbbk....",
  "...k.kbbk.k...",
  "....kbbkkkakk.",
  "...kbbkkaaaaak",
  "..kbbk.kaadaak",
  ".kbbk..kaadaak",
  "..kk...kaaaaak",
];
const DEFINICIONES = {
  jose_quieto:  [JOSE_QUIETO, P_JOSE],
  jose_paso_a:  [JOSE_PASO_A, P_JOSE],
  jose_paso_b:  [JOSE_PASO_B, P_JOSE],
  jose_salta:   [JOSE_SALTA, P_JOSE],
  gaviota:      [GAVIOTA, P_GAVIOTA],
  ancla:        [ANCLA, P_ANCLA],
  contenedor:   [CONTENEDOR, P_CONTE],
  pulpo:        [PULPO, P_PULPO],
  dado:         [DADO, P_DADO],
  boya:         [BOYA, P_BOYA],
  carta:        [CARTA, P_CARTA],
  bolsa:        [BOLSA, P_BOLSA],
  paloma:       [PALOMA, P_PALOMA],
  cometa:       [COMETA, P_COMETA],
  cono:         [CONO, P_CONO],
  pizarra:      [PIZARRA, P_PIZARRA],
  monton:       [MONTON, P_MONTON],
  escalera:     [ESCALERA, P_ESCALERA],
  porcentaje:   [PORCENTAJE, P_PORCENTAJE],
  tombola:      [TOMBOLA, P_TOMBOLA],
  signos:       [SIGNOS, P_SIGNOS],
  cerebro:      [CEREBRO, P_CEREBRO],
  ramitas:      [RAMITAS, P_RAMITAS],
  combi:        [COMBI, P_COMBI],
  moneda_a:     [MONEDA_A, P_OBJ],
  moneda_b:     [MONEDA_B, P_OBJ],
  bloque:       [BLOQUE, P_OBJ],
  bloque_usado: [BLOQUE_USADO, P_OBJ],
  pua:          [PUA, P_OBJ],
  bandera:      [BANDERA, P_OBJ],
  meta:         [META, P_OBJ],
  item_vida:    [ITEM_VIDA, P_OBJ],
  item_estrella:[ITEM_ESTRELLA, P_OBJ],
  item_ceviche: [ITEM_CEVICHE, P_OBJ],
  item_rayo:    [ITEM_RAYO, P_OBJ],
  item_foco:    [ITEM_FOCO, P_OBJ],
  bus:          [BUS, P_BUS],
  mototaxi:     [MOTOTAXI, P_MOTO],
  limosina:     [LIMOSINA, P_LIMO],
  taxi:         [TAXI, P_TAXI],
  cuy:          [CUY, P_CUY],
  farol:        [FAROL, P_FAROL],
  torito:       [TORITO, P_TORITO],
  flor:         [FLOR, P_FLOR],
  banca:        [BANCA, P_BANCA],
  ardilla:      [ARDILLA, P_ARDILLA],
  monumento:    [MONUMENTO, P_MONUMENTO],
  globo:        [GLOBO, P_GLOBO],
  diana:        [DIANA, P_DIANA],
  algodon:      [ALGODON, P_ALGODON],
  payaso:       [PAYASO, P_PAYASO],
  maletin:      [MALETIN, P_MALETIN],
  corbata:      [CORBATA, P_CORBATA],
  cafe:         [CAFE, P_CAFE],
  ejecutivo:    [EJECUTIVO, P_EJECUTIVO],
  parapente:    [PARAPENTE, P_PARAPENTE],
  tabla:        [TABLA, P_TABLA],
  cangrejo:     [CANGREJO, P_CANGREJO],
  gato:         [GATO, P_GATO],
  guitarra:     [GUITARRA, P_GUITARRA],
  aerosol:      [AEROSOL, P_AEROSOL],
  cajon:        [CAJON, P_CAJON],
  bohemio:      [BOHEMIO, P_BOHEMIO],
  metropatron:  [METROPATRON, P_METROPATRON],
  teodolito:    [TEODOLITO, P_TEODOLITO],
  veleta:       [VELETA, P_VELETA],
  reloj:        [RELOJ, P_RELOJ],
  gargola:      [GARGOLA, P_GARGOLA],
  censista:     [CENSISTA, P_CENSISTA],
  metro:        [METRO, P_METRO],
  ginseng:      [GINSENG, P_GINSENG],
  tambor:       [TAMBOR, P_TAMBOR],
  bandeja:      [BANDEJA, P_BANDEJA],
  poste:        [POSTE, P_POSTE],
  grua:         [GRUA, P_GRUA],
  engranaje:    [ENGRANAJE, P_ENGRANAJE],
  chaebol:      [CHAEBOL, P_CHAEBOL],
  ktx:          [KTX, P_KTX],
  pizza:        [PIZZA, P_PIZZA],
  vespa:        [VESPA, P_VESPA],
  torre:        [TORRE, P_TORRE],
  gelato:       [GELATO, P_GELATO],
  espresso:     [ESPRESSO, P_ESPRESSO],
  coliseo:      [COLISEO, P_COLISEO],
  nonno:        [NONNO, P_NONNO],
  cinquecento:  [CINQUECENTO, P_CINQUECENTO],
  horno:        [HORNO, P_HORNO],
  giraldillo:   [GIRALDILLO, P_GIRALDILLO],
  caseta:       [CASETA, P_CASETA],
  andamio:      [ANDAMIO, P_ANDAMIO],
  naranja:      [NARANJA, P_NARANJA],
  peineta:      [PEINETA, P_PEINETA],
  aparejador:   [APAREJADOR, P_APAREJADOR],
  tranvia:      [TRANVIA, P_TRANVIA],
};

const cocidos = {};   // nombre -> { canvas, ancho, alto } (ya escalados)
const espejos = {};   // versiones volteadas horizontalmente

/** Pinta una definición en un lienzo fuera de pantalla. */
function cocinar(filas, paleta, escala) {
  const ancho = filas[0].length, alto = filas.length;
  const c = document.createElement("canvas");
  c.width = ancho * escala; c.height = alto * escala;
  const g = c.getContext("2d");
  for (let y = 0; y < alto; y++) {
    for (let x = 0; x < filas[y].length; x++) {
      const color = paleta[filas[y][x]];
      if (!color) continue;                    // "." o letra no definida = transparente
      g.fillStyle = color;
      g.fillRect(x * escala, y * escala, escala, escala);
    }
  }
  return { canvas: c, ancho: c.width, alto: c.height };
}

function voltear(sprite) {
  const c = document.createElement("canvas");
  c.width = sprite.ancho; c.height = sprite.alto;
  const g = c.getContext("2d");
  g.translate(sprite.ancho, 0); g.scale(-1, 1);
  g.drawImage(sprite.canvas, 0, 0);
  return { canvas: c, ancho: c.width, alto: c.height };
}

/** Cocina todos los sprites. Devuelve la lista de problemas encontrados (vacía si todo bien). */
export function prepararSprites(escala = 2) {
  const problemas = [];
  for (const [nombre, [filas, paleta]] of Object.entries(DEFINICIONES)) {
    const ancho = filas[0].length;
    filas.forEach((f, i) => {
      if (f.length !== ancho) problemas.push(`${nombre}: la fila ${i} mide ${f.length} y debería medir ${ancho}`);
    });
    cocidos[nombre] = cocinar(filas, paleta, escala);
    espejos[nombre] = voltear(cocidos[nombre]);
  }
  return problemas;
}

/**
 * Dibuja un sprite con su esquina superior izquierda en (x, y).
 * Con `escala` se puede agrandar (por ejemplo, José en modo grande).
 */
export function pintar(ctx, nombre, x, y, mirandoIzquierda = false, escala = 1) {
  const s = (mirandoIzquierda ? espejos : cocidos)[nombre];
  if (!s) return;
  if (escala === 1) {
    ctx.drawImage(s.canvas, Math.round(x), Math.round(y));
  } else {
    ctx.drawImage(s.canvas, Math.round(x), Math.round(y),
      Math.round(s.ancho * escala), Math.round(s.alto * escala));
  }
}

/** Tamaño ya escalado de un sprite, útil para centrarlo sobre una caja. */
export function medida(nombre) {
  const s = cocidos[nombre];
  return s ? { ancho: s.ancho, alto: s.alto } : { ancho: 0, alto: 0 };
}

/** Copia de un sprite en un canvas suelto (para mostrarlo dentro del HTML). */
export function miniatura(nombre, escala = 3) {
  const [filas, paleta] = DEFINICIONES[nombre] || DEFINICIONES.gaviota;
  return cocinar(filas, paleta, escala).canvas;
}

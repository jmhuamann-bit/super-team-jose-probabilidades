/**
 * escena.js — las partes cinematográficas del juego.
 *
 *  - introJefe(): viñetas estilo manga antes de pelear con el jefe del distrito.
 *  - animarPortada(): la escena que corre sola en la pantalla de inicio.
 *  - galeriaPersonajes(): las tarjetas con los bichos que el alumno va a encontrar.
 *
 * Nada de esto afecta a la lógica del juego: si se quita, el juego sigue andando.
 */
import { pintar, miniatura, medida } from "./sprites.js";
import { Audio } from "./audio.js";

/* ==============================================================
   1. VIÑETAS DEL JEFE
   ============================================================== */
const capa = document.getElementById("manga");

export function introJefe({ nombre, sprite, distrito, retos }, alTerminar) {
  let cerrado = false;
  const cerrar = () => {
    if (cerrado) return;
    cerrado = true;
    capa.classList.remove("visible");
    capa.hidden = true;
    capa.innerHTML = "";
    clearTimeout(temporizador);
    alTerminar();
  };

  capa.innerHTML = `
    <div class="manga-tiras">
      <div class="vineta v1">
        <div class="lineas"></div>
        <span class="texto">Algo grande se mueve al final de ${distrito}…</span>
      </div>
      <div class="vineta v2">
        <div class="lineas rapidas"></div>
        <span class="retrato" id="manga-jefe"></span>
        <span class="nombre">${nombre}</span>
      </div>
      <div class="vineta v3">
        <span class="retrato chico" id="manga-jose"></span>
        <span class="texto">«${retos} preguntas y cae.»</span>
      </div>
      <div class="estampa">¡A PELEAR!</div>
    </div>
    <button class="saltar">Saltar ▸</button>`;

  capa.querySelector("#manga-jefe").appendChild(miniatura(sprite, 5));
  capa.querySelector("#manga-jose").appendChild(miniatura("jose_quieto", 5));
  capa.hidden = false;
  setTimeout(() => capa.classList.add("visible"), 16);   // deja que aplique la transición

  // golpes de sonido acompañando cada viñeta
  [0, 550, 1100].forEach((ms, i) => setTimeout(() => Audio.tono(160 + i * 90, 0.18, "square", 0.05), ms));
  setTimeout(() => Audio.golpe(), 1750);

  capa.addEventListener("click", cerrar, { once: true });
  const temporizador = setTimeout(cerrar, 2900);
}

/* ==============================================================
   2. ESCENA ANIMADA DE LA PORTADA
   ============================================================== */
export function animarPortada(lienzo) {
  const ctx = lienzo.getContext("2d");
  const A = lienzo.width, H = lienzo.height;
  const SUELO = H - 26;
  let t = 0, corriendo = true;

  // objetos que cruzan la escena
  const monedas = [0, 1, 2].map((i) => ({ x: 180 + i * 260, y: SUELO - 74 }));
  const bichos = [
    { x: 320, sprite: "gaviota" },
    { x: 700, sprite: "cono" },
  ];

  function cuadro() {
    if (!corriendo) return;
    t++;
    const desp = t * 1.7;   // la escena se desplaza sola

    // cielo del amanecer
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#1b2b52"); g.addColorStop(0.6, "#4a6ea8"); g.addColorStop(1, "#f0b26b");
    ctx.fillStyle = g; ctx.fillRect(0, 0, A, H);

    // cerros y grúas al fondo
    for (let i = 0; i < 8; i++) {
      const x = (i * 190 - (desp * 0.25) % 190 + A + 190) % (A + 380) - 190;
      ctx.fillStyle = "#243b56";
      ctx.fillRect(x + 30, SUELO - 96, 7, 96);
      ctx.fillRect(x + 30, SUELO - 100, 74, 6);
      ctx.fillStyle = "#2f6b8f";
      ctx.fillRect(x + 110, SUELO - 34, 40, 20);
      ctx.fillStyle = "#c14a22";
      ctx.fillRect(x + 110, SUELO - 54, 40, 20);
    }

    // piso
    ctx.fillStyle = "#5d6b78"; ctx.fillRect(0, SUELO, A, H - SUELO);
    ctx.fillStyle = "#8fa3b0"; ctx.fillRect(0, SUELO, A, 5);
    for (let i = 0; i < 30; i++) {
      const x = (i * 61 - desp % 61 + A) % (A + 61) - 30;
      ctx.fillStyle = "rgba(0,0,0,.16)";
      ctx.fillRect(x, SUELO + 12, 9, 5);
    }

    // monedas girando
    monedas.forEach((m, i) => {
      const x = (m.x - desp % (A + 300) + A + 300) % (A + 300) - 60;
      const gira = Math.floor((t + i * 9) / 9) % 4;
      pintar(ctx, gira === 2 ? "moneda_b" : "moneda_a", x, m.y + Math.sin((t + i * 20) / 20) * 3);
    });

    // bichos con su globito
    bichos.forEach((b, i) => {
      const x = (b.x - desp % (A + 400) + A + 400) % (A + 400) - 60;
      const flota = Math.sin((t + i * 30) / 16) * 2;
      pintar(ctx, b.sprite, x, SUELO - 26 + flota, true);
      ctx.fillStyle = "rgba(18,16,42,.85)";
      ctx.fillRect(x + 8, SUELO - 44 + flota, 14, 12);
      ctx.fillStyle = "#ffd166";
      ctx.font = "bold 11px ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.fillText("?", x + 15, SUELO - 34 + flota);
      ctx.textAlign = "left";
    });

    // José corriendo en el sitio, con saltitos cada cierto rato
    const cicloSalto = t % 200;
    const salto = cicloSalto < 40 ? -Math.sin((cicloSalto / 40) * Math.PI) * 54 : 0;
    const enAire = salto < -1;
    const sprite = enAire ? "jose_salta" : (Math.floor(t / 6) % 2 ? "jose_paso_a" : "jose_paso_b");
    const m = medida(sprite);
    pintar(ctx, sprite, 96, SUELO - m.alto + salto);

    // garúa
    ctx.strokeStyle = "rgba(200,225,255,.30)"; ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < 40; i++) {
      const x = (i * 137 + t * 2.4) % (A + 40) - 20;
      const y = (i * 71 + t * 7) % H;
      ctx.moveTo(x, y); ctx.lineTo(x - 3, y + 9);
    }
    ctx.stroke();

    requestAnimationFrame(cuadro);
  }
  cuadro();

  return () => { corriendo = false; };
}

/* ==============================================================
   3. TARJETAS DE PERSONAJES
   ============================================================== */
const FICHAS = [
  { sprite: "jose_quieto", nombre: "José", texto: "Tú. Corre, salta y responde." },
  { sprite: "gaviota", nombre: "La Gaviota que Llama Aleatorio a Cualquier Cosa", texto: "Un experimento aleatorio se repite bajo las mismas condiciones y se le pueden describir todos los resultados." },
  { sprite: "dado", nombre: "El Dado que Canta las Probabilidades en Porcentaje", texto: "En estadística la probabilidad JAMÁS va en %, sino en decimales: 0,25 y no 25 %." },
  { sprite: "ancla", nombre: "El Ancla que Confunde el Espacio Muestral con el Evento", texto: "Ω es el conjunto de TODOS los resultados; el evento es una parte suya, y de un mismo Ω salen muchos." },
  { sprite: "boya", nombre: "La Boya que Cree que Excluyente ya es Complementario", texto: "Complementarios son solo DOS eventos, y tienen que ser excluyentes y exhaustivos a la vez." },
  { sprite: "carta", nombre: "La Carta que Suma el Plato que Está Dos Veces", texto: "El principio de adición suma grupos, pero si se pisan hay que descontar la intersección." },
  { sprite: "bolsa", nombre: "La Bolsa que No Mira si el Papelito Vuelve", texto: "Con reposición siempre quedan N opciones; sin reposición el que salió ya no vuelve a la bolsa." },
  { sprite: "contenedor", nombre: "El Contenedor que Ordena Sin Fijarse en los Repetidos", texto: "Con elementos repetidos no es n!: hay que dividir entre el factorial de cada repetición." },
  { sprite: "pulpo", nombre: "El Pulpo Sumador", texto: "Jefe del puerto: suma cuando hay que multiplicar." },
  { sprite: "paloma", nombre: "Paloma Permutadora", texto: "Ordena grupos donde el orden no importa." },
  { sprite: "combi", nombre: "La Combi Combinatoria", texto: "Jefa del malecón: se olvida del complemento." },
  { sprite: "cuy", nombre: "Cuy Esperado", texto: "Confunde el promedio con la varianza." },
  { sprite: "torito", nombre: "El Torito de la Varianza", texto: "Jefe de la plaza: se olvida de elevar la constante al cuadrado." },
  { sprite: "flor", nombre: "La Flor Puntual", texto: "Jura que en una continua la probabilidad de un punto exacto no es cero." },
  { sprite: "ardilla", nombre: "La Ardilla sin Normalizar", texto: "Su área bajo la curva nunca llega a 1." },
  { sprite: "monumento", nombre: "El Monumento Acumulado", texto: "Jefe de Jesús María: se olvida de sumar lo que ya se acumuló en la zona anterior." },
  { sprite: "globo", nombre: "El Globo Percentil", texto: "Busca su percentil en la zona equivocada." },
  { sprite: "diana", nombre: "La Diana sin Ponderar", texto: "Suma las notas y divide entre tres, sin mirar los pesos." },
  { sprite: "payaso", nombre: "El Payaso de Pearson", texto: "Jefe de Lince: calcula el coeficiente y no sabe interpretar el signo." },
  { sprite: "maletin", nombre: "El Maletín sin Reemplazo", texto: "Saca bolitas y nunca las devuelve, pero usa la binomial igual." },
  { sprite: "corbata", nombre: "La Corbata Geométrica", texto: "Sigue intentando y no sabe en qué intento llegará su primer éxito." },
  { sprite: "ejecutivo", nombre: "El Ejecutivo Binomial", texto: "Jefe de San Isidro: confunde el número de pruebas con el de éxitos." },
  { sprite: "parapente", nombre: "El Parapente Puntual", texto: "Se aferra a un punto exacto de la curva, donde la probabilidad es cero." },
  { sprite: "tabla", nombre: "La Tabla de Densidad", texto: "Quiere calcular probabilidades con la densidad, que solo sirve para dibujar." },
  { sprite: "cangrejo", nombre: "El Cangrejo Mal Tipificado", texto: "Estandariza de costado y se olvida de redondear la Z a dos decimales." },
  { sprite: "gato", nombre: "El Gato de la Tablita Z", texto: "Jefe de Miraflores: busca los «mayor que» directo en la tabla, sin complemento." },
  { sprite: "guitarra", nombre: "La Guitarra de Dos Cuerdas", texto: "Toca las dos al mismo tiempo pero solo escucha una: le da igual la conjunta que la marginal." },
  { sprite: "aerosol", nombre: "El Aerosol de la Ermita", texto: "Como la iglesia sin techo del puente: deja la tabla a medias, sin los totales." },
  { sprite: "cajon", nombre: "El Cajón de Puro Borde", texto: "Solo golpea los bordes y nunca el centro: para E(XY) usa los totales en vez de las de adentro." },
  { sprite: "metropatron", nombre: "La Barra de Sèvres Confundida", texto: "París: cree que un número sacado de una muestra ya es el parámetro, cuando el parámetro usa a TODA la población." },
  { sprite: "teodolito", nombre: "El Teodolito de Méchain", texto: "Mide con un error que nunca corrigió: su promedio no cae en el parámetro, que es justamente lo que se llama SESGO." },
  { sprite: "veleta", nombre: "El Gallo de la Veleta", texto: "Gira con cada muestra nueva y por eso desconfía de todo: no distingue un estimador variable de uno eficiente." },
  { sprite: "reloj", nombre: "El Reloj que Nunca se Ajusta", texto: "Lleva siglos marcando lo mismo: por más datos que le des nunca se acerca más al valor real. Eso es no ser consistente." },
  { sprite: "gargola", nombre: "La Gárgola de los Extremos", texto: "Desde lo alto solo ve al más alto y al más bajo, y bota todos los datos del medio: desperdicia muestra, o sea no es suficiente." },
  { sprite: "censista", nombre: "El Censista del Meridiano", texto: "Jefe de París: no se fía de ninguna muestra y quiere medir a toda la población, aunque sea imposible." },
  { sprite: "bohemio", nombre: "El Bohemio Independiente", texto: "Jefe de Barranco: jura que X e Y son independientes sin haber comprobado una sola celda." },
  { sprite: "ginseng", nombre: "La Raíz que Solo Crece en Suelo Normal", texto: "Corea del Sur: cree que la no paramétrica pide datos normales. Es al revés: la no paramétrica sirve para cualquier distribución." },
  { sprite: "tambor", nombre: "El Tambor que No Distingue las Tres Pruebas", texto: "Una variable en varias poblaciones es homogeneidad; dos variables en una muestra, independencia; una variable contra una proporción, K categorías." },
  { sprite: "bandeja", nombre: "La Bandeja que No Reparte los Esperados", texto: "El esperado es total de la fila por total de la columna entre el total general: 204 × 160 / 400 = 81,6." },
  { sprite: "poste", nombre: "El Poste que Se Olvida de Restar Uno", texto: "En una tabla, GL = (filas − 1)(columnas − 1). En K categorías, GL = K − 1." },
  { sprite: "grua", nombre: "La Grúa que Lee el Valor P al Revés", texto: "Si P < α se rechaza Hp; si P ≥ α se acepta. Un valor P chiquito es evidencia CONTRA la Hp." },
  { sprite: "engranaje", nombre: "El Engranaje que No Gira en Proporción", texto: "Para probar 3:2:1 se suman las partes, 6, y se reparte el total: 675, 450 y 225 de 1350." },
  { sprite: "chaebol", nombre: "El Gerente de la Encuesta Final", texto: "Jefe de Corea del Sur: pide calcular un χ², saber cuándo corregirlo y medir la relación con el coeficiente de contingencia." },
  { sprite: "pizza", nombre: "La Pizza que No Reconoce su Distribución", texto: "Italia: conteos en un intervalo de tiempo, de 0 a infinito, son Poisson. Con un máximo definido, binomial. Tiempos en intervalos abiertos, exponencial." },
  { sprite: "vespa", nombre: "La Vespa que No Divide entre Cinco", texto: "En la binomial, π = media / máximo de éxitos: con media 2,375 y 5 actividades, π = 0,475." },
  { sprite: "torre", nombre: "La Torre que No Fusiona las Filas", texto: "Si un esperado es menor a 5, se une con otra fila, y esa fila ya no cuenta en K: de 6 filas a 5, y GL = 5 − 1 − 1 = 3." },
  { sprite: "gelato", nombre: "El Gelato sin Marca de Clase", texto: "En la exponencial, β se estima con la marca de clase de cada intervalo: β = ΣMi·oi / n = 3070/1350 = 2,274." },
  { sprite: "espresso", nombre: "El Espresso que Cuenta Mal los Grados", texto: "GL = K − m − 1. En Poisson con 7 filas y un parámetro estimado, GL = 5 y el crítico es 11,07. En JB siempre es 2." },
  { sprite: "coliseo", nombre: "El Coliseo que No Lee el Valor P", texto: "En KS no se calcula nada: se lee el valor P del Minitab. Con P > 0,150 y α = 0,05, se acepta que es normal." },
  { sprite: "nonno", nombre: "El Nonno que Prueba el Traje", texto: "Jefe de Italia: pide una prueba binomial completa, un Jarque-Bera a mano y elegir qué prueba toca según el dato que te den." },
  { sprite: "horno", nombre: "El Horno que No Pide Asimetría", texto: "España: si te dan asimetría y curtosis, es una invitación directa a Jarque-Bera, que se hace a mano." },
  { sprite: "giraldillo", nombre: "El Giraldillo que No Mira la Forma", texto: "Jarque-Bera verifica que la distribución sea simétrica y mesocúrtica. Si cumple, se asocia a una normal." },
  { sprite: "caseta", nombre: "La Caseta que Lee la P al Revés", texto: "En Kolmogorov-Smirnov, la Hp dice que SÍ es normal. Si P < α se rechaza; si P ≥ α se acepta." },
  { sprite: "andamio", nombre: "El Andamio que Se Queda con la Menos Precisa", texto: "Si tienes los datos de las dos, se sugiere Kolmogorov-Smirnov: es más precisa que Jarque-Bera." },
  { sprite: "naranja", nombre: "La Naranja que Compara lo que No Es", texto: "Levene compara VARIANZAS de varios grupos. Las medianas son trabajo de Kruskal-Wallis." },
  { sprite: "peineta", nombre: "La Peineta que Mira el Tiempo y No el Puesto", texto: "En Kruskal-Wallis importan las POSICIONES, no los valores. Si dos empatan, cada una lleva el promedio de sus puestos." },
  { sprite: "aparejador", nombre: "El Director de la Vuelta", texto: "Jefe de España: primero revisa la normalidad de cada grupo y recién después lee Levene y Kruskal-Wallis." },
];

export function galeriaPersonajes(contenedor) {
  contenedor.innerHTML = "";
  FICHAS.forEach((f, i) => {
    const t = document.createElement("figure");
    t.className = "ficha";
    t.style.animationDelay = `${i * 90}ms`;
    t.appendChild(miniatura(f.sprite, 3));
    t.insertAdjacentHTML("beforeend",
      `<figcaption><b>${f.nombre}</b><span>${f.texto}</span></figcaption>`);
    contenedor.appendChild(t);
  });
}

/**
 * temas.js — la identidad visual de cada distrito.
 *
 * Un tema decide TODO lo que hace que un distrito se sienta distinto:
 * cielo, arquitectura de fondo, vegetación, clima, colores del suelo,
 * qué bichos aparecen y cómo se llaman.
 *
 * Para crear un distrito nuevo: agrega una entrada acá y apunta a ella
 * desde el JSON del nivel con "tema": "nombreDelTema".
 */
import { CFG } from "./config.js";

const T = CFG.TILE;

/* Utilidad: repite un elemento de fondo a lo largo del nivel con parallax. */
function repetir(ctx, cam, paso, factor, dibujo) {
  const desfase = (cam * factor) % paso;
  for (let i = -1; i < Math.ceil(CFG.ANCHO_VISTA / paso) + 2; i++) {
    dibujo(i * paso - desfase, i);
  }
}

export const TEMAS = {
  /* =========================================================
     CALLAO — puerto al amanecer, garúa fina, grúas y contenedores
     ========================================================= */
  puerto: {
    nombre: "Puerto",
    cielo: [[0, "#1b2b52"], [0.45, "#3f5f8f"], [0.75, "#c98a5e"], [0.79, "#2a3346"], [1, "#101826"]],
    suelo: { cara: "#5d6b78", borde: "#8fa3b0", tierra: "#3b4650", plataforma: "#c96a3c", plataformaBorde: "#e89a63" },
    acento: "#38bdf8",
    bichos: ["gaviota", "dado", "ancla", "boya", "carta", "bolsa", "contenedor"],
    nombresBichos: [
      "La Gaviota que Llama Aleatorio a Cualquier Cosa",
      "El Dado que Canta las Probabilidades en Porcentaje",
      "El Ancla que Confunde el Espacio Muestral con el Evento",
      "La Boya que Cree que Excluyente ya es Complementario",
      "La Carta que Suma el Plato que Está Dos Veces",
      "La Bolsa que No Mira si el Papelito Vuelve",
      "El Contenedor que Ordena Sin Fijarse en los Repetidos",
    ],
    andares: ["vuela", "salta", "guardia", "patrulla", "veloz", "guardia", "patrulla"],
    jefe: "pulpo",
    nombreJefe: "El Pulpo Sumador",

    fondo(ctx, cam, t) {
      // mar al fondo
      ctx.fillStyle = "#20406b";
      ctx.fillRect(0, 300, CFG.ANCHO_VISTA, 84);
      for (let i = 0; i < 26; i++) {
        const x = (i * 63 - (cam * 0.12) % 63 + 800) % 860 - 30;
        const y = 312 + ((i * 17) % 60);
        ctx.fillStyle = "rgba(255,255,255,.18)";
        ctx.fillRect(x, y, 16, 2);
      }
      // barcos lejanos
      repetir(ctx, cam, 420, 0.18, (x) => {
        ctx.fillStyle = "#16233d";
        ctx.fillRect(x + 40, 292, 78, 14);
        ctx.fillRect(x + 62, 274, 10, 18);
        ctx.fillRect(x + 82, 280, 6, 12);
      });
      // grúas del puerto
      repetir(ctx, cam, 260, 0.42, (x) => {
        ctx.fillStyle = "#243b56";
        ctx.fillRect(x + 30, 232, 9, 152);
        ctx.fillRect(x + 30, 226, 104, 8);
        ctx.fillRect(x + 124, 234, 6, 30);
        ctx.fillStyle = "#ff9f45";
        ctx.fillRect(x + 26, 220, 17, 8);
      });
      // faro (queda al fondo, sobre la línea del horizonte)
      repetir(ctx, cam, 900, 0.3, (x) => {
        ctx.fillStyle = "#f2f6ff"; ctx.fillRect(x + 700, 244, 16, 92);
        ctx.fillStyle = "#ff5470";
        ctx.fillRect(x + 700, 262, 16, 9); ctx.fillRect(x + 700, 286, 16, 9);
        ctx.fillStyle = "#ffd166"; ctx.fillRect(x + 702, 234, 12, 10);
      });
      // pila de contenedores
      repetir(ctx, cam, 190, 0.62, (x, i) => {
        const cols = ["#2f6b8f", "#c14a22", "#3f7d5c", "#8f5da8"];
        for (let k = 0; k < 4; k++) {
          const cx = x + 20 + (k % 2) * 52, cy = 336 - Math.floor(k / 2) * 26;
          ctx.fillStyle = cols[(i + k) % cols.length];
          ctx.fillRect(cx, cy, 48, 24);
          ctx.fillStyle = "rgba(0,0,0,.25)";
          ctx.fillRect(cx, cy + 20, 48, 4);
        }
      });
    },

    clima(ctx, t) {
      // garúa chalaca: líneas finas y diagonales
      ctx.strokeStyle = "rgba(200,225,255,.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < 70; i++) {
        const x = (i * 137 + t * 2.2) % 860 - 30;
        const y = (i * 71 + t * 6.5) % 500;
        ctx.moveTo(x, y); ctx.lineTo(x - 3, y + 9);
      }
      ctx.stroke();
      // banda de neblina
      ctx.fillStyle = "rgba(226,236,255,.10)";
      ctx.fillRect(0, 250 + Math.sin(t / 90) * 6, CFG.ANCHO_VISTA, 60);
    },
  },

  /* =========================================================
     SAN MIGUEL — parque frente al mar, sol, cometas y áreas verdes
     ========================================================= */
  parque: {
    nombre: "Parque",
    cielo: [[0, "#2f8fd6"], [0.5, "#6cc4ec"], [0.82, "#bfe8f7"], [1, "#e8f6c9"]],
    suelo: { cara: "#8a6a48", borde: "#5ec46a", tierra: "#5f452e", plataforma: "#9aa7c7", plataformaBorde: "#d8e2ff" },
    acento: "#4ade80",
    bichos: ["paloma", "tombola", "signos", "cometa", "cerebro", "ramitas", "cono"],
    nombresBichos: [
      "La Paloma que Mezcla las Tres Técnicas",
      "La Tómbola donde Nadie Hace Cola",
      "Los Signos que Confunden el «Y» con el «O»",
      "La Cometa que se Olvida del Complemento",
      "El Cerebro al que Nadie Deja Pensar",
      "Las Ramitas que Suman donde Había que Multiplicar",
      "El Cono que Sigue Contando a Todo el Mundo",
    ],
    andares: ["patrulla", "salta", "guardia", "vuela", "veloz", "guardia", "patrulla"],
    jefe: "combi",
    nombreJefe: "La Combi Condicionada",

    fondo(ctx, cam, t) {
      // sol
      ctx.fillStyle = "rgba(255,231,150,.95)";
      ctx.beginPath(); ctx.arc(690, 92, 34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,231,150,.18)";
      ctx.beginPath(); ctx.arc(690, 92, 54, 0, Math.PI * 2); ctx.fill();
      // mar al fondo
      ctx.fillStyle = "#2f8fd6";
      ctx.fillRect(0, 296, CFG.ANCHO_VISTA, 30);
      // cometas en el cielo
      repetir(ctx, cam, 340, 0.15, (x, i) => {
        const cy = 70 + ((i * 53) % 90) + Math.sin(t / 40 + i) * 8;
        const cx = x + 120;
        ctx.fillStyle = ["#ff5470", "#ffd166", "#4ade80"][i % 3];
        ctx.beginPath();
        ctx.moveTo(cx, cy - 10); ctx.lineTo(cx + 10, cy); ctx.lineTo(cx, cy + 12); ctx.lineTo(cx - 10, cy);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(cx, cy + 12); ctx.quadraticCurveTo(cx - 14, cy + 34, cx + 4, cy + 52); ctx.stroke();
      });
      // edificios del malecón
      repetir(ctx, cam, 200, 0.45, (x, i) => {
        const alto = 90 + ((i * 37) % 60);
        ctx.fillStyle = ["#e8e2d2", "#f4d9c0", "#dce6ef"][i % 3];
        ctx.fillRect(x + 24, 326 - alto, 96, alto);
        ctx.fillStyle = "rgba(90,110,130,.55)";
        for (let fy = 326 - alto + 12; fy < 316; fy += 20)
          for (let fx = x + 34; fx < x + 112; fx += 20) ctx.fillRect(fx, fy, 10, 12);
        ctx.fillStyle = "#c9553f";
        ctx.fillRect(x + 20, 326 - alto - 8, 104, 8);
      });
      // arboleda del parque
      repetir(ctx, cam, 150, 0.68, (x, i) => {
        const bx = x + 40, by = 350 - (i % 2) * 8;
        ctx.fillStyle = "#6b4a2c"; ctx.fillRect(bx + 12, by, 8, 34);
        ctx.fillStyle = i % 2 ? "#3f9d55" : "#4fbb63";
        ctx.beginPath(); ctx.arc(bx + 16, by - 6, 22, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.15)";
        ctx.beginPath(); ctx.arc(bx + 9, by - 13, 9, 0, Math.PI * 2); ctx.fill();
      });
    },

    clima(ctx, t) {
      // hojitas y destellos que cruzan la pantalla
      for (let i = 0; i < 22; i++) {
        const x = (i * 191 - t * 1.4) % 860 - 30;
        const y = 60 + ((i * 83) % 300) + Math.sin(t / 30 + i) * 14;
        ctx.fillStyle = i % 3 ? "rgba(120,220,140,.55)" : "rgba(255,240,170,.65)";
        ctx.fillRect(x, y, 5, 4);
      }
    },
  },

  /* =========================================================
     PUEBLO LIBRE — plaza colonial al mediodía, casonas y palmeras
     ========================================================= */
  plaza: {
    nombre: "Plaza",
    cielo: [[0, "#5fb2e8"], [0.55, "#9ad6f2"], [0.85, "#ffe9c2"], [1, "#f7d9a0"]],
    suelo: { cara: "#c9a877", borde: "#e8cfa0", tierra: "#8f7448", plataforma: "#b8543f", plataformaBorde: "#e08f74" },
    acento: "#ff9f45",
    bichos: ["pizarra", "farol", "paloma", "monton", "cuy", "escalera", "porcentaje"],
    nombresBichos: [
      "La Pizarra del Modelo",
      "El Farol que no Llega a Uno",
      "La Paloma que se Cree Muestra",
      "El Montón Cargado a un Lado",
      "El Cuy que Vuelve a la Bolsa",
      "La Escalera que Nunca Baja",
      "El Porcentaje que se Friega",
    ],
    andares: ["guardia", "patrulla", "vuela", "salta", "veloz", "guardia", "patrulla"],
    jefe: "torito",
    nombreJefe: "El Torito de la Varianza",

    fondo(ctx, cam, t) {
      // sol de mediodía bien alto
      ctx.fillStyle = "rgba(255,244,200,.95)";
      ctx.beginPath(); ctx.arc(120, 62, 30, 0, Math.PI * 2); ctx.fill();
      // cerros secos al fondo
      for (let i = 0; i < 10; i++) {
        const hx = i * 300 - (cam * 0.2) % 3000;
        ctx.fillStyle = "#c2a882";
        ctx.beginPath();
        ctx.moveTo(hx, 330); ctx.lineTo(hx + 130, 214); ctx.lineTo(hx + 260, 330);
        ctx.closePath(); ctx.fill();
      }
      // casonas coloniales con balcones y teja
      repetir(ctx, cam, 210, 0.45, (x, i) => {
        const alto = 110 + ((i * 41) % 46);
        const cuerpo = ["#f4e7d2", "#f2d6b8", "#e8dcc0"][i % 3];
        ctx.fillStyle = cuerpo;
        ctx.fillRect(x + 20, 330 - alto, 118, alto);
        ctx.fillStyle = "#a8452c";                       // techo de teja
        ctx.fillRect(x + 12, 330 - alto - 12, 134, 12);
        ctx.fillStyle = "#7a5c3a";                       // balcón de madera
        ctx.fillRect(x + 36, 330 - alto + 30, 86, 26);
        ctx.fillStyle = "#3d2c1a";
        for (let bx = x + 40; bx < x + 118; bx += 10) ctx.fillRect(bx, 330 - alto + 34, 4, 18);
        ctx.fillStyle = "#5b7d99";                       // portón
        ctx.fillRect(x + 62, 330 - 42, 34, 42);
      });
      // palmeras de la plaza
      repetir(ctx, cam, 160, 0.66, (x, i) => {
        const px = x + 50, py = 352 - (i % 2) * 6;
        ctx.fillStyle = "#8a6a3f";
        ctx.fillRect(px + 8, py - 46, 7, 46);
        ctx.fillStyle = i % 2 ? "#3f9d55" : "#4fbb63";
        for (let k = -2; k <= 2; k++) {
          ctx.beginPath();
          ctx.ellipse(px + 11 + k * 13, py - 50, 15, 6, k * 0.35, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      // banderitas de fiesta cruzando la plaza
      repetir(ctx, cam, 240, 0.55, (x) => {
        ctx.strokeStyle = "rgba(60,40,20,.5)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x, 150); ctx.quadraticCurveTo(x + 120, 178, x + 240, 150); ctx.stroke();
        for (let k = 1; k < 8; k++) {
          const bx = x + k * 30, by = 150 + Math.sin((k / 8) * Math.PI) * 26;
          ctx.fillStyle = ["#ff5470", "#ffd166", "#4ade80", "#38bdf8"][k % 4];
          ctx.beginPath();
          ctx.moveTo(bx, by); ctx.lineTo(bx + 9, by); ctx.lineTo(bx + 4, by + 12);
          ctx.closePath(); ctx.fill();
        }
      });
    },

    clima(ctx, t) {
      // polvillo dorado flotando en el aire caliente
      for (let i = 0; i < 26; i++) {
        const x = (i * 173 + t * 0.6) % 860 - 30;
        const y = 90 + ((i * 97) % 280) + Math.sin(t / 40 + i) * 10;
        ctx.fillStyle = "rgba(255,226,160,.55)";
        ctx.fillRect(x, y, 3, 3);
      }
    },
  },

  /* =========================================================
     JESÚS MARÍA — Campo de Marte por la tarde: jacarandás en flor,
     las torres de la Residencial San Felipe y jardines geométricos
     ========================================================= */
  campo: {
    nombre: "Campo",
    cielo: [[0, "#3d5a9e"], [0.42, "#7f8fd0"], [0.78, "#e2a6c8"], [1, "#ffd9b0"]],
    suelo: { cara: "#6f8f4a", borde: "#9ed46b", tierra: "#4a5b30", plataforma: "#8f7bbd", plataformaBorde: "#c9b6ef" },
    acento: "#c084fc",
    bichos: ["flor", "banca", "ardilla"],
    nombresBichos: ["La Flor Puntual", "La Banca Discreta", "La Ardilla sin Normalizar"],
    jefe: "monumento",
    nombreJefe: "El Monumento Acumulado",

    fondo(ctx, cam, t) {
      // sol bajo de la tarde
      ctx.fillStyle = "rgba(255,214,170,.95)";
      ctx.beginPath(); ctx.arc(610, 150, 38, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,196,150,.16)";
      ctx.beginPath(); ctx.arc(610, 150, 66, 0, Math.PI * 2); ctx.fill();

      // torres de la Residencial San Felipe: bloques altos y parejos
      repetir(ctx, cam, 260, 0.32, (x, i) => {
        const alto = 150 + ((i * 53) % 70);
        ctx.fillStyle = ["#b9b0a4", "#a8a396", "#c6bcae"][i % 3];
        ctx.fillRect(x + 30, 330 - alto, 78, alto);
        // ventanas en rejilla, algunas ya encendidas
        for (let fy = 330 - alto + 14; fy < 318; fy += 18) {
          for (let fx = x + 38; fx < x + 102; fx += 16) {
            const encendida = ((fx + fy + i * 7) % 5) === 0;
            ctx.fillStyle = encendida ? "rgba(255,214,140,.9)" : "rgba(70,80,96,.6)";
            ctx.fillRect(fx, fy, 9, 11);
          }
        }
      });

      // jacarandás en flor: copa morada y tronco delgado
      repetir(ctx, cam, 145, 0.66, (x, i) => {
        const bx = x + 36, by = 352 - (i % 2) * 10;
        ctx.fillStyle = "#5b4630"; ctx.fillRect(bx + 13, by - 34, 6, 34);
        ctx.fillStyle = i % 2 ? "#8b5cf6" : "#a678f0";
        ctx.beginPath(); ctx.arc(bx + 16, by - 42, 20, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(bx + 3, by - 34, 13, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(bx + 29, by - 34, 13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.16)";
        ctx.beginPath(); ctx.arc(bx + 9, by - 50, 8, 0, Math.PI * 2); ctx.fill();
      });

      // jardines geométricos del parque, en franjas horizontales
      repetir(ctx, cam, 96, 0.82, (x, i) => {
        ctx.fillStyle = ["#e05f8f", "#ffd166", "#f2f6ff"][i % 3];
        for (let k = 0; k < 4; k++) ctx.fillRect(x + 10 + k * 18, 362 - (i % 2) * 4, 9, 5);
        ctx.fillStyle = "#4c6b33";
        ctx.fillRect(x + 6, 368 - (i % 2) * 4, 82, 4);
      });
    },

    clima(ctx, t) {
      // pétalos de jacarandá cayendo en diagonal
      for (let i = 0; i < 24; i++) {
        const x = (i * 167 - t * 0.9) % 860 - 30;
        const y = (50 + i * 89 + t * 0.7) % 380;
        ctx.fillStyle = i % 4 ? "rgba(168,120,240,.6)" : "rgba(255,214,180,.65)";
        ctx.fillRect(x, y, 4, 6);
      }
    },
  },

  /* =========================================================
     LINCE — feria de noche: carpa de circo, rueda de la fortuna,
     guirnaldas de focos y confeti en el aire
     ========================================================= */
  feria: {
    nombre: "Feria",
    cielo: [[0, "#140d2e"], [0.45, "#2b1b58"], [0.8, "#5b2a72"], [1, "#a3486b"]],
    suelo: { cara: "#7a4a8f", borde: "#c98adf", tierra: "#3f2455", plataforma: "#e0b23c", plataformaBorde: "#ffe28a" },
    acento: "#ffd166",
    bichos: ["globo", "diana", "algodon"],
    nombresBichos: ["El Globo Percentil", "La Diana sin Ponderar", "El Algodón Asimétrico"],
    jefe: "payaso",
    nombreJefe: "El Payaso de Pearson",

    fondo(ctx, cam, t) {
      // luna y estrellas
      ctx.fillStyle = "rgba(255,247,214,.95)";
      ctx.beginPath(); ctx.arc(690, 74, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#1b1240";
      ctx.beginPath(); ctx.arc(700, 66, 22, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 40; i++) {
        const x = (i * 197 - (cam * 0.05)) % 900 - 20;
        const y = 20 + ((i * 71) % 200);
        const brillo = 0.35 + 0.45 * Math.abs(Math.sin(t / 30 + i));
        ctx.fillStyle = `rgba(255,255,255,${brillo.toFixed(2)})`;
        ctx.fillRect(x, y, 2, 2);
      }

      // rueda de la fortuna al fondo
      repetir(ctx, cam, 520, 0.22, (x) => {
        const cx = x + 150, cy = 208, r = 72;
        ctx.strokeStyle = "rgba(255,209,102,.75)"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * Math.PI * 2 + t / 120;
          ctx.beginPath(); ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); ctx.stroke();
          ctx.fillStyle = ["#ff5470", "#ffd166", "#4ade80", "#38bdf8"][k % 4];
          ctx.fillRect(cx + Math.cos(a) * r - 5, cy + Math.sin(a) * r - 5, 10, 10);
        }
        ctx.strokeStyle = "rgba(200,160,90,.6)";
        ctx.beginPath(); ctx.moveTo(cx - 26, 330); ctx.lineTo(cx, cy);
        ctx.lineTo(cx + 26, 330); ctx.stroke();
      });

      // carpas de circo a rayas
      repetir(ctx, cam, 230, 0.48, (x, i) => {
        const bx = x + 30, base = 330, alto = 96 + ((i * 29) % 26);
        ctx.fillStyle = i % 2 ? "#d94f6b" : "#e0396b";
        ctx.beginPath();
        ctx.moveTo(bx + 62, base - alto - 26);
        ctx.lineTo(bx + 124, base); ctx.lineTo(bx, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(255,245,225,.85)";
        for (let k = 0; k < 3; k++) {
          ctx.beginPath();
          ctx.moveTo(bx + 62, base - alto - 26);
          ctx.lineTo(bx + 20 + k * 34, base); ctx.lineTo(bx + 32 + k * 34, base);
          ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = "#ffd166";
        ctx.beginPath(); ctx.arc(bx + 62, base - alto - 30, 5, 0, Math.PI * 2); ctx.fill();
      });

      // guirnaldas de focos cruzando la feria
      repetir(ctx, cam, 250, 0.7, (x) => {
        ctx.strokeStyle = "rgba(255,255,255,.28)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x, 172); ctx.quadraticCurveTo(x + 125, 214, x + 250, 172); ctx.stroke();
        for (let k = 1; k < 9; k++) {
          const p = k / 9;
          const fx = x + 250 * p;
          const fy = 172 + Math.sin(p * Math.PI) * 40;
          const on = ((k + Math.floor(t / 18)) % 3) !== 0;
          ctx.fillStyle = on ? ["#ffd166", "#ff8fab", "#8ef2c0"][k % 3] : "rgba(120,110,150,.5)";
          ctx.beginPath(); ctx.arc(fx, fy, 3.5, 0, Math.PI * 2); ctx.fill();
        }
      });
    },

    clima(ctx, t) {
      // confeti cayendo y girando
      for (let i = 0; i < 30; i++) {
        const x = (i * 149 + Math.sin(t / 40 + i) * 22) % 860 - 20;
        const y = (i * 73 + t * 1.1) % 400;
        ctx.fillStyle = ["rgba(255,209,102,.75)", "rgba(255,143,171,.75)", "rgba(142,242,192,.7)", "rgba(139,180,255,.7)"][i % 4];
        const ancho = 3 + (i % 2) * 2;
        ctx.fillRect(x, y, ancho, 5);
      }
    },
  },

  /* =========================================================
     SAN ISIDRO — el distrito financiero al mediodía: torres de
     vidrio, los olivos del Olivar y garúa fina de Lima
     ========================================================= */
  torres: {
    nombre: "Torres",
    cielo: [[0, "#8fa8c4"], [0.45, "#b6c8db"], [0.8, "#d8e3ec"], [1, "#eef3f7"]],
    suelo: { cara: "#8d99a6", borde: "#5f8f52", tierra: "#5b6470", plataforma: "#3f6f9e", plataformaBorde: "#8fc4ea" },
    acento: "#2f7fc4",
    bichos: ["maletin", "corbata", "cafe"],
    nombresBichos: ["El Maletín sin Reemplazo", "La Corbata Geométrica", "El Café de Poisson"],
    jefe: "ejecutivo",
    nombreJefe: "El Ejecutivo Binomial",

    fondo(ctx, cam, t) {
      // sol tapado por la garúa limeña
      ctx.fillStyle = "rgba(255,255,240,.45)";
      ctx.beginPath(); ctx.arc(560, 88, 40, 0, Math.PI * 2); ctx.fill();

      // torres de vidrio, altas y de distinto tono
      repetir(ctx, cam, 190, 0.3, (x, i) => {
        const alto = 170 + ((i * 61) % 90);
        const tono = ["#6f8ba8", "#7e99b4", "#607d9b"][i % 3];
        ctx.fillStyle = tono;
        ctx.fillRect(x + 24, 330 - alto, 92, alto);
        for (let fy = 330 - alto + 10; fy < 322; fy += 14) {
          ctx.fillStyle = "rgba(200,226,245,.55)";
          ctx.fillRect(x + 30, fy, 80, 7);
        }
        ctx.fillStyle = "rgba(255,255,255,.22)";
        ctx.fillRect(x + 30, 330 - alto, 18, alto);
        ctx.fillStyle = "#4a5b6b";
        ctx.fillRect(x + 68, 330 - alto - 18, 3, 18);
      });

      // torres bajas de segunda fila
      repetir(ctx, cam, 120, 0.5, (x, i) => {
        const alto = 70 + ((i * 37) % 40);
        ctx.fillStyle = ["#93a7ba", "#a4b5c5"][i % 2];
        ctx.fillRect(x + 14, 330 - alto, 62, alto);
        ctx.fillStyle = "rgba(70,90,110,.45)";
        for (let fy = 330 - alto + 8; fy < 324; fy += 12)
          for (let fx = x + 20; fx < x + 70; fx += 12) ctx.fillRect(fx, fy, 7, 7);
      });

      // los olivos del Olivar
      repetir(ctx, cam, 132, 0.7, (x, i) => {
        const bx = x + 40, by = 354 - (i % 2) * 8;
        ctx.fillStyle = "#6b5a3f"; ctx.fillRect(bx + 12, by - 30, 7, 30);
        ctx.fillStyle = i % 2 ? "#6f9a5c" : "#7fae6a";
        ctx.beginPath(); ctx.ellipse(bx + 15, by - 38, 22, 15, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.18)";
        ctx.beginPath(); ctx.ellipse(bx + 8, by - 43, 9, 6, 0, 0, Math.PI * 2); ctx.fill();
      });
    },

    clima(ctx, t) {
      // garúa fina: hilitos verticales muy tenues
      for (let i = 0; i < 34; i++) {
        const x = (i * 131 - t * 0.5) % 860 - 20;
        const y = (i * 97 + t * 2.6) % 400;
        ctx.fillStyle = "rgba(226,238,248,.35)";
        ctx.fillRect(x, y, 1, 9);
      }
    },
  },
  acantilado: {
    nombre: "Acantilado",
    cielo: [[0, "#1f3a6e"], [0.4, "#5a6fae"], [0.72, "#e8896b"], [1, "#ffd39b"]],
    suelo: { cara: "#9a7f5e", borde: "#7fae5c", tierra: "#6b563c", plataforma: "#2f7fc4", plataformaBorde: "#93cdf2" },
    acento: "#ff9f45",
    bichos: ["parapente", "tabla", "cangrejo"],
    nombresBichos: ["El Parapente Puntual", "La Tabla de Densidad", "El Cangrejo Mal Tipificado"],
    jefe: "gato",
    nombreJefe: "El Gato de la Tablita Z",

    fondo(ctx, cam, t) {
      // sol metiéndose al mar
      ctx.fillStyle = "rgba(255,214,140,.95)";
      ctx.beginPath(); ctx.arc(600, 240, 44, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,180,120,.20)";
      ctx.beginPath(); ctx.arc(600, 240, 74, 0, Math.PI * 2); ctx.fill();

      // el Pacífico, con el reflejo del sol
      ctx.fillStyle = "#274a80";
      ctx.fillRect(0, 258, CFG.ANCHO_VISTA, 76);
      for (let i = 0; i < 30; i++) {
        const x = (i * 61 - (cam * 0.08)) % 880 - 30;
        const y = 268 + ((i * 23) % 56);
        const cerca = Math.abs(x - 600) < 110;
        ctx.fillStyle = cerca ? "rgba(255,214,150,.45)" : "rgba(255,255,255,.16)";
        ctx.fillRect(x, y, 18, 2);
      }

      // parapentes cruzando el cielo
      repetir(ctx, cam, 300, 0.12, (x, i) => {
        const px = x + 90;
        const py = 80 + ((i * 47) % 70) + Math.sin(t / 50 + i) * 10;
        ctx.fillStyle = ["#e0562f", "#ffd166", "#4ade80"][i % 3];
        ctx.beginPath();
        ctx.moveTo(px - 22, py); ctx.quadraticCurveTo(px, py - 14, px + 22, py);
        ctx.quadraticCurveTo(px, py + 5, px - 22, py);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,.4)"; ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px - 14, py + 2); ctx.lineTo(px, py + 18);
        ctx.moveTo(px + 14, py + 2); ctx.lineTo(px, py + 18); ctx.stroke();
        ctx.fillStyle = "#2f3a56";
        ctx.fillRect(px - 3, py + 18, 6, 8);
      });

      // edificios del malecón, en el borde del acantilado
      repetir(ctx, cam, 165, 0.42, (x, i) => {
        const alto = 96 + ((i * 43) % 54);
        ctx.fillStyle = ["#e6ddd0", "#d8cfc2", "#efe6da"][i % 3];
        ctx.fillRect(x + 18, 334 - alto, 74, alto);
        ctx.fillStyle = "rgba(90,110,140,.5)";
        for (let fy = 334 - alto + 10; fy < 328; fy += 15)
          for (let fx = x + 24; fx < x + 86; fx += 14) ctx.fillRect(fx, fy, 8, 9);
        ctx.fillStyle = "rgba(255,200,150,.5)";
        ctx.fillRect(x + 18, 334 - alto, 74, 4);
      });

      // la baranda del malecón y el pasto del borde
      repetir(ctx, cam, 64, 0.72, (x) => {
        ctx.fillStyle = "#5f7a4a";
        ctx.fillRect(x, 356, 64, 8);
        ctx.strokeStyle = "rgba(240,240,235,.55)"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x, 348); ctx.lineTo(x + 64, 348); ctx.stroke();
        ctx.fillStyle = "rgba(240,240,235,.55)";
        ctx.fillRect(x + 8, 348, 3, 10);
        ctx.fillRect(x + 44, 348, 3, 10);
      });
    },

    clima(ctx, t) {
      // brisa del mar: motitas claras cruzando en horizontal
      for (let i = 0; i < 22; i++) {
        const x = (i * 179 - t * 2.2) % 900 - 30;
        const y = 70 + ((i * 89) % 260) + Math.sin(t / 26 + i) * 6;
        ctx.fillStyle = "rgba(255,236,210,.4)";
        ctx.fillRect(x, y, 9, 1);
      }
    },
  },
  barranco: {
    nombre: "Barranco",
    cielo: [[0, "#160f33"], [0.4, "#33205c"], [0.75, "#7a3f76"], [1, "#c9705f"]],
    suelo: { cara: "#7b6b8f", borde: "#c9a4d6", tierra: "#3d3350", plataforma: "#e07a3f", plataformaBorde: "#ffbc82" },
    acento: "#ff8fab",
    bichos: ["guitarra", "aerosol", "cajon"],
    nombresBichos: ["La Guitarra de Dos Cuerdas", "El Aerosol de la Ermita", "El Cajón de Puro Borde"],
    jefe: "bohemio",
    nombreJefe: "El Bohemio Independiente",

    fondo(ctx, cam, t) {
      // luna llena sobre el mar
      ctx.fillStyle = "rgba(255,246,222,.92)";
      ctx.beginPath(); ctx.arc(650, 84, 30, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,230,190,.14)";
      ctx.beginPath(); ctx.arc(650, 84, 52, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 34; i++) {
        const x = (i * 173 - (cam * 0.04)) % 900 - 20;
        const y = 18 + ((i * 67) % 170);
        ctx.fillStyle = `rgba(255,255,255,${(0.3 + 0.4 * Math.abs(Math.sin(t / 34 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 2, 2);
      }

      // el mar al fondo, con el reflejo de la luna
      ctx.fillStyle = "#1d2b52";
      ctx.fillRect(0, 250, CFG.ANCHO_VISTA, 52);
      for (let i = 0; i < 24; i++) {
        const x = (i * 71 - (cam * 0.07)) % 880 - 30;
        const y = 258 + ((i * 19) % 38);
        ctx.fillStyle = Math.abs(x - 650) < 90 ? "rgba(255,240,200,.4)" : "rgba(255,255,255,.12)";
        ctx.fillRect(x, y, 14, 2);
      }

      // el Puente de los Suspiros, en silueta
      repetir(ctx, cam, 430, 0.26, (x) => {
        const bx = x + 60, base = 302;
        ctx.fillStyle = "#2c2140";
        ctx.fillRect(bx, base - 8, 150, 10);
        // arco
        ctx.beginPath();
        ctx.moveTo(bx + 30, base + 2);
        ctx.quadraticCurveTo(bx + 75, base - 34, bx + 120, base + 2);
        ctx.lineTo(bx + 120, base + 26); ctx.lineTo(bx + 30, base + 26);
        ctx.closePath(); ctx.fill();
        // barandas
        ctx.fillStyle = "#3d2f56";
        for (let k = 0; k < 10; k++) ctx.fillRect(bx + 6 + k * 15, base - 22, 3, 14);
        ctx.fillRect(bx, base - 24, 150, 3);
        // farolitos
        ctx.fillStyle = "rgba(255,209,120,.9)";
        ctx.beginPath(); ctx.arc(bx + 8, base - 30, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(bx + 142, base - 30, 3.5, 0, Math.PI * 2); ctx.fill();
      });

      // casonas de colores con murales
      repetir(ctx, cam, 158, 0.48, (x, i) => {
        const alto = 104 + ((i * 47) % 44);
        const cuerpo = ["#e0568f", "#f0a03c", "#4fb0a8", "#8f6fd0"][i % 4];
        ctx.fillStyle = cuerpo;
        ctx.fillRect(x + 16, 334 - alto, 78, alto);
        // teja
        ctx.fillStyle = "#8f3b2c";
        ctx.fillRect(x + 10, 334 - alto - 9, 90, 9);
        // ventanas encendidas
        ctx.fillStyle = "rgba(255,220,150,.85)";
        for (let fy = 334 - alto + 16; fy < 322; fy += 22)
          for (let fx = x + 24; fx < x + 86; fx += 22) ctx.fillRect(fx, fy, 11, 13);
        // mural en la pared
        ctx.fillStyle = "rgba(255,255,255,.22)";
        ctx.beginPath(); ctx.arc(x + 55, 334 - 30, 13, 0, Math.PI * 2); ctx.fill();
      });

      // guirnaldas de foquitos sobre la bajada
      repetir(ctx, cam, 220, 0.72, (x) => {
        ctx.strokeStyle = "rgba(255,255,255,.25)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x, 190); ctx.quadraticCurveTo(x + 110, 228, x + 220, 190); ctx.stroke();
        for (let k = 1; k < 8; k++) {
          const p = k / 8;
          const fx = x + 220 * p, fy = 190 + Math.sin(p * Math.PI) * 36;
          ctx.fillStyle = ["#ffd166", "#ff8fab", "#8ef2c0", "#9fc4ff"][k % 4];
          ctx.beginPath(); ctx.arc(fx, fy, 3, 0, Math.PI * 2); ctx.fill();
        }
      });
    },

    clima(ctx, t) {
      // luciérnagas tibias flotando entre las casonas
      for (let i = 0; i < 20; i++) {
        const x = (i * 157 + Math.sin(t / 50 + i) * 30) % 880 - 20;
        const y = 120 + ((i * 83) % 230) + Math.cos(t / 38 + i) * 12;
        const brillo = 0.25 + 0.5 * Math.abs(Math.sin(t / 22 + i * 1.7));
        ctx.fillStyle = `rgba(255,214,140,${brillo.toFixed(2)})`;
        ctx.fillRect(x, y, 3, 3);
      }
    },
  },
  /* =========================================================
     PARÍS — la primera parada fuera del Perú. Un muelle del Sena a
     media mañana: la Torre Eiffel asomando por encima de los techos
     de zinc, la hilera haussmaniana de piedra clara, el río con su
     puente de arcos, los plátanos podados en cuadro y la
     boulangerie de la esquina con su toldo. Acá nadie midió nunca
     el meridiano entero: midieron un arco y de esa MUESTRA
     dedujeron cuánto mide el metro.
     OJO 1: el fondo no lleva barras, teodolitos, veletas, relojes ni
     gárgolas sueltas — esos son los bichos.
     OJO 2: el plano del suelo baja SIN CORTES desde los edificios
     hasta la vereda. Si queda un hueco, se asoma el cielo y el
     fondo parece tener un lago.
     OJO 3: de la torre se ve del primer piso para arriba, que es lo
     que se ve de verdad desde cualquier vereda. Si los edificios
     suben, hay que subir también los pisos de la torre o queda
     pareciendo el campanario de una iglesia.
     ========================================================= */
  sena: {
    nombre: "París",
    cielo: [[0, "#6d9bc9"], [0.4, "#a6bfd2"], [0.76, "#ccd0cb"], [1, "#e0d9c8"]],
    suelo: { cara: "#a89e8c", borde: "#c4bba8", tierra: "#574f44", plataforma: "#5a6b74", plataformaBorde: "#e8c15a" },
    acento: "#c2264a",

    bichos: ["metropatron", "teodolito", "veleta", "reloj", "gargola"],
    nombresBichos: [
      "La Barra de Sèvres Confundida",
      "El Teodolito de Méchain",
      "El Gallo de la Veleta",
      "El Reloj que Nunca se Ajusta",
      "La Gárgola de los Extremos",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "censista",
    nombreJefe: "El Censista del Meridiano",

    fondo(ctx, cam, t) {
      // el sol pálido del norte, tibio y detrás de una nube fina
      ctx.fillStyle = "rgba(255,244,214,.26)";
      ctx.beginPath(); ctx.arc(642, 56, 58, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,249,228,.92)";
      ctx.beginPath(); ctx.arc(642, 56, 25, 0, Math.PI * 2); ctx.fill();

      // LA TORRE EIFFEL, lejísimos, del primer piso para arriba
      repetir(ctx, cam, 1100, 0.07, (x, i) => {
        const bx = x + 240, base = 252;
        ctx.fillStyle = "#6f7682";
        ctx.beginPath();
        ctx.moveTo(bx - 56, base);                                  // pata izquierda, por fuera
        ctx.quadraticCurveTo(bx - 34, base - 34, bx - 24, base - 58);
        ctx.lineTo(bx - 12, base - 112);
        ctx.lineTo(bx - 5, base - 166);
        ctx.lineTo(bx - 3, base - 204);                             // la aguja
        ctx.lineTo(bx + 3, base - 204);
        ctx.lineTo(bx + 5, base - 166);
        ctx.lineTo(bx + 12, base - 112);
        ctx.lineTo(bx + 24, base - 58);
        ctx.quadraticCurveTo(bx + 34, base - 34, bx + 56, base);
        ctx.lineTo(bx + 36, base);                                  // el hueco del arco de abajo
        ctx.quadraticCurveTo(bx + 20, base - 30, bx + 13, base - 58);
        ctx.lineTo(bx - 13, base - 58);
        ctx.quadraticCurveTo(bx - 20, base - 30, bx - 36, base);
        ctx.closePath(); ctx.fill();
        ctx.fillRect(bx - 52, base - 62, 104, 6);                   // primer piso
        ctx.fillRect(bx - 28, base - 116, 56, 5);                   // segundo piso
        ctx.fillRect(bx - 13, base - 170, 26, 4);                   // la cima
      });

      // LA HILERA HAUSSMANIANA: piedra clara, techo de zinc y buhardillas
      repetir(ctx, cam, 232, 0.22, (x, i) => {
        const bx = x + 10, base = 306, alto = 64 + ((i * 29) % 24);
        ctx.fillStyle = ["#ddd5c1", "#d2c9b3", "#e4dcc8"][i % 3];
        ctx.fillRect(bx, base - alto, 206, alto);
        ctx.fillStyle = "#79818a";                                  // el techo de zinc
        ctx.beginPath();
        ctx.moveTo(bx - 6, base - alto);
        ctx.lineTo(bx + 30, base - alto - 26);
        ctx.lineTo(bx + 176, base - alto - 26);
        ctx.lineTo(bx + 212, base - alto);
        ctx.closePath(); ctx.fill();
        for (let k = 0; k < 3; k++) {                               // las buhardillas
          ctx.fillStyle = "#4e565d";
          ctx.fillRect(bx + 44 + k * 56, base - alto - 21, 16, 14);
          ctx.fillStyle = "rgba(246,243,232,.55)";
          ctx.fillRect(bx + 47 + k * 56, base - alto - 18, 10, 8);
        }
        ctx.fillStyle = "rgba(58,54,44,.38)";                       // las ventanas altas
        for (let k = 0; k < 5; k++) ctx.fillRect(bx + 14 + k * 38, base - alto + 15, 18, 28);
        ctx.fillStyle = "#464640";                                  // el balcón corrido de fierro
        ctx.fillRect(bx + 8, base - alto + 46, 190, 4);
      });

      // EL PLANO DEL SUELO, de los edificios a la vereda y SIN CORTES:
      // el muelle de enfrente, el río y el muelle de este lado
      ctx.fillStyle = "#9e9484";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 10);
      ctx.fillStyle = "#54675f";                                    // EL SENA, verde grisáceo
      ctx.fillRect(0, 316, CFG.ANCHO_VISTA, 30);
      ctx.fillStyle = "#677d72";
      ctx.fillRect(0, 316, CFG.ANCHO_VISTA, 5);
      for (let i = 0; i < 34; i++) {
        const x = (i * 57 - cam * 0.22) % 960 - 40;
        ctx.fillStyle = "rgba(228,238,228,.28)";
        ctx.fillRect(x, 324 + ((i * 23) % 18), 15, 2);
      }
      ctx.fillStyle = "#a1978a";                                    // el muelle de este lado
      ctx.fillRect(0, 346, CFG.ANCHO_VISTA, 36);
      ctx.fillStyle = "#b8ae9c";                                    // el pretil del muelle
      ctx.fillRect(0, 346, CFG.ANCHO_VISTA, 4);

      // EL PUENTE DE ARCOS, que es lo que termina de contar que eso es un río
      repetir(ctx, cam, 430, 0.30, (x, i) => {
        const bx = x + 40, cubierta = 314;
        ctx.fillStyle = "#b3a894";
        ctx.fillRect(bx, cubierta, 184, 9);                         // la cubierta
        ctx.fillStyle = "rgba(250,247,236,.45)";                    // el pretil
        ctx.fillRect(bx, cubierta, 184, 3);
        ctx.fillStyle = "#9c907c";
        for (let k = 0; k < 4; k++) {                               // las pilas entre arco y arco
          ctx.fillRect(bx + 2 + k * 60, cubierta + 9, 14, 23);
        }
        ctx.fillStyle = "#8d826f";
        ctx.fillRect(bx + 172, cubierta + 9, 12, 23);
      });

      // LA BOULANGERIE DE LA ESQUINA, con su toldo y su vitrina prendida
      repetir(ctx, cam, 286, 0.54, (x, i) => {
        const bx = x + 26, base = 382, alto = 34;
        ctx.fillStyle = "#a84a30";                                  // la fachada pintada
        ctx.fillRect(bx, base - alto, 120, alto);
        ctx.fillStyle = "#e8c15a";                                  // el letrero dorado
        ctx.fillRect(bx + 8, base - alto + 4, 104, 8);
        ctx.fillStyle = "rgba(250,242,216,.85)";                    // la vitrina iluminada
        ctx.fillRect(bx + 12, base - alto + 16, 44, 16);
        ctx.fillRect(bx + 64, base - alto + 16, 44, 16);
        ctx.fillStyle = "#38443e";                                  // el toldo
        ctx.fillRect(bx - 6, base - alto - 8, 132, 8);
        ctx.fillStyle = "rgba(0,0,0,.22)";
        ctx.fillRect(bx - 6, base - alto - 1, 132, 2);
      });

      // LOS PLÁTANOS DE SOMBRA, podados en cuadro como en los muelles
      repetir(ctx, cam, 142, 0.78, (x, i) => {
        const bx = x + 20, base = 382;
        ctx.fillStyle = "#6b5c46";
        ctx.fillRect(bx, base - 26, 5, 26);
        ctx.fillStyle = ["#55713d", "#628046", "#4a6636"][i % 3];
        ctx.fillRect(bx - 14, base - 44, 33, 19);
        ctx.fillRect(bx - 9, base - 50, 23, 8);
      });
      ctx.fillStyle = "#968c7a";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // la luz tamizada que entra entre los plátanos del muelle
      for (let i = 0; i < 18; i++) {
        const x = (i * 147 - t * 0.8) % 880 - 20;
        const y = 110 + ((i * 67) % 220) + Math.sin(t / 30 + i) * 7;
        ctx.fillStyle = `rgba(252,248,230,${(0.04 + 0.07 * Math.abs(Math.sin(t / 32 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 7, 3);
      }
    },
  },

  /* =========================================================
     COREA DEL SUR — Seúl: se trae del nivel de Corea del Sur de
     Economía 2, con bichos de pruebas no paramétricas.
     ========================================================= */
  seul: {
    nombre: "Corea del Sur",
    cielo: [[0, "#3f7fc4"], [0.4, "#93bada"], [0.7, "#dcdcd0"], [0.8, "#3a3c38"], [1, "#18191a"]],
    suelo: { cara: "#9a958a", borde: "#b6b1a4", tierra: "#3a352c", plataforma: "#7a4a30", plataformaBorde: "#e0b23a" },
    acento: "#c0392b",

    bichos: ["ginseng", "tambor", "bandeja", "poste", "grua", "engranaje"],
    nombresBichos: [
      "La Raíz que Solo Crece en Suelo Normal",
      "El Tambor que No Distingue las Tres Pruebas",
      "La Bandeja que No Reparte los Esperados",
      "El Poste que Se Olvida de Restar Uno",
      "La Grúa que Lee el Valor P al Revés",
      "El Engranaje que No Gira en Proporción",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "chaebol",
    nombreJefe: "El Gerente de la Encuesta Final",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol de otoño, limpio y chiquito
      ctx.fillStyle = "rgba(252,248,224,.20)";
      ctx.beginPath(); ctx.arc(172, 82, 54, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,252,238,.86)";
      ctx.beginPath(); ctx.arc(172, 82, 21, 0, Math.PI * 2); ctx.fill();

      // LOS PICOS DE GRANITO DE BUKHANSAN: la roca pelada y angulosa que se
      // ve desde cualquier punto de Seúl
      repetir(ctx, cam, 164, 0.05, (x, i) => {
        const bx = x, base = 306, alto = 96 + ((i * 59) % 68);
        ctx.fillStyle = "#8d96a0";
        ctx.beginPath();
        ctx.moveTo(bx - 14, base);
        ctx.lineTo(bx + 30, base - alto);
        ctx.lineTo(bx + 46, base - alto + 20);
        ctx.lineTo(bx + 62, base - alto + 6);
        ctx.lineTo(bx + 104, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(246,248,250,.26)";                   // la cara iluminada
        ctx.beginPath();
        ctx.moveTo(bx + 30, base - alto);
        ctx.lineTo(bx + 46, base - alto + 20);
        ctx.lineTo(bx + 18, base);
        ctx.lineTo(bx - 14, base);
        ctx.closePath(); ctx.fill();
      });

      // LA SILUETA DE SEÚL: torres de vidrio apretadas y, saliendo del montón,
      // la TORRE DE NAMSAN con su mirador redondo
      repetir(ctx, cam, 372, 0.12, (x, i) => {
        const bx = x, base = 306;
        for (let k = 0; k < 7; k++) {
          const px = bx + k * 26, alto = 54 + ((i * 31 + k * 43) % 86);
          ctx.fillStyle = elige(["#7f93a4", "#8ea2b2", "#6f8496"], i + k);
          ctx.fillRect(px, base - alto, 22, alto);
          ctx.fillStyle = "rgba(226,238,246,.20)";
          for (let py = base - alto + 6; py < base - 6; py += 9) ctx.fillRect(px + 3, py, 16, 4);
        }
        const tx = bx + 196, cima = base - 188;                    // la torre de Namsan
        ctx.fillStyle = "#6a7a86";
        ctx.fillRect(tx, cima + 40, 11, 188 - 40);
        ctx.fillStyle = "#5c6b76";
        ctx.fillRect(tx - 11, cima + 30, 33, 18);                  // el mirador
        ctx.fillRect(tx - 7, cima + 20, 25, 12);
        ctx.fillStyle = "rgba(230,242,248,.34)";
        ctx.fillRect(tx - 9, cima + 34, 29, 5);
        ctx.fillStyle = "#6a7a86";
        ctx.fillRect(tx + 3, cima, 5, 22);                         // la antena
        ctx.fillStyle = "#c0392b";
        ctx.fillRect(tx + 2, cima - 4, 7, 4);
      });

      // LOS TEJADOS HANOK DEL BARRIO VIEJO, con el alero curvado hacia arriba
      repetir(ctx, cam, 126, 0.22, (x, i) => {
        const bx = x, base = 306;
        const alto = 22 + ((i * 23) % 16);
        ctx.fillStyle = elige(["#d6cdb8", "#c8bfa8", "#e0d8c2"], i);
        ctx.fillRect(bx + 8, base - alto, 44, alto);               // el cuerpo de madera
        ctx.fillStyle = "#6b7078";                                 // la teja, con las dos puntas
        ctx.beginPath();
        ctx.moveTo(bx - 4, base - alto);
        ctx.quadraticCurveTo(bx + 30, base - alto - 15, bx + 64, base - alto);
        ctx.lineTo(bx + 64, base - alto + 6);
        ctx.quadraticCurveTo(bx + 30, base - alto - 7, bx - 4, base - alto + 6);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(60,62,66,.34)";
        ctx.fillRect(bx + 24, base - alto + 10, 12, 14);
      });

      // EL PLANO DEL SUELO DE SEÚL, del pie del barrio hasta la vereda y de
      // corrido: en lugar de un río va EL MAR DE TEJADOS, que es lo que se ve
      // mirando el casco antiguo desde arriba
      ctx.fillStyle = "#3f5a3e";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#5c6269";                                   // la marea de teja
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 32);
      for (let i = 0; i < 40; i++) {                               // cada lomo de tejado
        const fila = i % 2;
        const x = (i * 42 - cam * 0.14) % 1060 - 60;
        const y = 322 + fila * 14;
        ctx.fillStyle = fila ? "#6b7078" : "#767c84";
        ctx.beginPath();
        ctx.moveTo(x, y + 11);
        ctx.quadraticCurveTo(x + 15, y - 5, x + 30, y + 11);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(226,232,238,.16)";
        ctx.fillRect(x + 4, y + 4, 22, 2);
      }
      ctx.fillStyle = "#9a958a";                                   // el empedrado
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#aea89a";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 4);

      // LAS TINAJAS DE ONGGI en su terraza, que es donde fermenta todo
      repetir(ctx, cam, 142, 0.28, (x, i) => {
        const bx = x + 14, base = 350;
        for (let k = 0; k < 3; k++) {
          const px = bx + k * 17, r = 7 - (k % 2);
          ctx.fillStyle = "#5a4330";
          ctx.beginPath(); ctx.ellipse(px, base - r, r, r + 3, 0, Math.PI, 0); ctx.fill();
          ctx.fillRect(px - r, base - r, r * 2, r);
          ctx.fillStyle = "#3a2c20";
          ctx.fillRect(px - r - 1, base - r * 2 - 2, r * 2 + 2, 3);
        }
      });

      // (acá iba el muro del palacio: se sacó porque tapaba entero el mar de
      // tejados, que es la banda que reemplaza al río en este distrito. Es el
      // mismo error que los arcos de Fez: una capa a 0,32 se come la de 318-350.)

      // LA CASA HANOK de la calle: viga a la vista, paneles de papel y alero
      repetir(ctx, cam, 324, 0.54, (x, i) => {
        const bx = x + 38, base = 382, alto = 44;
        const techo = base - alto;
        ctx.fillStyle = elige(["#e8dfc8", "#ddd3ba", "#f0e8d2"], i);
        ctx.fillRect(bx, techo, 96, alto);
        ctx.fillStyle = "#6b4a30";                                 // el entramado de madera
        ctx.fillRect(bx, techo, 96, 5);
        ctx.fillRect(bx, base - 6, 96, 6);
        for (const px of [0, 46, 91]) ctx.fillRect(bx + px, techo, 5, alto);
        ctx.fillStyle = "#5c6269";                                 // el alero curvado
        ctx.beginPath();
        ctx.moveTo(bx - 14, techo);
        ctx.quadraticCurveTo(bx + 48, techo - 24, bx + 110, techo);
        ctx.lineTo(bx + 110, techo + 8);
        ctx.quadraticCurveTo(bx + 48, techo - 14, bx - 14, techo + 8);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(248,244,228,.90)";                   // los paneles de papel
        for (const px of [9, 55]) {
          ctx.fillRect(bx + px, techo + 12, 30, 22);
          ctx.fillStyle = "rgba(107,74,48,.42)";
          for (let k = 1; k < 3; k++) ctx.fillRect(bx + px + k * 10, techo + 12, 2, 22);
          ctx.fillRect(bx + px, techo + 22, 30, 2);
          ctx.fillStyle = "rgba(248,244,228,.90)";
        }
      });

      // LOS CRISANTEMOS en maceta, que es lo que sacan a la vereda en otoño
      repetir(ctx, cam, 104, 0.78, (x, i) => {
        const bx = x + 20, base = 382;
        ctx.fillStyle = "#7a5438";
        ctx.fillRect(bx, base - 9, 18, 9);
        ctx.fillStyle = "#5f4028";
        ctx.fillRect(bx - 1, base - 11, 20, 3);
        const flores = ["#e0b23a", "#c0392b", "#e8e0c8", "#c87a3a"];
        for (let k = 0; k < 3; k++) {
          ctx.fillStyle = "#4a7a3a";
          ctx.fillRect(bx + 3 + k * 6, base - 16, 2, 6);
          ctx.fillStyle = elige(flores, i + k);
          ctx.fillRect(bx + 2 + k * 6, base - 20, 5, 5);
        }
      });
      ctx.fillStyle = "#8f8a7e";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // los pétalos que bajan en remolino
      for (let i = 0; i < 20; i++) {
        const x = (i * 143 + t * 0.6 + Math.sin(t / 26 + i) * 26) % 1000 - 40;
        const y = (i * 79 + t * 1.1) % 460;
        ctx.fillStyle = ["rgba(246,210,220,.80)", "rgba(240,186,200,.74)", "rgba(250,226,232,.70)"][i % 3];
        ctx.fillRect(x, y, 3, 2);
      }
      // y las urracas, que en Corea están en todos lados
      for (let i = 0; i < 4; i++) {
        const x = (i * 281 + t * 1.5) % 1050 - 60;
        const y = 76 + ((i * 41) % 56) + Math.sin(t / 18 + i) * 6;
        const ala = Math.sin(t / 8 + i * 1.6) * 3;
        ctx.fillStyle = "rgba(32,32,36,.78)";
        ctx.fillRect(x, y, 6, 2);
        ctx.fillStyle = "rgba(240,240,244,.80)";
        ctx.fillRect(x - 4, y - ala, 4, 2);
        ctx.fillRect(x + 6, y - ala, 4, 2);
      }
    },
  },

  /* =========================================================
     ITALIA — se trae del nivel de Italia de Economía 2. Va por los
     sastres: probar si el traje de una distribución le queda a los datos.
     ========================================================= */
  italia: {
    nombre: "Italia",
    cielo: [[0, "#4a86c4"], [0.4, "#93b9d4"], [0.7, "#e6dcbc"], [0.8, "#3a332a"], [1, "#1a1610"]],
    suelo: { cara: "#b89a6a", borde: "#d4b784", tierra: "#5a4428", plataforma: "#8a6a42", plataformaBorde: "#c6b268" },
    acento: "#c0392b",

    bichos: ["pizza", "vespa", "torre", "gelato", "espresso", "coliseo"],
    nombresBichos: [
      "La Pizza que No Reconoce su Distribución",
      "La Vespa que No Divide entre Cinco",
      "La Torre que No Fusiona las Filas",
      "El Gelato sin Marca de Clase",
      "El Espresso que Cuenta Mal los Grados",
      "El Coliseo que No Lee el Valor P",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "nonno",
    nombreJefe: "El Nonno que Prueba el Traje",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol de mediodía, alto y sin pedir permiso
      ctx.fillStyle = "rgba(255,248,214,.30)";
      ctx.beginPath(); ctx.arc(612, 72, 62, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,252,232,.80)";
      ctx.beginPath(); ctx.arc(612, 72, 26, 0, Math.PI * 2); ctx.fill();

      // LAS NUBES FINITAS de verano, estiradas y sin cuerpo
      repetir(ctx, cam, 324, 0.03, (x, i) => {
        const bx = x, by = 44 + ((i * 53) % 62);
        ctx.fillStyle = "rgba(252,250,242,.42)";
        ctx.fillRect(bx, by, 112, 7);
        ctx.fillRect(bx + 26, by - 6, 64, 6);
      });

      // LOS APENINOS lejos, apenas una silueta azulada
      repetir(ctx, cam, 262, 0.04, (x, i) => {
        const bx = x, base = 300, alto = 104 + ((i * 43) % 58);
        ctx.fillStyle = "rgba(122,146,168,.44)";
        ctx.beginPath();
        ctx.moveTo(bx - 40, base);
        ctx.lineTo(bx + 56, base - alto);
        ctx.lineTo(bx + 150, base);
        ctx.closePath(); ctx.fill();
      });

      // LAS LOMAS CON SUS CIPRESES, que es la postal de la Toscana
      repetir(ctx, cam, 204, 0.06, (x, i) => {
        const bx = x, base = 306, alto = 62 + ((i * 37) % 38);
        ctx.fillStyle = elige(["#8aa05a", "#7b9450", "#97a862"], i);
        ctx.beginPath();
        ctx.moveTo(bx - 26, base);
        ctx.quadraticCurveTo(bx + 60, base - alto, bx + 146, base);
        ctx.closePath(); ctx.fill();
        for (let k = 0; k < 4; k++) {                      // la hilera de cipreses
          const cx = bx + 22 + k * 28, cy = base - alto * 0.52 + k * 7;
          ctx.fillStyle = "#3f5c33";
          ctx.beginPath();
          ctx.moveTo(cx, cy - 26);
          ctx.quadraticCurveTo(cx + 6, cy - 10, cx + 4, cy);
          ctx.lineTo(cx - 4, cy);
          ctx.quadraticCurveTo(cx - 6, cy - 10, cx, cy - 26);
          ctx.closePath(); ctx.fill();
        }
      });

      // EL DUOMO: la cúpula de ladrillo con su linterna, y los techos de teja
      // apretados alrededor. Cúpula, no torre: la torre es un bicho
      repetir(ctx, cam, 486, 0.12, (x, i) => {
        const bx = x + 60, base = 306;
        ctx.fillStyle = "#e0d6bc";                         // el tambor de la cúpula
        ctx.fillRect(bx, base - 76, 68, 76);
        ctx.fillStyle = "rgba(128,112,86,.34)";
        for (let px = bx + 8; px < bx + 62; px += 18) ctx.fillRect(px, base - 60, 10, 24);
        ctx.fillStyle = "#a8572f";                         // LA CÚPULA
        ctx.beginPath();
        ctx.moveTo(bx - 4, base - 76);
        ctx.quadraticCurveTo(bx + 34, base - 150, bx + 72, base - 76);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(242,234,214,.52)";         // los nervios de piedra
        ctx.lineWidth = 3;
        for (const d of [8, 34, 60]) {
          ctx.beginPath();
          ctx.moveTo(bx + d, base - 78);
          ctx.quadraticCurveTo(bx + (d + 34) / 2, base - 100, bx + 34, base - 112);
          ctx.stroke();
        }
        ctx.lineWidth = 1;
        ctx.fillStyle = "#e0d6bc";                         // la linterna, apoyada en la cima
        ctx.fillRect(bx + 28, base - 130, 13, 19);
        ctx.fillStyle = "#a8572f";
        ctx.beginPath();
        ctx.moveTo(bx + 25, base - 130);
        ctx.lineTo(bx + 34, base - 143);
        ctx.lineTo(bx + 44, base - 130);
        ctx.closePath(); ctx.fill();
      });

      // EL CASERÍO EN LA LOMA: ocre y terracota, persianas de madera y la ropa
      // colgada de ventana a ventana, que no falta nunca
      repetir(ctx, cam, 118, 0.22, (x, i) => {
        const bx = x, base = 306;
        const alto = 48 + ((i * 23) % 20);
        ctx.fillStyle = elige(["#d8a862", "#c98a4e", "#e0b878", "#bf7f4a"], i);
        ctx.fillRect(bx, base - alto, 50, alto);
        ctx.fillStyle = "#a8572f";                         // el alero de teja
        ctx.fillRect(bx - 3, base - alto - 6, 56, 7);
        ctx.fillStyle = "rgba(70,56,40,.42)";
        for (let px = bx - 3; px < bx + 53; px += 7) ctx.fillRect(px, base - alto - 6, 3, 7);
        ctx.fillStyle = "#6a8a5a";                         // las persianas, siempre verdes
        for (let py = base - alto + 10; py < base - 16; py += 19) {
          ctx.fillRect(bx + 7, py, 11, 13);
          ctx.fillRect(bx + 31, py, 11, 13);
        }
        if (i % 2 === 0) {                                 // LA ROPA TENDIDA
          const ry = base - alto + 16;
          ctx.strokeStyle = "rgba(60,52,40,.42)";
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(bx + 44, ry); ctx.lineTo(bx + 70, ry + 5); ctx.stroke();
          for (let k = 0; k < 4; k++) {
            ctx.fillStyle = elige(["#f2ece0", "#e8d2d2", "#d6e2ea", "#f0e4c2"], i + k);
            ctx.fillRect(bx + 47 + k * 6, ry + 1 + k, 5, 9);
          }
        }
      });

      // EL SUELO: del pie de las casas al adoquín, sin cortes. En el medio va
      // EL VIÑEDO con sus hileras, que es lo que se ve desde cualquier loma
      ctx.fillStyle = "#5c7342";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#8a9a56";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 32);
      for (let i = 0; i < 30; i++) {                       // las hileras de la viña
        const x = (i * 58 - cam * 0.16) % 1040 - 60;
        ctx.fillStyle = elige(["#6f8a46", "#7d9850", "#64803e"], i);
        ctx.fillRect(x, 320, 44, 12);
        ctx.fillRect(x + 8, 335, 44, 12);
        ctx.fillStyle = "rgba(58,48,32,.26)";
        for (let k = 0; k < 6; k++) {                      // los postes
          ctx.fillRect(x + k * 8, 318, 2, 14);
          ctx.fillRect(x + 8 + k * 8, 333, 2, 14);
        }
      }
      ctx.fillStyle = "#b0a894";                           // el adoquinado
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#c2baa6";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 46; i++) {
        const x = (i * 35 - cam * 0.5) % 980 - 40;
        ctx.fillStyle = "rgba(70,62,48,.16)";
        ctx.fillRect(x, 357 + ((i * 13) % 20), 11, 4);
      }

      // LA FÁBRICA DEL MILAGRO: la nave de techo en dientes de sierra y las
      // chimeneas humeando, que es de lo que vivieron aquellos años
      repetir(ctx, cam, 356, 0.28, (x, i) => {
        const bx = x + 24, base = 350;
        ctx.fillStyle = "#8e8578";
        ctx.fillRect(bx, base - 34, 128, 34);
        for (let k = 0; k < 6; k++) {                      // el techo en dientes de sierra
          const px = bx + k * 22;
          ctx.fillStyle = "#6e665a";
          ctx.beginPath();
          ctx.moveTo(px, base - 34);
          ctx.lineTo(px, base - 48);
          ctx.lineTo(px + 22, base - 34);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = "rgba(188,208,214,.46)";         // el vidrio del diente
          ctx.fillRect(px + 2, base - 46, 5, 11);
        }
        ctx.fillStyle = "#7a7064";                         // la chimenea
        ctx.fillRect(bx + 104, base - 96, 13, 62);
        ctx.fillStyle = "#5f564c";
        ctx.fillRect(bx + 101, base - 100, 19, 6);
        ctx.fillStyle = "rgba(206,206,198,.36)";
        for (let k = 0; k < 3; k++) ctx.fillRect(bx + 106 - k * 5, base - 110 - k * 8, 13, 6);
        ctx.fillStyle = "rgba(240,236,220,.42)";           // los ventanucos de la nave
        for (let px = bx + 6; px < bx + 100; px += 15) ctx.fillRect(px, base - 24, 9, 12);
      });

      // LA TRATTORIA: el toldo a rayas y las mesitas en la vereda
      repetir(ctx, cam, 298, 0.54, (x, i) => {
        const bx = x + 36, base = 382, alto = 50;
        const techo = base - alto;
        ctx.fillStyle = elige(["#e0c89a", "#d8b682", "#e6d2a8"], i);
        ctx.fillRect(bx, techo, 96, alto);
        ctx.fillStyle = "#a8572f";
        ctx.fillRect(bx - 2, techo - 5, 100, 6);
        for (let k = 0; k < 8; k++) {                      // EL TOLDO a rayas
          ctx.fillStyle = k % 2 ? "#c08a3c" : "#f4eede";
          ctx.beginPath();
          ctx.moveTo(bx + 2 + k * 12, techo + 10);
          ctx.lineTo(bx + 14 + k * 12, techo + 10);
          ctx.lineTo(bx + 11 + k * 12, techo + 23);
          ctx.lineTo(bx + 5 + k * 12, techo + 23);
          ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = "#6a8a5a";                         // la puerta y la ventana
        ctx.fillRect(bx + 10, base - 24, 18, 24);
        ctx.fillStyle = "rgba(244,238,224,.72)";
        ctx.fillRect(bx + 54, base - 26, 30, 18);
        ctx.fillStyle = "#6b5a44";                         // las mesitas de la vereda
        for (const px of [34, 74]) {
          ctx.fillRect(bx + px, base - 11, 14, 2);
          ctx.fillRect(bx + px + 6, base - 9, 2, 9);
          ctx.fillRect(bx + px + 2, base - 1, 10, 2);
        }
      });

      // LOS GERANIOS en maceta y el caño de la plaza
      repetir(ctx, cam, 106, 0.78, (x, i) => {
        const bx = x + 20, base = 382;
        ctx.fillStyle = "#a8572f";
        ctx.fillRect(bx, base - 9, 15, 9);
        ctx.fillStyle = "#8c4524";
        ctx.fillRect(bx - 1, base - 11, 17, 3);
        ctx.fillStyle = "#4a7a3a";                         // las hojas
        ctx.fillRect(bx + 2, base - 16, 11, 5);
        ctx.fillStyle = "#c0392b";                         // las flores rojas
        for (let k = 0; k < 3; k++) {
          ctx.beginPath(); ctx.arc(bx + 3 + k * 5, base - 18, 2.6, 0, Math.PI * 2); ctx.fill();
        }
        if (i % 3 === 0) {                                 // el caño de agua de la plaza
          ctx.fillStyle = "#7a7268";
          ctx.fillRect(bx + 44, base - 30, 9, 30);
          ctx.fillRect(bx + 38, base - 2, 21, 2);
          ctx.fillStyle = "rgba(160,200,216,.56)";
          ctx.fillRect(bx + 40, base - 24, 3, 12);
        }
      });
      ctx.fillStyle = "#9a9284";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // el calor que tiembla sobre el adoquín
      for (let i = 0; i < 16; i++) {
        const x = (i * 61 + Math.sin(t / 26 + i) * 7) % 1000 - 40;
        ctx.fillStyle = "rgba(255,248,220,.10)";
        ctx.fillRect(x, 344 + ((i * 7) % 30), 26, 2);
      }
      // y las golondrinas, que en verano no paran quietas
      for (let i = 0; i < 5; i++) {
        const x = (i * 213 + t * 2.1) % 1060 - 60;
        const y = 76 + ((i * 47) % 58) + Math.sin(t / 13 + i) * 11;
        const ala = Math.sin(t / 5 + i * 1.7) * 4;
        ctx.fillStyle = "rgba(42,38,34,.70)";
        ctx.fillRect(x, y, 3, 2);
        ctx.fillRect(x - 5, y - ala, 5, 2);
        ctx.fillRect(x + 3, y - ala, 5, 2);
      }
    },
  },

  /* =========================================================
     ESPAÑA — se trae del nivel de España de Economía 2. Va por la
     Vuelta: en Kruskal-Wallis importa el puesto en que llegas.
     ========================================================= */
  giralda: {
    nombre: "España",
    cielo: [[0, "#3f86c8"], [0.4, "#8fbadd"], [0.7, "#e2d8bc"], [0.8, "#4a4034"], [1, "#221c16"]],
    suelo: { cara: "#9a9086", borde: "#b6ac9e", tierra: "#4a3e30", plataforma: "#8a5a3a", plataformaBorde: "#e0c05c" },
    acento: "#c0392b",

    bichos: ["horno", "giraldillo", "caseta", "andamio", "naranja", "peineta"],
    nombresBichos: [
      "El Horno que No Pide Asimetría",
      "El Giraldillo que No Mira la Forma",
      "La Caseta que Lee la P al Revés",
      "El Andamio que Se Queda con la Menos Precisa",
      "La Naranja que Compara lo que No Es",
      "La Peineta que Mira el Tiempo y No el Puesto",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "aparejador",
    nombreJefe: "El Director de la Vuelta",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol de Andalucía: alto, grande y blanco de tan fuerte
      ctx.fillStyle = "rgba(252,244,206,.22)";
      ctx.beginPath(); ctx.arc(196, 70, 62, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,252,236,.90)";
      ctx.beginPath(); ctx.arc(196, 70, 24, 0, Math.PI * 2); ctx.fill();

      // LA CAMPIÑA DE OLIVOS, hasta donde da la vista: lomas suaves de tierra
      // ocre con los olivos plantados en hilera, que es el paisaje del paro
      // por temporada del que habla el nivel
      repetir(ctx, cam, 206, 0.05, (x, i) => {
        const bx = x, base = 306, alto = 54 + ((i * 53) % 40);
        ctx.fillStyle = "#a98f5e";
        ctx.beginPath();
        ctx.moveTo(bx - 24, base);
        ctx.quadraticCurveTo(bx + 60, base - alto, bx + 144, base);
        ctx.closePath(); ctx.fill();
        for (let k = 0; k < 11; k++) {                             // las hileras de olivos
          const px = bx - 8 + k * 14;
          const h = alto * (1 - Math.pow((k - 5) / 6.4, 2));
          ctx.fillStyle = elige(["#5f7a4a", "#536b42", "#6b8753"], i + k);
          ctx.beginPath(); ctx.arc(px, base - h * 0.62, 6, 0, Math.PI * 2); ctx.fill();
        }
      });

      // LA GIRALDA, con el cuerpo de ladrillo, el campanario encima y el
      // Giraldillo de remate; al lado el bulto de la catedral con sus pináculos
      repetir(ctx, cam, 596, 0.12, (x, i) => {
        const bx = x + 60, base = 306, cima = base - 186;
        ctx.fillStyle = "#c08a5c";                                  // el fuste de ladrillo
        ctx.fillRect(bx, cima + 56, 44, 186 - 56);
        ctx.fillStyle = "rgba(60,40,28,.22)";                       // los paños de sebka
        for (let py = cima + 70; py < base - 14; py += 14) {
          ctx.fillRect(bx + 6, py, 13, 9);
          ctx.fillRect(bx + 25, py, 13, 9);
        }
        ctx.fillStyle = "#cfa070";                                  // el campanario
        ctx.fillRect(bx + 4, cima + 26, 36, 32);
        ctx.fillStyle = "rgba(56,38,26,.44)";
        ctx.fillRect(bx + 11, cima + 34, 9, 16);
        ctx.fillRect(bx + 24, cima + 34, 9, 16);
        ctx.fillStyle = "#c08a5c";                                  // el cuerpo de remate
        ctx.fillRect(bx + 10, cima + 10, 24, 18);
        ctx.fillStyle = "#9a7a3a";                                  // el remate, liso: el
        ctx.fillRect(bx + 19, cima - 4, 6, 15);                     // Giraldillo es un BICHO
        ctx.fillRect(bx + 17, cima - 7, 10, 4);                     // y no se repite acá

        ctx.fillStyle = "#c9b48c";                                  // la catedral al lado
        ctx.fillRect(bx + 50, base - 88, 128, 88);
        ctx.fillStyle = "#b5a179";
        ctx.fillRect(bx + 50, base - 88, 128, 6);
        for (let px = bx + 58; px < bx + 176; px += 22) {           // los pináculos
          ctx.fillStyle = "#c9b48c";
          ctx.beginPath();
          ctx.moveTo(px, base - 88);
          ctx.lineTo(px + 6, base - 112);
          ctx.lineTo(px + 12, base - 88);
          ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = "rgba(66,56,38,.34)";                       // los ventanales
        for (let px = bx + 60; px < bx + 172; px += 22) ctx.fillRect(px, base - 62, 11, 30);
      });

      // EL PUEBLO BLANCO: cubos encalados con teja, apretados y sin orden
      repetir(ctx, cam, 142, 0.22, (x, i) => {
        const bx = x, base = 306;
        for (let k = 0; k < 3; k++) {
          const px = bx + k * 42, alto = 30 + ((i * 17 + k * 29) % 24), ancho = 34;
          ctx.fillStyle = elige(["#f2eee2", "#e8e2d2", "#faf6ec"], i + k);
          ctx.fillRect(px, base - alto, ancho, alto);
          ctx.fillStyle = "#b5543a";                                // la teja
          ctx.fillRect(px - 3, base - alto - 6, ancho + 6, 7);
          ctx.fillStyle = "rgba(70,62,50,.30)";
          ctx.fillRect(px + 11, base - alto + 9, 10, 12);
        }
      });

      // EL PLANO DEL SUELO SEVILLANO, del pie del pueblo hasta el adoquín y
      // de corrido: acá no hay río, hay ALBERO, la arena amarilla de la feria
      ctx.fillStyle = "#4e6b42";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#d9a94e";                                    // el albero
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#e7bc63";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 6);
      for (let i = 0; i < 34; i++) {                                // las huellas en la arena
        const x = (i * 59 - cam * 0.12) % 1020 - 50;
        ctx.fillStyle = "rgba(142,100,44,.20)";
        ctx.fillRect(x, 328 + ((i * 17) % 16), 14, 3);
      }
      ctx.fillStyle = "#9a9086";                                    // el adoquinado
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#aea498";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 48; i++) {
        const x = (i * 35 - cam * 0.5) % 980 - 40;
        ctx.fillStyle = "rgba(64,58,50,.16)";
        ctx.fillRect(x, 358 + ((i * 9) % 18), 12, 4);
      }

      // LAS TINAJAS de barro al borde del albero, con su mata de geranios
      repetir(ctx, cam, 128, 0.28, (x, i) => {
        const bx = x + 16, base = 350;
        ctx.fillStyle = "#a5553a";
        ctx.beginPath(); ctx.ellipse(bx, base - 9, 11, 13, 0, Math.PI, 0); ctx.fill();
        ctx.fillRect(bx - 11, base - 9, 22, 9);
        ctx.fillStyle = "#8d4530";
        ctx.fillRect(bx - 12, base - 24, 24, 5);
        ctx.fillStyle = "#4a7a3a";                                  // la mata
        ctx.beginPath(); ctx.arc(bx, base - 31, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#c0392b";
        for (const d of [-6, 0, 6]) ctx.fillRect(bx + d, base - 37 + ((d * d) % 5), 4, 4);
      });

      // LA REJA de hierro con sus arcos, que es lo que separa el paseo
      repetir(ctx, cam, 232, 0.32, (x, i) => {
        const bx = x + 20, base = 352;
        ctx.fillStyle = "#3a332c";
        ctx.fillRect(bx, base - 34, 108, 4);
        ctx.fillRect(bx, base - 6, 108, 4);
        for (let px = bx + 4; px < bx + 106; px += 9) ctx.fillRect(px, base - 34, 3, 32);
        for (const px of [0, 104]) ctx.fillRect(bx + px, base - 42, 6, 40);
        ctx.fillStyle = "#c9a23c";                                  // los remates dorados
        for (const px of [0, 104]) ctx.fillRect(bx + px - 1, base - 46, 8, 5);
      });

      // LA CASA SEVILLANA: cal, zócalo de azulejo, balcón de hierro y geranios
      repetir(ctx, cam, 298, 0.54, (x, i) => {
        const bx = x + 34, base = 382, alto = 52;
        const techo = base - alto;
        ctx.fillStyle = elige(["#f4f0e4", "#efe8d6", "#faf6ea"], i);
        ctx.fillRect(bx, techo, 94, alto);
        ctx.fillStyle = elige(["#d9a94e", "#c9843c", "#d2b05a"], i);   // la franja ocre
        ctx.fillRect(bx, techo, 94, 7);
        ctx.fillStyle = "#b5543a";                                  // el alero de teja
        ctx.fillRect(bx - 7, techo - 8, 108, 9);
        ctx.fillStyle = "#3f6f8a";                                  // el zócalo de azulejo
        ctx.fillRect(bx, base - 14, 94, 14);
        ctx.fillStyle = "rgba(240,244,246,.44)";
        for (let px = bx + 3; px < bx + 92; px += 10) ctx.fillRect(px, base - 11, 5, 8);
        ctx.fillStyle = "rgba(246,242,230,.88)";                    // las ventanas
        for (const px of [10, 66]) ctx.fillRect(bx + px, techo + 14, 18, 20);
        ctx.fillStyle = "#3a332c";                                  // el balcón de hierro
        ctx.fillRect(bx + 6, techo + 32, 26, 3);
        for (let px = bx + 8; px < bx + 32; px += 5) ctx.fillRect(px, techo + 22, 2, 12);
        ctx.fillStyle = "#c0392b";                                  // los geranios del balcón
        for (const d of [10, 18, 26]) ctx.fillRect(bx + d, techo + 26, 4, 4);
        ctx.fillStyle = "#8a5a3a";
        ctx.fillRect(bx + 42, base - 32, 15, 18);                   // la puerta
      });

      // LOS BANCOS DE AZULEJO del paseo, bajitos y con su maceta al lado
      repetir(ctx, cam, 116, 0.78, (x, i) => {
        const bx = x + 22, base = 382;
        ctx.fillStyle = "#3f6f8a";
        ctx.fillRect(bx, base - 13, 30, 6);
        ctx.fillStyle = "rgba(240,244,246,.40)";
        for (let px = bx + 2; px < bx + 29; px += 6) ctx.fillRect(px, base - 12, 3, 4);
        ctx.fillStyle = "#2f5568";
        ctx.fillRect(bx + 2, base - 7, 5, 7);
        ctx.fillRect(bx + 23, base - 7, 5, 7);
        ctx.fillStyle = "#a5553a";
        ctx.fillRect(bx + 34, base - 9, 9, 9);
        ctx.fillStyle = "#4a7a3a";
        ctx.beginPath(); ctx.arc(bx + 38, base - 13, 6, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = "#8e857a";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // los vencejos, que en verano cruzan el cielo de Sevilla a toda velocidad
      for (let i = 0; i < 8; i++) {
        const x = (i * 197 + t * 3.4) % 1060 - 60;
        const y = 58 + ((i * 43) % 96) + Math.sin(t / 11 + i) * 12;
        ctx.fillStyle = "rgba(42,38,32,.72)";
        ctx.fillRect(x, y, 7, 2);
        ctx.fillRect(x - 3, y - 2, 4, 2);
        ctx.fillRect(x + 6, y - 2, 4, 2);
      }
      // y el temblor del calor sobre el albero
      for (let i = 0; i < 14; i++) {
        const x = (i * 157 + t * 0.5) % 1000 - 40;
        const y = 196 + ((i * 61) % 120);
        ctx.fillStyle = `rgba(252,246,216,${(0.04 + 0.05 * Math.abs(Math.sin(t / 26 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 58, 3);
      }
    },
  },
};

/** Pinta el cielo del tema (degradado vertical). */
export function pintarCielo(ctx, tema) {
  const g = ctx.createLinearGradient(0, 0, 0, CFG.ALTO_VISTA);
  (TEMAS[tema] || TEMAS.puerto).cielo.forEach(([p, c]) => g.addColorStop(p, c));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, CFG.ANCHO_VISTA, CFG.ALTO_VISTA);
}

/** Dibuja un bloque de suelo o plataforma con los colores del tema. */
export function pintarTile(ctx, tema, tipo, px, py) {
  const p = (TEMAS[tema] || TEMAS.puerto).suelo;
  if (tipo === "suelo") {
    ctx.fillStyle = p.cara; ctx.fillRect(px, py, T, T);
    ctx.fillStyle = p.borde; ctx.fillRect(px, py, T, 6);
    ctx.fillStyle = "rgba(0,0,0,.16)";
    ctx.fillRect(px + 4, py + 12, 8, 5); ctx.fillRect(px + 20, py + 21, 7, 5);
  } else if (tipo === "tierra") {
    ctx.fillStyle = p.tierra; ctx.fillRect(px, py, T, T);
    ctx.fillStyle = "rgba(0,0,0,.14)";
    ctx.fillRect(px + 6, py + 7, 6, 5); ctx.fillRect(px + 19, py + 18, 6, 5);
  } else { // plataforma
    ctx.fillStyle = p.plataforma; ctx.fillRect(px, py, T, T);
    ctx.fillStyle = p.plataformaBorde; ctx.fillRect(px, py, T, 5);
    ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.fillRect(px, py + T - 4, T, 4);
  }
}

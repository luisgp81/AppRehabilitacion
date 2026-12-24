'use strict';
// Plantel: datos, aspecto, nombres de golpes y frases. Todo es original.
const CHARS = [
  {
    id: 'luis', name: 'LUIS', title: 'EL DIRECTOR', color: '#e8423a',
    bio: 'Directivo comercial. Cierra operaciones y combos con la misma sonrisa. Banca, IA y buena música.',
    style: 'Equilibrado',
    stats: { hp: 1000, walkF: 2.9, walkB: 2.3, jumpV: 11.6, jumpX: 3.4, power: 1.0, projSpeed: 6.2, rushSpeed: 6.6 },
    look: {
      height: 1.78, scale: 1.58, bulk: 0, head: 'luis',
      skin: '#e2a883', skinShade: '#b47a59', hair: '#808080', hairHi: '#b4b4b4', beard: '#c4c4c4', brow: '#555',
      top: '#22305f', topShade: '#151e40', shirt: '#f3f3f3', tie: '#d62b2b', band: '#d62b2b',
      sleeve: '#22305f', forearm: '#22305f', cuff: '#f3f3f3',
      pants: '#22305f', pantsShade: '#151e40', shoe: '#cf2a2a', sole: '#f2f2f2', torso: 'suit',
    },
    alt: { top: '#4a4a52', topShade: '#2e2e34', sleeve: '#4a4a52', forearm: '#4a4a52', pants: '#4a4a52', pantsShade: '#2e2e34', tie: '#2ba84a', band: '#2ba84a', shoe: '#2ba84a' },
    moves: {
      proj: { name: 'TRANSFERENCIA INMEDIATA', fx: 'euro', text: '¡BIZUM!' },
      dp: { name: 'SUBIDA DEL EURÍBOR', fx: 'chart', text: '+0,25%' },
      rush: { name: 'REMIX SÓNICO', fx: 'notes', style: 'spin', text: '¡DROP!' },
      super: { name: 'PROMPT DEFINITIVO', kind: 'beam', fx: 'ai', text: 'IA.EXE' },
      super2: { name: 'OPA HOSTIL', fx: 'euro', text: '¡ADQUIRIDO!' },
      ultra: { name: 'RESCATE BANCARIO TOTAL', fx: 'ai', theme: 'bank' },
      remate: { name: 'CIERRE DE OPERACIÓN', fx: 'chart', text: '¡FIRMADO!' },
    },
    quotes: {
      intro: ['Tengo una oferta que no podrás rechazar.', 'Vengo a revisar tus condiciones.', 'He pedido a la IA un plan. Spoiler: pierdes.'],
      win: ['Tu saldo de vida: 0,00 €. ¿Te ofrezco un preconcedido?', 'Esa defensa no pasa el comité de riesgos.', 'Lo consulté con la IA: has perdido. Con un 99,9% de confianza.', 'Objetivo trimestral: cumplido. Y era tu cara.'],
    },
  },
  {
    id: 'jc', name: 'JUAN CARLOS', title: 'EL SUBMARINO', color: '#f4c20d',
    bio: 'Guardián de la viñeta, cinéfilo de sesión doble y sufridor del Cádiz desde la cuna. Calvo por decisión del destino.',
    style: 'Potencia',
    stats: { hp: 1100, walkF: 2.4, walkB: 2.0, jumpV: 11.0, jumpX: 3.0, power: 1.15, projSpeed: 5.2, rushSpeed: 7.2 },
    look: {
      height: 1.75, scale: 1.55, bulk: 3, head: 'jc',
      skin: '#e6ab86', skinShade: '#b9805e', hair: '#bdbdbd', hairHi: '#e8e8e8', beard: '#e4e4e4', brow: '#8a8a8a',
      top: '#1c1c1c', topShade: '#0c0c0c', shirt: '#9e1c1c', tie: null, band: null, scarf: ['#f4c20d', '#1f4fb8'],
      sleeve: 'skin', forearm: 'skin', cuff: '#1c1c1c', studs: true,
      pants: '#3a64a8', pantsShade: '#26457a', shoe: '#151515', sole: '#555', boots: true, torso: 'vest',
    },
    alt: { top: '#5a3a1a', topShade: '#3a250f', shirt: '#1f4fb8', pants: '#2c2c2c', pantsShade: '#1a1a1a', cuff: '#5a3a1a' },
    moves: {
      proj: { name: '¡POW! VIÑETAZO', fx: 'comic', text: '¡POW!' },
      dp: { name: 'CLAQUETA FINAL', fx: 'clap', text: '¡CORTEN!' },
      rush: { name: 'SUBMARINO AMARILLO', fx: 'sub', style: 'charge', text: '¡GLUB!' },
      super: { name: '¡PERMANENCIA!', kind: 'wave', fx: 'wave', text: '¡OLÉ!' },
      super2: { name: 'PLANO SECUENCIA', fx: 'clap', text: '¡ACCIÓN!' },
      ultra: { name: 'FINAL EN EL CARRANZA', fx: 'wave', theme: 'stadium' },
      remate: { name: 'PUÑETAZO DE VIÑETA', fx: 'comic', text: '¡KRAK!' },
    },
    quotes: {
      intro: ['Esto es más fácil que ver al Cádiz en el descuento.', 'Mi calva refleja tu derrota.', 'He leído este final. Y no te gusta.'],
      win: ['Te he dejado en blanco y negro, como los cómics de antes.', 'Calvo, sí. Derrotado, nunca.', '¡Permanencia asegurada! Tú, a Segunda.', 'Créditos finales. Y no hay escena post-créditos para ti.'],
    },
  },
  {
    id: 'sebas', name: 'SEBAS', title: 'EL VIDEOCLUB', color: '#2f7bf0',
    bio: 'Videoclub humano. Recita el reparto de cualquier peli de 1987 y afina guitarras con la mirada.',
    style: 'Velocidad',
    stats: { hp: 950, walkF: 3.3, walkB: 2.7, jumpV: 12.2, jumpX: 3.8, power: 0.93, projSpeed: 7.0, rushSpeed: 7.8 },
    look: {
      height: 1.77, scale: 1.57, bulk: -1, head: 'sebas',
      skin: '#dca07c', skinShade: '#ad7553', hair: '#2b2b2b', hairHi: '#777', beard: '#5a5a5a', brow: '#222', glasses: true,
      top: '#2f6fd8', topShade: '#1d4ea3', shirt: '#151515', tie: null, band: null, bolt: true,
      sleeve: '#2f6fd8', forearm: '#2f6fd8', cuff: '#151515',
      pants: '#2f6fd8', pantsShade: '#1d4ea3', shoe: '#2b5fd1', sole: '#f2f2f2', torso: 'jacket',
    },
    alt: { top: '#7b2fd8', topShade: '#5a1fa3', sleeve: '#7b2fd8', forearm: '#7b2fd8', pants: '#222', pantsShade: '#111', shoe: '#7b2fd8' },
    moves: {
      proj: { name: 'REBOBINADO VHS', fx: 'vhs', text: '¡REW!' },
      dp: { name: 'CUERNOS HEAVY', fx: 'horns', text: '¡\\m/!' },
      rush: { name: 'PATINETE VOLADOR', fx: 'board', style: 'fly', text: '¡88 MPH!' },
      super: { name: 'SOLO DE GUITARRA INFINITO', kind: 'bolt', fx: 'metal', text: '¡RIFF!' },
      super2: { name: 'AVANCE RÁPIDO x16', fx: 'vhs', text: '¡FF>>!' },
      ultra: { name: 'VIDEOCLUB APOCALIPSIS', fx: 'metal', theme: 'metal' },
      remate: { name: 'PATADA DE CULTO', fx: 'horns', text: '¡\\m/!' },
    },
    quotes: {
      intro: ['Rebobina, que esto va para largo.', 'Tengo más metal que tu cubertería.', 'Esta pelea ya la vi en VHS. Ganaba yo.'],
      win: ['Rebobina y vuelve a intentarlo... si te queda cinta.', 'Esto no lo arregla ni el montaje del director.', 'Devuélvela antes del lunes o te cobro recargo.', 'Más metal que una cuchara en el microondas.'],
    },
  },
  {
    id: 'dario', name: 'DARÍO', title: 'EL GRAN MAESTRO', color: '#d81e2c',
    bio: 'El sobrino. Ajedrecista, sevillista y de matrícula de honor. Piensa tres jugadas por delante y se lee tres libros por semana.',
    style: 'Técnico',
    stats: { hp: 980, walkF: 3.1, walkB: 2.6, jumpV: 12.0, jumpX: 3.6, power: 0.97, projSpeed: 6.6, rushSpeed: 7.4 },
    look: {
      height: 1.72, scale: 1.53, bulk: -1, head: 'dario',
      skin: '#ecc2a2', skinShade: '#c39272', hair: '#3a2a1f', hairHi: '#5f4634', beard: null, brow: '#3a2a1f',
      top: '#a9c2d6', topShade: '#86a1b8', shirt: '#f5f5f5', tie: null, band: null,
      sleeve: '#a9c2d6', forearm: '#a9c2d6', cuff: '#93aec4',
      pants: '#b8ab8e', pantsShade: '#968b72', shoe: '#f2f2f2', sole: '#cfcfcf', torso: 'sweater',
    },
    alt: { top: '#f4f4f4', topShade: '#d4d4d4', sleeve: '#f4f4f4', forearm: '#f4f4f4', cuff: '#d81e2c', pants: '#1b1b1b', pantsShade: '#0d0d0d', shoe: '#d81e2c' },
    moves: {
      proj: { name: 'GAMBITO DE DAMA', fx: 'chess', text: '¡JAQUE!' },
      dp: { name: 'MATRÍCULA DE HONOR', fx: 'grade', text: '¡UN 10!' },
      rush: { name: 'SALTO DEL CABALLO', fx: 'knight', style: 'knight', text: '¡EN L!' },
      super: { name: '¡NERVIÓN EN PIE!', kind: 'wave', fx: 'sevilla', text: '¡ARSA!' },
      super2: { name: 'BIBLIOTECA VOLADORA', fx: 'book', text: '¡A LEER!' },
      ultra: { name: 'JAQUE MATE DEL PASTOR', fx: 'chess', theme: 'chess' },
      remate: { name: 'APROBADO GENERAL', fx: 'grade', text: '¡SOBRESALIENTE!' },
    },
    quotes: {
      intro: ['Ya he calculado esta partida. Pierdes en doce jugadas.', 'Tío, esto me lo he estudiado. Tú no.', 'Deberes hechos. Ahora vas tú.'],
      win: ['Jaque mate. Y sin despeinar el flequillo.', 'Te pongo un 3. Y porque has venido.', 'Un peón tiene más jugadas que tú.', '¡Y el Sevilla, campeón! Bueno, y yo también.'],
    },
  },
];

const KO_WORDS = ['¡ZAS!', '¡PAM!', '¡PUM!', '¡CRAC!', '¡ZOK!', '¡BAM!'];
const HEAVY_WORDS = ['¡CATACROC!', '¡KABOOM!', '¡CHOF!', '¡BRUTAL!'];

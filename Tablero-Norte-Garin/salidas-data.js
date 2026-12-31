/* =========================
   SALIDAS - CALENDARIO ÚNICO (COMPARTIDO)
   ========================= */
(function () {
  const wd = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
  const TERRITORY_PREFIX =
    "https://sites.google.com/view/territoriosgarin/territorio-";
  const territoryUrl = (n) => `${TERRITORY_PREFIX}${encodeURIComponent(n)}`;

  const parseTerr = (v) => {
    if (!v) return [];
    const s = String(v).trim();
    if (s === "–" || s === "—" || s === "") return [];
    return s
      .split(",")
      .map((x) => x.trim())
      .filter(Boolean);
  };

  const label = (y, m, d) => ({ w: wd[new Date(y, m - 1, d).getDay()], d });

  const startOfDay = (d) =>
    new Date(d.getFullYear(), d.getMonth(), d.getDate());

  function parseISOToLocalDate(iso) {
    const [y, m, d] = String(iso).split("-").map(Number);
    return new Date(y, (m || 1) - 1, d || 1);
  }

  // =========================
  //   JUNIO 2026
  // =========================
  const JUN_2026 = {
    y: 2026,
    m: 6,
    d: {
      1: [{ h: "10:00", l: "Casa Carmen Casas", c: "León Segovia", t: "16" }],

      2: [{ h: "17:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "40" }],

      3: [{ h: "10:00", l: "Familia Flores", c: "Francisco Araoz", t: "9" }],

      4: [{ h: "10:00", l: "Fructuoso Díaz y 1° de Mayo", c: "—", t: "35" }],

      5: [{ h: "10:00", l: "Casa Doris Talarico", c: "León Segovia", t: "19" }],

      6: [
        { h: "10:00", l: "Salida congregacional · Plaza Barrio Salas", c: "Horacio Salgado", t: "52" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      7: [{ type: "reunion", l: "Reunión de congregación" }],

      8: [{ h: "10:00", l: "Casa Carmen Casas", c: "León Segovia", t: "11" }],

      9: [{ h: "17:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "39" }],

      10: [{ h: "10:00", l: "Familia Flores", c: "Francisco Araoz", t: "27" }],

      11: [{ h: "10:00", l: "Fructuoso Díaz y Magallanes", c: "—", t: "31" }],

      12: [{ h: "10:00", l: "Casa Doris Talarico", c: "León Segovia", t: "24" }],

      13: [
        { h: "10:00", l: "Grupo 1 – Golf Club Argentino y Golf Club Santa Lucía", c: "Daniel Albis", t: "47" },
        { h: "10:00", l: "Grupo 2 – Jockey Club y Golf Club Argentino", c: "Manuel Feril", t: "50" },
        { h: "10:00", l: "Grupo 3 – Golf Club Argentino y Salta Polo Club", c: "Pablo Zúñiga", t: "48" },
        { h: "10:00", l: "Grupo 4 – Puente 5", c: "Lucas Segovia", t: "51" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      14: [{ type: "reunion", l: "Reunión de congregación" }],

      15: [{ h: "10:00", l: "Casa Carmen Casas", c: "León Segovia", t: "6" }],

      16: [{ h: "17:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "43" }],

      17: [{ h: "10:00", l: "Familia Flores", c: "Francisco Araoz", t: "33" }],

      18: [{ h: "10:00", l: "Ressio y Cigliutti", c: "—", t: "3" }],

      19: [{ h: "10:00", l: "Casa Doris Talarico", c: "León Segovia", t: "18" }],

      20: [
        { type: "feriado", l: "FERIADO" },
        { h: "10:00", l: "Salida congregacional · Casa Cintia Cancino", c: "León Segovia", t: "30, 32" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      21: [{ type: "reunion", l: "Reunión de congregación" }],

      22: [{ h: "10:00", l: "Casa Carmen Casas", c: "León Segovia", t: "10" }],

      23: [{ h: "17:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "44" }],

      24: [{ h: "10:00", l: "Familia Flores", c: "Francisco Araoz", t: "15" }],

      25: [{ h: "10:00", l: "Colón y Beliera", c: "—", t: "29" }],

      26: [{ h: "10:00", l: "Casa Doris Talarico", c: "León Segovia", t: "23" }],

      27: [
        { h: "10:00", l: "Grupo 1 – Familia Segovia", c: "León Segovia", t: "25" },
        { h: "10:00", l: "Grupo 2 – Casa Manuel Feril", c: "Horacio Salgado", t: "21" },
        { h: "10:00", l: "Grupo 3 – Paso y Centenario", c: "Elvio Casco", t: "12" },
        { h: "10:00", l: "Grupo 4 – Paso y San Martín", c: "Caetano Ferrari", t: "7" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      28: [{ type: "reunion", l: "Reunión de congregación" }],

      29: [{ h: "10:00", l: "Casa Carmen Casas", c: "León Segovia", t: "16" }],

      30: [{ h: "17:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "40" }],
    },
  };

  // =========================
  //   JULIO 2026
  // =========================
  const JUL_2026 = {
    y: 2026,
    m: 7,
    d: {
      1: [{ h: "10:00", l: "Familia Flores", c: "Francisco Araoz", t: "9" }],

      2: [{ h: "10:00", l: "Calle 3 y Patricias Argentinas", c: "Juan Carlos Sánchez", t: "34" }],

      3: [{ h: "10:00", l: "Casa Doris Talarico", c: "León Segovia", t: "19" }],

      4: [
        { h: "10:00", l: "Salida congregacional · Jockey Golf Club y Golf Club Argentino", c: "Lucas Segovia", t: "50, 51" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      5: [{ type: "reunion", l: "Reunión de congregación" }],

      6: [{ h: "10:00", l: "Casa Carmen Casas", c: "León Segovia", t: "16" }],

      7: [{ h: "17:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "41" }],

      8: [{ h: "10:00", l: "Familia Flores", c: "Francisco Araoz", t: "27" }],

      9: [
        { type: "feriado", l: "FERIADO" },
        { h: "10:00", l: "Fructuoso Díaz y Beliera", c: "Juan Carlos Sánchez", t: "26" },
      ],

      10: [{ h: "10:00", l: "Casa Doris Talarico", c: "León Segovia", t: "24" }],

      11: [
        { h: "10:00", l: "Grupo 1 – Golf Club Concordia y Ravignani", c: "León Segovia", t: "53" },
        { h: "10:00", l: "Grupo 2 – Puente 5", c: "Manuel Feril", t: "54" },
        { h: "10:00", l: "Grupo 3 – Golf Club Argentino y Salta Polo Club", c: "Elvio Casco", t: "49" },
        { h: "10:00", l: "Grupo 4 – Golf Club Argentino y Golf Club Santa Lucía", c: "Lucas Segovia", t: "47" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      12: [{ type: "reunion", l: "Reunión de congregación" }],

      13: [{ h: "10:00", l: "Casa Carmen Casas", c: "León Segovia", t: "11" }],

      14: [{ h: "17:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "45" }],

      15: [{ h: "10:00", l: "Familia Flores", c: "Francisco Araoz", t: "33" }],

      16: [{ h: "10:00", l: "Fructuoso Díaz y Patricias Argentinas", c: "Juan Carlos Sánchez", t: "36" }],

      17: [{ h: "10:00", l: "Casa Doris Talarico", c: "León Segovia", t: "18" }],

      18: [
        { h: "10:00", l: "Salida congregacional · Puente 5", c: "Elvio Casco", t: "55" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      19: [{ type: "reunion", l: "Reunión de congregación" }],

      20: [{ h: "10:00", l: "Casa Carmen Casas", c: "León Segovia", t: "6" }],

      21: [{ h: "17:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "46" }],

      22: [{ h: "10:00", l: "Familia Flores", c: "Francisco Araoz", t: "15" }],

      23: [{ h: "10:00", l: "Fructuoso Díaz y 1° de Mayo", c: "Juan Carlos Sánchez", t: "35" }],

      24: [{ h: "10:00", l: "Casa Familia Sánchez", c: "León Segovia", t: "23" }],

      25: [
        { h: "10:00", l: "Grupo 1 – Almirante Brown y Francia", c: "Daniel Albis", t: "20" },
        { h: "10:00", l: "Grupo 2 – Hermana Fanny Villantoy", c: "Horacio Salgado", t: "17" },
        { h: "10:00", l: "Grupo 3 – Colón y Olivera César", c: "Pablo Zúñiga", t: "29" },
        { h: "10:00", l: "Grupo 4 – Colón y San Martín", c: "Caetano Ferrari", t: "7" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      26: [{ type: "reunion", l: "Reunión de congregación" }],

      27: [{ h: "10:00", l: "Casa Carmen Casas", c: "León Segovia", t: "10" }],

      28: [{ h: "17:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "39" }],

      29: [{ h: "10:00", l: "Familia Flores", c: "Francisco Araoz", t: "9" }],

      30: [{ h: "10:00", l: "Colón y Magallanes", c: "Juan Carlos Sánchez", t: "30" }],

      31: [{ h: "10:00", l: "Casa Doris Talarico", c: "León Segovia", t: "19" }],
    },
  };

  // =========================
  //   AGOSTO 2026
  // =========================
  const AGO_2026 = {
    y: 2026,
    m: 8,
    d: {
      1: [
        { h: "10:00", l: "Salida congregacional · Puente 5", c: "", t: "55" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      2: [{ type: "reunion", l: "Reunión de congregación" }],

      3: [{ h: "10:00", l: "Casa Carmen Casas", c: "León Segovia", t: "16" }],

      4: [{ h: "17:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "40" }],

      5: [
        { h: "10:00", l: "Familia Flores", c: "Francisco Araoz", t: "9" },
        { h: "19:00", l: "📞 Por Zoom", c: "Juan Carlos Sánchez" },
      ],

      6: [{ h: "10:00", l: "Calle 3 y Patricias Argentinas", c: "Juan Carlos Sánchez", t: "34" }],

      7: [{ h: "10:00", l: "Casa Doris Talarico", c: "León Segovia", t: "23" }],

      8: [
        { h: "10:00", l: "Grupo 1 – Golf Club San Antonio de Areco y Necochea", c: "León Segovia", t: "42" },
        { h: "10:00", l: "Grupo 2 – Golf Argentino y Golf Club Santa Lucía", c: "Manuel Feril", t: "48" },
        { h: "10:00", l: "Grupo 3 – Concordia y Ravignani", c: "Pablo Zuñiga", t: "56" },
        { h: "10:00", l: "Grupo 4 – Puente 5", c: "Adolfo Gutiérrez", t: "57" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      9: [{ type: "reunion", l: "Reunión de congregación" }],

      10: [{ h: "10:00", l: "Colón y San Martín", c: "León Segovia", t: "8" }],

      11: [{ type: "reunion", l: "Reunión de congregación" }],

      12: [
        { h: "10:00", l: "Familia Flores", c: "Mauricio Tierno", t: "27, 15" },
        { h: "16:30", l: "Familia Miño", c: "Mauricio Tierno", t: "12, 17" },
      ],

      13: [{ h: "10:00", l: "Familia Segovia", c: "", t: "25, 24" }],

      14: [
        { h: "10:00", l: "Casa Doris Talarico", c: "Mauricio Tierno", t: "19, 22" },
        { h: "16:30", l: "Cintia Cancino", c: "", t: "31, 32" },
      ],

      15: [
        { h: "10:00", l: "Salida congregacional · Salón del Reino", c: "Mauricio Tierno", t: "3, 4, 6, 10, 11" },
        { h: "16:30", l: "Casa Manuel Feril", c: "Mauricio Tierno", t: "21, 28" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      16: [{ type: "reunion", l: "Reunión de congregación" }],

      17: [
        { h: "10:00", l: "Casa Carmen Casas", c: "León Segovia", t: "11" },
        { h: "16:30", l: "Familia Miño", c: "", t: "12" },
      ],

      18: [{ h: "17:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "45" }],

      19: [
        { h: "10:00", l: "Familia Flores", c: "Francisco Araoz", t: "33" },
        { h: "19:00", l: "📞 Por Zoom", c: "Juan Carlos Sánchez" },
      ],

      20: [{ h: "10:00", l: "Calle 3 y Patricias Argentinas", c: "Juan Carlos Sánchez", t: "36" }],

      21: [{ type: "asamblea", l: "Asamblea Regional" }],

      22: [{ type: "asamblea", l: "Asamblea Regional" }],

      23: [{ type: "asamblea", l: "Asamblea Regional" }],

      24: [{ h: "10:00", l: "Colón y Beliera", c: "León Segovia", t: "29" }],

      25: [{ h: "17:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "46" }],

      26: [{ h: "10:00", l: "Familia Flores", c: "Francisco Araoz", t: "15" }],

      27: [{ h: "10:00", l: "Pellegrini y Maipú", c: "Juan Carlos Sánchez", t: "35" }],

      28: [{ h: "10:00", l: "Casa Doris Talarico", c: "León Segovia", t: "18" }],

      29: [
        { h: "10:00", l: "Salida congregacional · Plaza Barrio Salas", c: "Daniel Albis", t: "52" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      30: [{ type: "reunion", l: "Reunión de congregación" }],

      31: [{ h: "10:00", l: "Casa Carmen Casas", c: "León Segovia", t: "16" }],
    },
  };

  // =========================
  //   SEPTIEMBRE 2026
  // =========================
  const SEP_2026 = {
    y: 2026,
    m: 9,
    d: {
      1: [{ h: "17:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "40" }],

      2: [
        { h: "10:00", l: "Familia Flores", c: "Francisco Araoz", t: "9" },
        { h: "19:00", l: "📞 Por Zoom", c: "Juan Carlos Sánchez" },
      ],

      3: [{ h: "10:00", l: "Colón y Storni", c: "Juan Carlos Sánchez", t: "8" }],

      4: [{ h: "10:00", l: "Casa Doris Talarico", c: "León Segovia", t: "23" }],

      5: [
        { h: "10:00", l: "Salida congregacional · Casa Manuel Feril", c: "Lucas Segovia", t: "28" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      6: [{ type: "reunion", l: "Reunión de congregación" }],

      7: [{ h: "10:00", l: "Casa Carmen Casas", c: "León Segovia", t: "16" }],

      8: [{ h: "17:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "41" }],

      9: [{ h: "10:00", l: "Familia Flores", c: "Francisco Araoz", t: "27" }],

      10: [{ h: "10:00", l: "Uruguay y Centenario", c: "Juan Carlos Sánchez", t: "21" }],

      11: [{ h: "10:00", l: "Casa Doris Talarico", c: "León Segovia", t: "19" }],

      12: [
        { h: "10:00", l: "Grupo 1 – G.C. Argentino y G.C. Santa Lucía", c: "Diego Sarraute", t: "47" },
        { h: "10:00", l: "Grupo 2 – G.C. Argentino y G.C. Villa María", c: "Manuel Feril", t: "49" },
        { h: "10:00", l: "Grupo 3 – G.C. Argentino y G.C. Miramar", c: "Pablo Zúñiga", t: "50" },
        { h: "10:00", l: "Grupo 4 – G.C. Argentino y Jockey Club", c: "Lucas Segovia", t: "51" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      13: [{ type: "reunion", l: "Reunión de congregación" }],

      14: [{ h: "10:00", l: "Casa Carmen Casas", c: "León Segovia", t: "11" }],

      15: [{ h: "17:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "45" }],

      16: [
        { h: "10:00", l: "Familia Flores", c: "Francisco Araoz", t: "33" },
        { h: "19:00", l: "📞 Por Zoom", c: "Juan Carlos Sánchez" },
      ],

      17: [{ h: "10:00", l: "Pellegrini y Sarmiento", c: "Juan Carlos Sánchez", t: "31" }],

      18: [{ h: "10:00", l: "Casa Doris Talarico", c: "León Segovia", t: "24" }],

      19: [
        { h: "10:00", l: "Salida congregacional · Puente 5", c: "Horacio Salgado", t: "54" },
        { h: "16:30", l: "Puente 5", c: "Horacio Salgado", t: "55" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      20: [{ type: "reunion", l: "Reunión de congregación" }],

      21: [{ h: "10:00", l: "Casa Carmen Casas", c: "León Segovia", t: "6" }],

      22: [{ h: "17:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "46" }],

      23: [{ h: "10:00", l: "Familia Flores", c: "Francisco Araoz", t: "15" }],

      24: [{ h: "10:00", l: "Beliera y F. Díaz", c: "Juan Carlos Sánchez", t: "32" }],

      25: [{ h: "10:00", l: "Casa Familia Sánchez", c: "León Segovia", t: "18" }],

      26: [
        { h: "10:00", l: "Grupo 1 – Familia Segovia", c: "León Segovia", t: "17" },
        { h: "10:00", l: "Grupo 2 – Familia Salgado", c: "Horacio Salgado", t: "3" },
        { h: "10:00", l: "Grupo 3 – Familia Miño", c: "Elvio Casco", t: "12" },
        { h: "10:00", l: "Grupo 4 – Uruguay y Almirante Brown", c: "Adolfo Gutiérrez", t: "22" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      27: [{ type: "reunion", l: "Reunión de congregación" }],

      28: [{ h: "10:00", l: "Casa Carmen Casas", c: "León Segovia", t: "10" }],

      29: [{ h: "17:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "43" }],

      30: [
        { h: "10:00", l: "Familia Flores", c: "Francisco Araoz", t: "9" },
        { h: "19:00", l: "📞 Por Zoom", c: "Juan Carlos Sánchez" },
      ],
    },
  };

  // =========================
  //   OCTUBRE 2026
  // =========================
  const OCT_2026 = {
    y: 2026,
    m: 10,
    d: {
      1: [{ h: "10:00", l: "Beliera y Francia", c: "Juan Carlos Sánchez", t: "29" }],

      2: [{ h: "10:00", l: "Casa Doris Talarico", c: "León Segovia", t: "23" }],

      3: [
        { h: "10:00", l: "Salida congregacional · Beliera y F. Diaz", c: "León Segovia", t: "26" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      4: [{ type: "reunion", l: "Reunión de congregación" }],

      5: [{ h: "10:00", l: "Casa Carmen Casas", c: "León Segovia", t: "16" }],

      6: [{ h: "17:30", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "40" }],

      7: [
        { h: "10:00", l: "Familia Flores", c: "Francisco Araoz", t: "9" },
        { h: "16:30", l: "Colón y San Martín", c: "Adolfo Gutiérrez", t: "8" },
      ],

      8: [{ h: "10:00", l: "F. Diaz y Magallanes", c: "Juan Carlos Sánchez", t: "31" }],

      9: [{ h: "10:00", l: "Casa Doris Talarico", c: "León Segovia", t: "19" }],

      10: [
        { h: "10:00", l: "Grupo 1 – G. C. Concordia y Ravignani", c: "Daniel Albis", t: "53" },
        { h: "10:00", l: "Grupo 2 – Puente 5", c: "Horacio Salgado", t: "56" },
        { h: "10:00", l: "Grupo 3 – Jockey Club y Golf Club Argentino", c: "Pablo Zuñiga", t: "57" },
        { h: "10:00", l: "Grupo 4 – G. C. Santa Lucía y Golf Club Argentino", c: "Lucas Segovia", t: "47" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      11: [{ type: "reunion", l: "Reunión de congregación" }],

      12: [{ h: "10:00", l: "Casa Carmen Casas", c: "León Segovia", t: "11" }],

      13: [{ h: "17:30", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "41" }],

      14: [
        { h: "10:00", l: "Familia Flores", c: "Francisco Araoz", t: "27" },
        { h: "16:30", l: "F. Diaz y Storni", c: "Adolfo Gutiérrez", t: "4" },
        { h: "19:00", l: "📞 Por Zoom", c: "Juan Carlos Sánchez" },
      ],

      15: [{ h: "10:00", l: "Cigliutti y Fournier", c: "Juan Carlos Sánchez", t: "3" }],

      16: [
        { h: "10:00", l: "Casa Doris Talarico", c: "León Segovia", t: "24" },
        { h: "17:30", l: "Familia Segovia", c: "Lucas Segovia", t: "17" },
      ],

      17: [
        { h: "10:00", l: "Salida congregacional · Plaza Barrio Salas", c: "Elvio Casco", t: "52" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      18: [{ type: "reunion", l: "Reunión de congregación" }],

      19: [{ h: "10:00", l: "Casa Carmen Casas", c: "León Segovia", t: "6" }],

      20: [{ h: "17:30", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "45" }],

      21: [
        { h: "10:00", l: "Familia Flores", c: "Francisco Araoz", t: "33" },
        { h: "16:30", l: "San Martín y Paso", c: "Adolfo Gutiérrez", t: "7" },
      ],

      22: [{ h: "10:00", l: "F. Diaz y 1 de Mayo", c: "Juan Carlos Sánchez", t: "35" }],

      23: [{ h: "10:00", l: "Casa Doris Talarico", c: "León Segovia", t: "18" }],

      24: [
        { h: "10:00", l: "Grupo 1 – Familia Sarraute", c: "León Segovia", t: "28" },
        { h: "10:00", l: "Grupo 2 – Casa Manuel Feril", c: "Lucas Dos Santos", t: "21" },
        { h: "10:00", l: "Grupo 3 – Familia Sánchez", c: "Elvio Casco", t: "12" },
        { h: "10:00", l: "Grupo 4 – Casa Norma Barrera · Visita del superintendente de servicio", c: "Horacio Salgado", t: "37" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      25: [{ type: "reunion", l: "Reunión de congregación" }],

      26: [{ h: "10:00", l: "Casa Carmen Casas", c: "León Segovia", t: "10" }],

      27: [{ h: "17:30", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "46" }],

      28: [
        { h: "10:00", l: "Familia Flores", c: "Francisco Araoz", t: "15" },
        { h: "16:30", l: "Centenario y Francia", c: "Adolfo Gutiérrez", t: "20" },
        { h: "19:00", l: "📞 Por Zoom", c: "Juan Carlos Sánchez" },
      ],

      29: [{ h: "10:00", l: "Francia y Magallanes", c: "Juan Carlos Sánchez", t: "30" }],

      30: [
        { h: "10:00", l: "Casa Doris Talarico", c: "León Segovia", t: "23" },
        { h: "17:30", l: "Familia Segovia", c: "Lucas Segovia", t: "25" },
      ],

      31: [
        { h: "10:00", l: "Salida congregacional · F. Diaz y Patricias Argentinas", c: "Horacio Salgado", t: "34, 36" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],
    },
  };

  // =========================
  //   NOVIEMBRE 2026
  // =========================
  const NOV_2026 = {
    y: 2026,
    m: 11,
    d: {
      1: [{ type: "reunion", l: "Reunión de congregación" }],

      2: [{ h: "10:00", l: "Casa Carmen Casas", c: "León Segovia", t: "16" }],

      3: [{ h: "18:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "40" }],

      4: [
        { h: "10:00", l: "Familia Flores", c: "Francisco Araoz", t: "9" },
        { h: "16:30", l: "Cigliutti y Storni", c: "Adolfo Gutiérrez", t: "4" },
      ],

      5: [{ h: "10:00", l: "Francia y Alte. Brown", c: "Juan Carlos Sánchez", t: "22" }],

      6: [{ h: "10:00", l: "Casa Doris Talarico", c: "León Segovia", t: "23" }],

      7: [
        { h: "10:00", l: "Salida congregacional · Colón y Magallanes", c: "Daniel Albis", t: "30" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      8: [{ type: "reunion", l: "Reunión de congregación" }],

      9: [{ h: "10:00", l: "Casa Carmen Casas", c: "León Segovia", t: "11" }],

      10: [{ h: "18:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "41" }],

      11: [
        { h: "10:00", l: "Familia Flores", c: "Francisco Araoz", t: "27" },
        { h: "16:30", l: "Colón y San Martín", c: "Adolfo Gutiérrez", t: "8" },
        { h: "19:00", l: "📞 Por Zoom", c: "Juan Carlos Sánchez" },
      ],

      12: [{ h: "10:00", l: "Pellegrini y Sarmiento", c: "Juan Carlos Sánchez", t: "31" }],

      13: [
        { h: "10:00", l: "Casa Doris Talarico", c: "León Segovia", t: "19" },
        { h: "18:00", l: "Familia Segovia", c: "Lucas Segovia", t: "12" },
      ],

      14: [
        { h: "10:00", l: "Grupo 1 – Salta Polo Club y Golf Club Argentino", c: "Daniel Albis", t: "49" },
        { h: "10:00", l: "Grupo 2 – Golf Club Villa Maria y Golf Club Argentino", c: "Manuel Feril", t: "50" },
        { h: "10:00", l: "Grupo 3 – Jockey Club y Golf Club Argentino", c: "Pablo Zúñiga", t: "51" },
        { h: "10:00", l: "Grupo 4 – Ambrosetti y Concordia", c: "Caetano Ferrari", t: "54" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      15: [{ type: "reunion", l: "Reunión de congregación" }],

      16: [{ h: "10:00", l: "Casa Carmen Casas", c: "León Segovia", t: "6" }],

      17: [{ h: "18:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "45" }],

      18: [
        { h: "9:00", l: "Familia Flores", c: "Francisco Araoz", t: "33" },
        { h: "18:00", l: "Andes y Fournier", c: "Adolfo Gutiérrez", t: "3" },
      ],

      19: [{ h: "9:00", l: "Beliera y F. Diaz", c: "Juan Carlos Sánchez", t: "32" }],

      20: [{ h: "9:00", l: "Casa Doris Talarico", c: "León Segovia", t: "24" }],

      21: [
        { h: "9:30", l: "Salida congregacional · Beliera y Fructuoso Díaz", c: "Lucas Segovia", t: "26" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      22: [{ type: "reunion", l: "Reunión de congregación" }],

      23: [{ h: "9:00", l: "Casa Carmen Casas", c: "León Segovia", t: "10" }],

      24: [{ h: "18:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "46" }],

      25: [
        { h: "9:00", l: "Familia Flores", c: "Francisco Araoz", t: "15" },
        { h: "18:00", l: "Colón y San Martín", c: "Adolfo Gutiérrez", t: "7" },
        { h: "19:00", l: "📞 Por Zoom", c: "Juan Carlos Sánchez" },
      ],

      26: [{ h: "9:00", l: "Francia y Alte. Brown", c: "Juan Carlos Sánchez", t: "20" }],

      27: [
        { h: "9:00", l: "Casa Doris Talarico", c: "León Segovia", t: "18" },
        { h: "18:00", l: "Familia Segovia", c: "Lucas Segovia", t: "23" },
      ],

      28: [
        { h: "9:30", l: "Grupo 1 – Familia Sarraute", c: "León Segovia", t: "21" },
        { h: "9:30", l: "Grupo 2 – Hermana Fanny Villantoy", c: "Lucas Dos Santos", t: "25" },
        { h: "9:30", l: "Grupo 3 – Familia Miño · Visita del superintendente de servicio", c: "Horacio Salgado", t: "17" },
        { h: "9:30", l: "Grupo 4 – Hermana Norma Barrera", c: "Adolfo Gutiérrez", t: "37" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      29: [{ type: "reunion", l: "Reunión de congregación" }],

      30: [{ h: "9:00", l: "Casa Carmen Casas", c: "León Segovia", t: "16" }],
    },
  };

  // =========================
  //   DICIEMBRE 2026
  // =========================
  const DIC_2026 = {
    y: 2026,
    m: 12,
    d: {
      1: [{ h: "18:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "40" }],

      2: [{ h: "9:00", l: "Familia Flores", c: "Francisco Araoz", t: "9" }],

      3: [{ h: "9:00", l: "Colón y Olivera César", c: "Juan Carlos Sánchez", t: "29" }],

      4: [{ h: "9:00", l: "Casa Doris Talarico", c: "León Segovia", t: "23" }],

      5: [
        { h: "9:30", l: "Salida congregacional · Salón del Reino", c: "León Segovia", t: "3, 6" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      6: [{ type: "reunion", l: "Reunión de congregación" }],

      7: [{ h: "9:00", l: "Casa Carmen Casas", c: "León Segovia", t: "11" }],

      8: [{ type: "feriado", l: "Feriado · Sin salida" }],

      9: [
        { h: "9:00", l: "Familia Flores", c: "Francisco Araoz", t: "27" },
        { h: "19:00", l: "📞 Por Zoom", c: "Juan Carlos Sánchez" },
      ],

      10: [{ h: "9:00", l: "Maipú y Pellegrini", c: "Juan Carlos Sánchez", t: "35" }],

      11: [{ h: "9:00", l: "Casa Doris Talarico", c: "León Segovia", t: "19" }],

      12: [
        { h: "9:30", l: "Grupo 1 – Familia Segovia", c: "Diego Sarraute", t: "24" },
        { h: "9:30", l: "Grupo 2 – Casa Manuel Feril", c: "Lucas Dos Santos", t: "21" },
        { h: "9:30", l: "Grupo 3 – Familia Sánchez", c: "Horacio Salgado", t: "8" },
        { h: "9:30", l: "Grupo 4 – Hermana Norma Barrera", c: "Lucas Segovia", t: "37" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      13: [{ type: "reunion", l: "Reunión de congregación" }],

      14: [{ h: "9:00", l: "Casa Carmen Casas", c: "León Segovia", t: "10" }],

      15: [{ h: "18:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "43" }],

      16: [{ h: "9:00", l: "Familia Flores", c: "Francisco Araoz", t: "33" }],

      17: [{ h: "9:00", l: "F. Diaz y Magallanes", c: "Juan Carlos Sánchez", t: "31" }],

      18: [{ type: "feriado", l: "Sin salida" }],

      19: [
        { h: "9:30", l: "Salida congregacional · F. Diaz y Patricias Argentinas", c: "Horacio Salgado", t: "34, 36" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      20: [{ type: "reunion", l: "Reunión de congregación" }],

      21: [{ h: "9:00", l: "Casa Carmen Casas", c: "León Segovia", t: "16" }],

      22: [{ h: "18:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "39" }],

      23: [
        { h: "9:00", l: "Familia Flores", c: "Francisco Araoz", t: "15" },
        { h: "19:00", l: "📞 Por Zoom", c: "Juan Carlos Sánchez" },
      ],

      24: [{ h: "9:00", l: "Francia y Magallanes", c: "Juan Carlos Sánchez", t: "30" }],

      25: [{ type: "feriado", l: "Navidad · Sin salida" }],

      26: [
        { h: "9:30", l: "Grupo 1 – 12 de Octubre y G. C. Necochea", c: "Daniel Albis", t: "42" },
        { h: "9:30", l: "Grupo 2 – G.C. Concordia y Ravignani", c: "Lucas Dos Santos", t: "53" },
        { h: "9:30", l: "Grupo 3 – G. C. Concordia y Ambrosetti", c: "Sebastián Brasccetta", t: "55" },
        { h: "9:30", l: "Grupo 4 – Puente 5", c: "Lucas Segovia", t: "56" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      27: [{ type: "reunion", l: "Reunión de congregación" }],

      28: [{ h: "9:00", l: "Casa Carmen Casas", c: "León Segovia", t: "6" }],

      29: [{ h: "18:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "45" }],

      30: [{ h: "9:00", l: "Familia Flores", c: "Francisco Araoz", t: "9" }],

      31: [{ h: "9:00", l: "Uruguay y Alte. Brown", c: "Juan Carlos Sánchez", t: "22" }],
    },
  };

  // =========================
  //   ENERO 2027
  // =========================
  const ENE_2027 = {
    y: 2027,
    m: 1,
    d: {
      1: [{ type: "feriado", l: "Año Nuevo · Sin salida" }],

      2: [
        { h: "9:30", l: "Salida congregacional · Plaza Barrio Salas", c: "León Segovia", t: "52" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      3: [{ type: "reunion", l: "Reunión de congregación" }],

      4: [{ h: "10:00", l: "Casa Carmen Casas", c: "León Segovia", t: "16" }],

      5: [{ h: "18:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "46" }],

      6: [
        { h: "9:00", l: "Familia Flores", c: "Francisco Araoz", t: "9" },
        { h: "19:00", l: "📞 Por Zoom", c: "Juan Carlos Sánchez" },
      ],

      7: [{ h: "9:00", l: "Colón y Magallanes", c: "Juan Carlos Sánchez", t: "29" }],

      8: [{ h: "9:00", l: "Casa Doris Talarico", c: "León Segovia", t: "23" }],

      9: [
        { h: "9:30", l: "Grupo 1 – Almirante Brown y Francia", c: "Jeremías Arrichetta", t: "22" },
        { h: "9:30", l: "Grupo 2 – Casa Carmen Casas", c: "Lucas Dos Santos", t: "17" },
        { h: "9:30", l: "Grupo 3 – Familia Sánchez", c: "Juan Carlos Sánchez", t: "8" },
        { h: "9:30", l: "Grupo 4 – Hermana Norma Barrera", c: "Adolfo Gutiérrez", t: "37" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      10: [{ type: "reunion", l: "Reunión de congregación" }],

      11: [{ h: "10:00", l: "Paso y San Martín", c: "León Segovia", t: "7" }],

      12: [{ h: "18:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "41" }],

      13: [{ h: "9:00", l: "Familia Flores", c: "Francisco Araoz", t: "27" }],

      14: [{ h: "9:00", l: "F. Diaz y 1 de Mayo", c: "Juan Carlos Sánchez", t: "35" }],

      15: [{ h: "9:00", l: "Casa Doris Talarico", c: "León Segovia", t: "19" }],

      16: [
        { h: "9:30", l: "Salida congregacional · Beliera y F. Diaz", c: "Lucas Segovia", t: "26" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      17: [{ type: "reunion", l: "Reunión de congregación" }],

      18: [{ h: "10:00", l: "Patricias Argentinas y Calle 3", c: "León Segovia", t: "34" }],

      19: [{ h: "18:00", l: "Plaza de Vicenzo", c: "Horacio Salgado", t: "44" }],

      20: [
        { h: "9:00", l: "Familia Flores", c: "Francisco Araoz", t: "33" },
        { h: "19:00", l: "📞 Por Zoom", c: "Juan Carlos Sánchez" },
      ],

      21: [{ h: "9:00", l: "Francia y Centenario", c: "Juan Carlos Sánchez", t: "20" }],

      22: [{ h: "9:00", l: "Casa Doris Talarico", c: "León Segovia", t: "24" }],

      23: [
        { h: "9:30", l: "Grupo 1 – Golf Club Argentino y Jockey Club", c: "León Segovia", t: "51" },
        { h: "9:30", l: "Grupo 2 – Campo Municipal de Golf y Golf Club Universitario", c: "Manuel Feril", t: "50" },
        { h: "9:30", l: "Grupo 3 – G. C. Concordia y Ravignani", c: "Pablo Zúñiga", t: "53" },
        { h: "9:30", l: "Grupo 4 – G. C. Concordia y Ambrosetti", c: "Lucas Segovia", t: "54" },
        { h: "18:00", l: "Pred. Pública · Estación Garín", c: "Adolfo Gutiérrez" },
      ],

      24: [{ type: "reunion", l: "Reunión de congregación" }],

      25: [{ h: "10:00", l: "F. Diaz y Magallanes", c: "León Segovia", t: "31" }],

      26: [{ type: "reunion", l: "Reunión de congregación · Visita del superintendente de circuito" }],

      27: [
        { h: "9:00", l: "Familia Flores", c: "Mauricio Tierno", t: "15" },
        { h: "18:00", l: "Familia Segovia", c: "Mauricio Tierno", t: "25" },
      ],

      28: [
        { h: "9:00", l: "Familia Miño", c: "Mauricio Tierno", t: "12" },
        { h: "18:00", l: "Casa Cintia Cancino", c: "Mauricio Tierno", t: "32" },
      ],

      29: [{ h: "9:00", l: "Casa Doris Talarico", c: "Mauricio Tierno", t: "18" }],

      30: [
        { h: "9:30", l: "Salida congregacional · Salón del Reino", c: "Mauricio Tierno", t: "3, 6, 10, 11" },
        { h: "18:00", l: "Familia Sarraute", c: "Mauricio Tierno", t: "21" },
      ],

      31: [{ type: "reunion", l: "Reunión de congregación" }],
    },
  };

  const CALENDARIO = [JUN_2026, JUL_2026, AGO_2026, SEP_2026, OCT_2026, NOV_2026, DIC_2026, ENE_2027];

  function getEntriesForDate(date) {
    const d = startOfDay(date);
    const y = d.getFullYear();
    const m = d.getMonth() + 1;
    const day = d.getDate();
    const monthObj = CALENDARIO.find((x) => x.y === y && x.m === m);
    if (!monthObj) return [];
    return monthObj.d?.[day] || [];
  }

  function getTodayText() {
    const entries = getEntriesForDate(new Date());
    if (!entries.length) return null;
    return entries
      .map((e) => (e.type ? e.l : `${e.h || ""} ${e.l || ""}`))
      .join(" | ");
  }

  function getDayText(isoDate) {
    const d = parseISOToLocalDate(isoDate);
    const entries = getEntriesForDate(d);
    if (!entries.length) return null;
    return entries
      .map((e) => (e.type ? e.l : `${e.h || ""} ${e.l || ""}`))
      .join(" | ");
  }

  window.SALIDAS_CAL = {
    wd,
    label,
    parseTerr,
    territoryUrl,
    CALENDARIO,
    JUN_2026,
    JUL_2026,
    AGO_2026,
    SEP_2026,
    OCT_2026,
    NOV_2026,
    DIC_2026,
    ENE_2027,
    getEntriesForDate,
    getTodayText,
    getDayText,
  };
})();

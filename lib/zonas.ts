/**
 * Concentrado de los cuatro subsistemas.
 * La zona se resuelve por CCT completo: el mismo numero de escuela
 * existe en mas de un subsistema y no corresponde a la misma zona.
 */
const ESCUELA_A_ZONA: Record<string, number> = {
  "26DST0001P": 5,
  "26DST0002O": 3,
  "26DST0003N": 7,
  "26DST0004M": 8,
  "26DST0005L": 1,
  "26DST0006K": 10,
  "26DST0007J": 1,
  "26DST0008I": 2,
  "26DST0009H": 13,
  "26DST0010X": 9,
  "26DST0011W": 7,
  "26DST0012V": 8,
  "26DST0014T": 16,
  "26DST0015S": 2,
  "26DST0016R": 2,
  "26DST0017Q": 6,
  "26DST0018P": 16,
  "26DST0019O": 4,
  "26DST0020D": 18,
  "26DST0021C": 16,
  "26DST0022B": 3,
  "26DST0023A": 17,
  "26DST0024Z": 3,
  "26DST0025Z": 1,
  "26DST0026Y": 17,
  "26DST0027X": 12,
  "26DST0028W": 17,
  "26DST0029V": 13,
  "26DST0030K": 4,
  "26DST0031J": 11,
  "26DST0032I": 4,
  "26DST0033H": 6,
  "26DST0034G": 7,
  "26DST0035F": 18,
  "26DST0036E": 18,
  "26DST0037D": 18,
  "26DST0038C": 1,
  "26DST0039B": 6,
  "26DST0040R": 6,
  "26DST0041Q": 15,
  "26DST0042P": 8,
  "26DST0044N": 13,
  "26DST0045M": 1,
  "26DST0046L": 11,
  "26DST0047K": 9,
  "26DST0048J": 11,
  "26DST0049I": 13,
  "26DST0050Y": 9,
  "26DST0051X": 12,
  "26DST0052W": 9,
  "26DST0053V": 17,
  "26DST0054U": 12,
  "26DST0055T": 1,
  "26DST0056S": 11,
  "26DST0057R": 5,
  "26DST0058Q": 18,
  "26DST0059P": 4,
  "26DST0060E": 10,
  "26DST0061D": 12,
  "26DST0062C": 14,
  "26DST0063B": 9,
  "26DST0064A": 3,
  "26DST0065Z": 3,
  "26DST0066Z": 5,
  "26DST0067Y": 12,
  "26DST0068X": 13,
  "26DST0069W": 8,
  "26DST0070L": 2,
  "26DST0071K": 4,
  "26DST0072J": 10,
  "26DST0073I": 14,
  "26DST0074H": 15,
  "26DST0075G": 8,
  "26DST0076F": 14,
  "26DST0077E": 14,
  "26DST0078D": 15,
  "26DST0079C": 9,
  "26DST0080S": 7,
  "26DST0081R": 15,
  "26EES0001W": 5008,
  "26EES0003U": 5018,
  "26EES0004T": 5006,
  "26EES0005S": 5005,
  "26EES0006R": 5002,
  "26EES0007Q": 5013,
  "26EES0008P": 5004,
  "26EES0009O": 5020,
  "26EES0010D": 5002,
  "26EES0011C": 5020,
  "26EES0013A": 5013,
  "26EES0015Z": 5010,
  "26EES0016Y": 5013,
  "26EES0018W": 5021,
  "26EES0019V": 5016,
  "26EES0020K": 5011,
  "26EES0021J": 5008,
  "26EES0024G": 5019,
  "26EES0026E": 5017,
  "26EES0028C": 5012,
  "26EES0030R": 5001,
  "26EES0034N": 5019,
  "26EES0038J": 5003,
  "26EST0001O": 5002,
  "26EST0002N": 5008,
  "26EST0003M": 5015,
  "26EST0004L": 5009,
  "26EST0006J": 5023,
  "26EST0007I": 5013,
  "26EST0009G": 5022,
  "26EST0010W": 5020,
  "26EST0013T": 5015,
  "26EST0016Q": 5020,
  "26EST0018O": 5004,
  "26EST0021B": 5024,
  "26EST0022A": 5007,
  "26ETV0001B": 905,
  "26ETV0002A": 908,
  "26ETV0005Y": 916,
  "26ETV0006X": 901,
  "26ETV0009U": 906,
  "26ETV0010J": 902,
  "26ETV0013G": 906,
  "26ETV0014F": 907,
  "26ETV0015E": 907,
  "26ETV0016D": 905,
  "26ETV0021P": 906,
  "26ETV0023N": 916,
  "26ETV0024M": 901,
  "26ETV0026K": 914,
  "26ETV0028I": 922,
  "26ETV0029H": 901,
  "26ETV0031W": 916,
  "26ETV0032V": 901,
  "26ETV0037Q": 914,
  "26ETV0038P": 903,
  "26ETV0039O": 905,
  "26ETV0043A": 907,
  "26ETV0045Z": 901,
  "26ETV0048W": 912,
  "26ETV0050K": 918,
  "26ETV0051J": 918,
  "26ETV0052I": 912,
  "26ETV0053H": 915,
  "26ETV0055F": 913,
  "26ETV0056E": 913,
  "26ETV0057D": 913,
  "26ETV0061Q": 909,
  "26ETV0062P": 913,
  "26ETV0063O": 913,
  "26ETV0064N": 913,
  "26ETV0066L": 912,
  "26ETV0069I": 912,
  "26ETV0072W": 909,
  "26ETV0073V": 920,
  "26ETV0074U": 909,
  "26ETV0076S": 911,
  "26ETV0077R": 911,
  "26ETV0078Q": 911,
  "26ETV0079P": 911,
  "26ETV0081D": 913,
  "26ETV0082C": 917,
  "26ETV0086Z": 910,
  "26ETV0089W": 910,
  "26ETV0090L": 910,
  "26ETV0092J": 910,
  "26ETV0093I": 919,
  "26ETV0095G": 919,
  "26ETV0096F": 907,
  "26ETV0097E": 902,
  "26ETV0098D": 914,
  "26ETV0099C": 902,
  "26ETV0103Z": 914,
  "26ETV0105X": 902,
  "26ETV0109T": 914,
  "26ETV0110I": 914,
  "26ETV0111H": 903,
  "26ETV0112G": 903,
  "26ETV0113F": 903,
  "26ETV0114E": 901,
  "26ETV0115D": 902,
  "26ETV0116C": 903,
  "26ETV0117B": 903,
  "26ETV0120P": 902,
  "26ETV0121O": 902,
  "26ETV0122N": 906,
  "26ETV0123M": 908,
  "26ETV0124L": 908,
  "26ETV0125K": 908,
  "26ETV0126J": 922,
  "26ETV0127I": 914,
  "26ETV0128H": 904,
  "26ETV0129G": 904,
  "26ETV0130W": 904,
  "26ETV0131V": 902,
  "26ETV0132U": 903,
  "26ETV0134S": 903,
  "26ETV0135R": 904,
  "26ETV0137P": 908,
  "26ETV0138O": 922,
  "26ETV0139N": 922,
  "26ETV0145Y": 905,
  "26ETV0153G": 910,
  "26ETV0154F": 913,
  "26ETV0155E": 901,
  "26ETV0156D": 914,
  "26ETV0158B": 902,
  "26ETV0159A": 920,
  "26ETV0165L": 922,
  "26ETV0167J": 911,
  "26ETV0168I": 902,
  "26ETV0169H": 911,
  "26ETV0170X": 911,
  "26ETV0172V": 913,
  "26ETV0174T": 908,
  "26ETV0176R": 910,
  "26ETV0181C": 916,
  "26ETV0183A": 922,
  "26ETV0184A": 903,
  "26ETV0185Z": 920,
  "26ETV0186Y": 909,
  "26ETV0187X": 903,
  "26ETV0190K": 921,
  "26ETV0191J": 915,
  "26ETV0193H": 902,
  "26ETV0195F": 914,
  "26ETV0196I": 901,
  "26ETV0197D": 922,
  "26ETV0198C": 911,
  "26ETV0200A": 919,
  "26ETV0202Z": 914,
  "26ETV0206V": 919,
  "26ETV0210H": 911,
  "26ETV0213E": 909,
  "26ETV0214D": 913,
  "26ETV0215C": 908,
  "26ETV0218Z": 920,
  "26ETV0219Z": 910,
  "26ETV0220O": 919,
  "26ETV0221N": 918,
  "26ETV0222M": 920,
  "26ETV0226I": 920,
  "26ETV0227H": 903,
  "26ETV0230V": 903,
  "26ETV0233S": 911,
  "26ETV0235Q": 909,
  "26ETV0236P": 916,
  "26ETV0238N": 910,
  "26ETV0239M": 913,
  "26ETV0240B": 919,
  "26ETV0241A": 912,
  "26ETV0242Z": 909,
  "26ETV0247V": 904,
  "26ETV0248U": 904,
  "26ETV0249T": 904,
  "26ETV0250I": 904,
  "26ETV0251H": 904,
  "26ETV0253F": 903,
  "26ETV0254E": 903,
  "26ETV0255D": 911,
  "26ETV0256C": 921,
  "26ETV0257B": 918,
  "26ETV0258A": 913,
  "26ETV0260P": 920,
  "26ETV0261O": 904,
  "26ETV0262N": 914,
  "26ETV0263M": 915,
  "26ETV0264L": 916,
  "26ETV0265K": 916,
  "26ETV0266J": 915,
  "26ETV0268H": 910,
  "26ETV0269G": 914,
  "26ETV0270W": 904,
  "26ETV0271V": 902,
  "26ETV0273T": 902,
  "26ETV0275R": 907,
  "26ETV0276Q": 916,
  "26ETV0277P": 904,
  "26ETV0278O": 907,
  "26ETV0279N": 915,
  "26ETV0281B": 908,
  "26ETV0285Y": 908,
  "26ETV0286X": 901,
  "26ETV0287W": 906,
  "26ETV0288V": 906,
  "26ETV0291I": 917,
  "26ETV0294F": 916,
  "26ETV0295E": 916,
  "26ETV0296D": 914,
  "26ETV0297C": 916,
  "26ETV0298B": 903,
  "26ETV0300Z": 908,
  "26ETV0301Z": 909,
  "26ETV0303X": 920,
  "26ETV0304W": 902,
  "26ETV0305V": 902,
  "26ETV0309R": 918,
  "26ETV0315B": 908,
  "26ETV0317Z": 906,
  "26ETV0321M": 915,
  "26ETV0322L": 902,
  "26ETV0323K": 913,
  "26ETV0324J": 913,
  "26ETV0326H": 916,
  "26ETV0328F": 917,
  "26ETV0331T": 906,
  "26ETV0332S": 919,
  "26ETV0333R": 911,
  "26ETV0335P": 916,
  "26ETV0336O": 902,
  "26ETV0337N": 921,
  "26ETV0338M": 914,
  "26ETV0339L": 917,
  "26ETV0340A": 917,
  "26ETV0341Z": 920,
  "26ETV0342Z": 904,
  "26ETV0346V": 920,
  "26ETV0347U": 921,
  "26ETV0350H": 921,
  "26ETV0351G": 901,
  "26ETV0353E": 907,
  "26ETV0354D": 910,
  "26ETV0355C": 922,
  "26ETV0356B": 922,
  "26ETV0357A": 913,
  "26ETV0361N": 917,
  "26ETV0363L": 919,
  "26ETV0364K": 920,
  "26ETV0365J": 915,
  "26ETV0366I": 913,
  "26ETV0367H": 914,
  "26ETV0369F": 917,
  "26ETV0370V": 907,
  "26ETV0372T": 917,
  "26ETV0373S": 911,
  "26ETV0374R": 922,
  "26ETV0375Q": 920,
  "26DES0004U": 7003,
  "26DES0005T": 7003,
  "26DES0010E": 7003,
  "26DES0035N": 7003,
  "26DES0007R": 7004,
  "26DES0017Y": 7004,
  "26DES0025G": 7004,
  "26DES0032Q": 7004,
  "26DES0002W": 7005,
  "26DES0022J": 7005,
  "26DES0031R": 7005,
  "26DES0045U": 7005,
  "26DES0033P": 7005,
  "26DES0028D": 7009,
  "26DES0037L": 7009,
  "26DES0043W": 7009,
  "26DES0003V": 7010,
  "26DES0012C": 7010,
  "26DES0021K": 7010,
  "26DES0040Z": 7010,
  "26DES0029C": 7011,
  "26DES0034O": 7011,
  "26DES0014A": 7011,
};

export function getNumeroEscuela(cct: string): number | null {
  const match = cct.match(/26(?:DST|EES|EST|DES|ETV)(\d{4})/i);
  if (!match) return null;
  const n = parseInt(match[1], 10);
  return n > 0 ? n : null;
}

export function getZonaPorCct(cct: string): number | null {
  return ESCUELA_A_ZONA[cct.trim().toUpperCase()] ?? null;
}

export function getZonaFromCct(cct: string): number | null {
  return getZonaPorCct(cct);
}

export const ZONAS_CON_ESCUELAS = [...new Set(Object.values(ESCUELA_A_ZONA))].sort(
  (a, b) => (a === 0 ? 1 : 0) - (b === 0 ? 1 : 0) || a - b
);
export const ZONAS_DISPONIBLES = ZONAS_CON_ESCUELAS;

export type SubsistemaId = "estatales" | "tecnicas" | "telesecundarias" | "generales";

export const SUBSISTEMAS: { id: SubsistemaId; label: string }[] = [
  { id: "estatales", label: "Estatales" },
  { id: "tecnicas", label: "Técnicas" },
  { id: "telesecundarias", label: "Telesecundarias" },
  { id: "generales", label: "Generales" },
];

export function parseSubsistema(value?: string | string[] | null): SubsistemaId | null {
  const raw = Array.isArray(value) ? value[0] : value;
  return SUBSISTEMAS.some((s) => s.id === raw) ? (raw as SubsistemaId) : null;
}

export function cctEnSubsistema(cct: string, sub: SubsistemaId): boolean {
  const c = cct.toUpperCase();
  if (sub === "estatales") return c.startsWith("26EES") || c.startsWith("26EST");
  if (sub === "tecnicas") return c.startsWith("26DST");
  if (sub === "telesecundarias") return c.startsWith("26ETV");
  if (sub === "generales") return c.startsWith("26DES");
  return false;
}

export function escuelasDelFiltro(sub: SubsistemaId | null, zona: number | null): string[] {
  if (!sub) return [];
  return Object.entries(ESCUELA_A_ZONA)
    .filter(([cct, z]) => cctEnSubsistema(cct, sub) && (zona == null || z === zona))
    .map(([cct]) => cct)
    .sort();
}

export function filtrarEscuelasPorSubsistema<T extends { cct: string }>(
  escuelas: T[],
  sub: SubsistemaId | null
): T[] {
  if (!sub) return escuelas;
  return escuelas.filter((e) => cctEnSubsistema(e.cct, sub));
}

export function zonasDeSubsistema(sub: SubsistemaId | null): number[] {
  if (!sub) return [];
  const zonas = new Set<number>();
  for (const [cct, zona] of Object.entries(ESCUELA_A_ZONA)) {
    if (cctEnSubsistema(cct, sub)) zonas.add(zona);
  }
  zonas.add(0);
  return [...zonas].sort((a, b) => (a === 0 ? 1 : 0) - (b === 0 ? 1 : 0) || a - b);
}

export function etiquetaZona(zona: number): string {
  return zona === 0 ? "Sin asignar" : `Zona ${zona}`;
}

export function filtrarEscuelasPorZona<T extends { cct: string }>(
  escuelas: T[],
  zonas: number[]
): T[] {
  if (zonas.length === 0) return escuelas;
  return escuelas.filter((e) => {
    const z = getZonaPorCct(e.cct);
    const clave = z == null ? 0 : z;
    return zonas.includes(clave);
  });
}

export function parseZonasParam(z?: string | string[] | null): number[] {
  if (!z) return [];
  const arr = Array.isArray(z) ? z : [z];
  return arr
    .map((x) => parseInt(String(x), 10))
    .filter((n) => !isNaN(n) && n >= 0)
    .sort((a, b) => a - b);
}

export function etiquetaFiltroZonas(zonas: number[]): string {
  if (zonas.length === 1) return etiquetaZona(zonas[0]);
  return "Zonas";
}

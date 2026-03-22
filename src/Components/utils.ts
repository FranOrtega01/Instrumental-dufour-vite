export function toKebab(str: string = ""): string {
    return str
        .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
        .replace(/[\s_]+/g, "-")
        .toLowerCase();
}

/**
 * Formatea un número con separador de miles "." y decimal "," sin fijar decimales.
 * Ej: 12345.6 -> "12.345,6"
 *
 * Nota: devuelve string (incluye separadores locales).
 */
export function defaultNumberFormatter(value: unknown): string {
    if (value === null || value === undefined || value === "") return "";
    const [int, dec] = String(value).split(".");
    const formattedInt = int.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return dec !== undefined ? `${formattedInt},${dec}` : formattedInt;
}

/**
 * Parser inverso del anterior: quita puntos de miles y cambia "," por "."
 * para obtener un literal numérico en formato JS.
 *
 * Nota: devuelve string por compatibilidad con el código existente.
 */
export function defaultNumberParser(value: unknown): string {
    if (value === 0) return "0";
    if (value === null || value === undefined || value === "") return "";
    return String(value).replace(/\./g, "").replace(",", ".");
}

/**
 * Formatea un número siguiendo convención "de-DE" (punto miles, coma decimales)
 * y asegura 'd' decimales (rellenando con ceros si hace falta).
 *
 * Ej: formatNumberES(1234.5, 2) -> "1.234,50"
 */
export function formatNumberES(n: number | string, d: number = 0): string {
    // Mantiene la semántica original: parseFloat + toFixed(d) y luego formateo 'de-DE'
    const numFixed = Number((parseFloat(String(n)) as number).toFixed(d));
    let out = new Intl.NumberFormat("de-DE").format(numFixed);

    if (d > 0) {
        const decimals = out.includes(",")
            ? out.length - 1 - out.indexOf(",")
            : 0;
        out =
            decimals === 0
                ? `${out},${"0".repeat(d)}`
                : `${out}${"0".repeat(Math.max(0, d - decimals))}`;
    }
    return out;
}

// Get policy Branch, Type and Code
export const CODE_TYPES = {
    SI: { branch: "LIFE", type: "INDIVIDUAL" },
    HI: { branch: "HOME", type: "INDIVIDUAL" },
    VC: { branch: "LIFE", type: "COLLECTIVE" },
    VI: { branch: "LIFE", type: "INDIVIDUAL" },
    SC: { branch: "LIFE", type: "COLLECTIVE" },
    SDC: { branch: "LIFE", type: "COLLECTIVE" },
    APC: { branch: "LIFE", type: "COLLECTIVE" },
    API: { branch: "LIFE", type: "INDIVIDUAL" },
} as const;

type CodePrefix = keyof typeof CODE_TYPES;
type Branch = (typeof CODE_TYPES)[CodePrefix]["branch"];
type PolicyType = (typeof CODE_TYPES)[CodePrefix]["type"];

export interface CodeInfo {
    branch: Branch;
    type: PolicyType;
    code: CodePrefix;
}

export function getCodeBranchAndType(
    code: string | null | undefined
): CodeInfo | null {
    if (typeof code !== "string") return null;

    const normalized = code.trim().replace(/-/g, "_");
    const [rawPrefix] = normalized.split("_");
    if (!rawPrefix) return null;

    const prefix = rawPrefix.toUpperCase() as CodePrefix;
    const base = CODE_TYPES[prefix];
    if (!base) return null;

    return { ...base, code: prefix };
}
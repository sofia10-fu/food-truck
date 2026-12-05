export function tieneHastaDosDecimales(valor) {
  return Number.isFinite(valor) && Number(valor.toFixed(2)) === valor;
}

export const aCentavos = (valor) => Math.round(valor * 100);

export const desdeCentavos = (centavos) => centavos / 100;

export function tieneHastaDosDecimales(valor) {
  return Number.isFinite(valor) && Number(valor.toFixed(2)) === valor;
}

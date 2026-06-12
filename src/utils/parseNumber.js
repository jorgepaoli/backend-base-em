// Permite converter valores com vírgula para ponto e garantir tipo número
function parseNumber(value) {
  if (value === null || value === undefined || value === '') return NaN;
  if (typeof value === 'number') return value;
  const normalized = value.toString().replace(',', '.');
  return parseFloat(normalized);
}

module.exports = parseNumber;
// Quotes cells that need it and defuses values a spreadsheet would run as a formula.
function csvCell(value: unknown) {
  let text = value === null || value === undefined ? "" : String(value)
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}

export function csvLine(values: unknown[]) {
  return values.map(csvCell).join(",") + "\r\n"
}

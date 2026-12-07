// Quote a value for CSV. Values that start with = + - @ are prefixed with an
// apostrophe so spreadsheet apps never run them as formulas.
const cell = (value) => {
  let text = String(value ?? '');
  if (/^[=+\-@]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
};

export const toCSV = (transactions) => {
  const rows = [['Date', 'Type', 'Category', 'Description', 'Amount']];
  [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .forEach((t) => rows.push([t.date, t.type, t.category, t.description ?? '', t.amount]));
  return rows.map((row) => row.map(cell).join(',')).join('\n');
};

export const downloadFile = (filename, content, mimeType) => {
  const url = URL.createObjectURL(new Blob([content], { type: mimeType }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
};

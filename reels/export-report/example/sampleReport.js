// Makes small but real files, so the example works without a server.
// In your app, ask your server for the file instead (see README.md).

const rows = [
  ['Item', 'Orders', 'Total'],
  ['Masala dosa', 184, 16560],
  ['Filter coffee', 312, 12480],
  ['Veg biryani', 96, 17280],
  ['Lemon rice', 71, 5680],
];

const text = new TextEncoder();

function makeCsv() {
  return rows.map((row) => row.join(',')).join('\r\n');
}

function makePdf() {
  const lines = rows.map((row, i) => `BT /F1 13 Tf 60 ${700 - i * 26} Td (${row[0]}) Tj 220 0 Td (${row[1]}) Tj 100 0 Td (${row[2]}) Tj ET`);
  const page = ['BT /F1 24 Tf 60 760 Td (Sales report) Tj ET', ...lines].join('\n');
  const parts = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
    `<< /Length ${page.length} >>\nstream\n${page}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  ];
  let file = '%PDF-1.4\n';
  const starts = parts.map((part, i) => {
    const start = file.length;
    file += `${i + 1} 0 obj\n${part}\nendobj\n`;
    return start;
  });
  const table = starts.map((start) => `${String(start).padStart(10, '0')} 00000 n \n`).join('');
  return `${file}xref\n0 6\n0000000000 65535 f \n${table}trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${file.length}\n%%EOF`;
}

// An Excel file is a zip with a few text files inside.
function makeExcel() {
  const head = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const office = 'http://schemas.openxmlformats.org';
  const cell = (value) => (typeof value === 'number' ? `<c><v>${value}</v></c>` : `<c t="inlineStr"><is><t>${value}</t></is></c>`);
  return makeZip({
    '[Content_Types].xml': `${head}<Types xmlns="${office}/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/book.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/sheet.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>`,
    '_rels/.rels': `${head}<Relationships xmlns="${office}/package/2006/relationships"><Relationship Id="r1" Type="${office}/officeDocument/2006/relationships/officeDocument" Target="book.xml"/></Relationships>`,
    'book.xml': `${head}<workbook xmlns="${office}/spreadsheetml/2006/main" xmlns:r="${office}/officeDocument/2006/relationships"><sheets><sheet name="Sales" sheetId="1" r:id="r1"/></sheets></workbook>`,
    '_rels/book.xml.rels': `${head}<Relationships xmlns="${office}/package/2006/relationships"><Relationship Id="r1" Type="${office}/officeDocument/2006/relationships/worksheet" Target="sheet.xml"/></Relationships>`,
    'sheet.xml': `${head}<worksheet xmlns="${office}/spreadsheetml/2006/main"><sheetData>${rows.map((row) => `<row>${row.map(cell).join('')}</row>`).join('')}</sheetData></worksheet>`,
  });
}

function makeZip(files) {
  const number = (value, bytes) => Array.from({ length: bytes }, (_, i) => (value >>> (i * 8)) & 255);
  const checksum = (bytes) => {
    let sum = -1;
    for (const byte of bytes) {
      sum ^= byte;
      for (let i = 0; i < 8; i++) sum = (sum >>> 1) ^ (sum & 1 ? 0xedb88320 : 0);
    }
    return ~sum;
  };
  const body = [];
  const list = [];
  const entries = Object.entries(files);
  for (const [name, content] of entries) {
    const title = text.encode(name);
    const bytes = text.encode(content);
    const info = [20, 0, 0, 0, 0, 0, 0, 0, 0x21, 0, ...number(checksum(bytes), 4), ...number(bytes.length, 4), ...number(bytes.length, 4), ...number(title.length, 2), 0, 0];
    list.push(0x50, 0x4b, 1, 2, 20, 0, ...info, ...number(0, 10), ...number(body.length, 4), ...title);
    body.push(0x50, 0x4b, 3, 4, ...info, ...title, ...bytes);
  }
  const end = [0x50, 0x4b, 5, 6, 0, 0, 0, 0, ...number(entries.length, 2), ...number(entries.length, 2), ...number(list.length, 4), ...number(body.length, 4), 0, 0];
  return new Uint8Array([...body, ...list, ...end]);
}

const make = {
  pdf: () => new File([makePdf()], 'sales-report.pdf', { type: 'application/pdf' }),
  excel: () => new File([makeExcel()], 'sales-report.xlsx', { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }),
  csv: () => new File([makeCsv()], 'sales-report.csv', { type: 'text/csv' }),
};

export const makeSampleReport = (type) => make[type]();

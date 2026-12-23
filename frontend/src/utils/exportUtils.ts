export function downloadCsv(filename: string, rows: Record<string, string | number>[]): void {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const escape = (val: string | number) => {
    const str = String(val ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const csv = [headers.join(','), ...rows.map((r) => headers.map((h) => escape(r[h])).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function nowTimestamp(): string {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${d.toISOString().slice(0, 10)} ${hh}:${mm}`;
}

export function statusTextClass(status: string): string {
  if (
    status === 'Approved' ||
    status === 'Verified' ||
    status === 'LOW RISK' ||
    status === 'Safe' ||
    status === 'Cleared' ||
    status === 'Excellent' ||
    status === 'Very Good' ||
    status === 'Success' ||
    status === 'Active' ||
    status === 'Eligible for Further Review'
  ) {
    return 'text-[#1E6B15] font-semibold';
  }
  if (
    status === 'Pending Review' ||
    status === 'Eligible for Review' ||
    status === 'Conditional Review' ||
    status === 'Pending OCR' ||
    status === 'MEDIUM RISK' ||
    status === 'Suspicious' ||
    status === 'Investigating' ||
    status === 'Good' ||
    status === 'Average' ||
    status === 'Warning' ||
    status === 'Docs Required'
  ) {
    return 'text-[#9A5B06] font-semibold';
  }
  return 'text-[#B42318] font-semibold';
}

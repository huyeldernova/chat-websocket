export function parseServerDate(dateStr: string | null | undefined): Date | null {
  if (!dateStr) return null;
  try {
    const parts = dateStr.split(" ");
    const datePart = parts[0];
    const timePart = parts[1] || "00:00";
    const [dd, mm, yyyy] = datePart.split("-").map((v) => parseInt(v, 10));
    const [hh, min] = timePart.split(":").map((v) => parseInt(v, 10));
    if (Number.isNaN(dd) || Number.isNaN(mm) || Number.isNaN(yyyy)) return null;
    const d = new Date(yyyy, (mm || 1) - 1, dd || 1, hh || 0, min || 0);
    if (isNaN(d.getTime())) return null;
    return d;
  } catch (e) {
    return null;
  }
}

export function formatTime(date: Date | null | undefined): string {
  if (!date) return "";
  if (typeof date === "string") date = parseServerDate(date) || null;
  if (!date) return "";
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function formatDateShort(date: Date | null | undefined): string {
  if (!date) return "";
  return date.toLocaleDateString();
}



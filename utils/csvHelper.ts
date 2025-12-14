import { SheetData } from "../types";

export const convertToCSV = (data: SheetData): string => {
  if (!data.headers || data.headers.length === 0) return "";

  const csvContent = [
    data.headers.map(h => `"${h.replace(/"/g, '""')}"`).join(","),
    ...data.rows.map(row => 
      row.map(cell => `"${(cell || "").replace(/"/g, '""')}"`).join(",")
    )
  ].join("\n");

  return csvContent;
};

export const convertToTSV = (data: SheetData): string => {
  if (!data.headers || data.headers.length === 0) return "";

  const tsvContent = [
    data.headers.join("\t"),
    ...data.rows.map(row => 
      row.map(cell => (cell || "").replace(/\t/g, " ")).join("\t")
    )
  ].join("\n");

  return tsvContent;
}

export const downloadCSV = (csvContent: string, filename: string = "data.csv") => {
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", filename);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};

export const copyToClipboard = async (text: string) => {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (err) {
        console.error("Failed to copy", err);
        return false;
    }
}
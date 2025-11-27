export function saveByteArray(data: string, downloadName: string) {
  if (typeof window === "undefined" || data.length === 0) return;
  const a = document.createElement("a");
  document.body.appendChild(a);
  a.style.display = "none";

  const bufferData = Buffer.from(data, "base64");
  const blob = new Blob([bufferData], { type: "application/octet-stream" }),
    url = window.URL.createObjectURL(blob);

  a.href = url;
  a.download = downloadName;
  a.click();
  window.URL.revokeObjectURL(url);
  document.body.removeChild(a);
}

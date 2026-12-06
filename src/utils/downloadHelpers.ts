import { arrayBufferToBase64 } from "./wavTools";

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();

  // Keep blob URL alive long enough for asynchronous browser/iframe download handlers
  window.setTimeout(() => {
    a.remove();
    URL.revokeObjectURL(url);
  }, 60_000);
}

export function triggerServerAttachmentDownload(
  buffer: ArrayBuffer,
  filename: string,
  mimeType = "audio/wav"
): void {
  const base64 = arrayBufferToBase64(buffer);
  const form = document.createElement("form");
  form.method = "POST";
  form.action = "/api/download";
  form.style.display = "none";

  const addField = (name: string, value: string) => {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value;
    form.appendChild(input);
  };

  addField("filename", filename);
  addField("mimeType", mimeType);
  addField("dataBase64", base64);

  document.body.appendChild(form);
  form.submit();
  window.setTimeout(() => form.remove(), 5000);
}

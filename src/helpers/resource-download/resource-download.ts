import type { ResourceDownloadOptions } from "./type.js";

export const resourceDownload = async ({ url, fileName }: ResourceDownloadOptions): Promise<void> => {
  const response = await fetch(url);
  const objectUrl = URL.createObjectURL(await response.blob());

  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(objectUrl);
};

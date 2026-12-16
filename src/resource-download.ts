export const resourceDownload = async ({ url, fileName }: ResourceDownloadOptions): Promise<void> => {
  if (typeof document === "undefined") return;

  const response = await fetch(url);

  if (!response.ok) throw new Error(`resourceDownload: ${url} answered ${response.status}`);

  const objectUrl = URL.createObjectURL(await response.blob());

  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(objectUrl);
};

export type ResourceDownloadOptions = {
  url: string;
  fileName: string;
};

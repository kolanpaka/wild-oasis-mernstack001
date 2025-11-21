export default async function urlToFile(url) {
  const response = await fetch(url);
  const blob = await response.blob();

  const urlParts = url.split("/");
  const originalName = urlParts[urlParts.length - 1] || "image.jpg";

  return new File([blob], originalName, { type: blob.type });
}

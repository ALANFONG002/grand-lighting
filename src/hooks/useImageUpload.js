// Converts File objects to base64 data URLs
export function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload  = (e) => resolve(e.target.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// Read multiple files
export async function readMultipleFiles(files) {
  return Promise.all(Array.from(files).map(readFileAsDataURL));
}

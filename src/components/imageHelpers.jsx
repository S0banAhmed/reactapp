        
export const blobToBase64 = (blobObj, mimeType = "image/jpeg") => {
    if (!blobObj?.data) return null;
  
    const uint8Array = new Uint8Array(blobObj.data);
    let binary = "";
    uint8Array.forEach((b) => (binary += String.fromCharCode(b)));
    const base64 = btoa(binary);
    return `data:${mimeType};base64,${base64}`;
  };
  
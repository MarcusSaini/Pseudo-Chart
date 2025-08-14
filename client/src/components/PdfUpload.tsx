// PdfUpload.tsx
import * as React from 'react';
import axios from "axios";

// PdfUpload.tsx
interface Props {
  onData: (parsed: Record<string, string>) => void;
}

export function PdfUpload({ onData }: Props) {
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const formData = new FormData();
    // attach up to 3 files
    const maxFiles = 3;
    for (let i = 0; i < Math.min(files.length, maxFiles); i++) {
      formData.append("pdf", files[i]); // key matches backend: "pdf"
    }

    try {
      const response = await axios.post("http://localhost:5000/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // response.data === [{ filename, parsed, parsedAt }, ...] 
      onData(response.data);
    } catch (err) {
      console.error("Error uploading PDF", err);
    }
  };

  return <input type="file" accept="application/pdf" multiple onChange={handleFileChange} />;
}

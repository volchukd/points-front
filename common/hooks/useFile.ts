import { useState } from 'react';

export function useFile() {
  const [file, setFile] = useState<File>();

  const upload = (selectedFiles: File[] | File | null) => {
    if (selectedFiles) {
      if (Array.isArray(selectedFiles)) {
        setFile(selectedFiles[0]);
      } else {
        setFile(selectedFiles);
      }
    }
  };

  return { file, upload };
}

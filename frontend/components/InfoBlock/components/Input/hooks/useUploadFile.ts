import { useState } from 'react'

export default function useUploadFile() {
  const [file, setFile] = useState<string | undefined | any>(undefined);
  const [isImage, setIsImage] = useState<boolean>(false);

  const onUpload = (e) => {
    const files = e?.target?.files;
    const isCheckType = files[0]?.type.includes('image');

    if (isCheckType) {
      const file = URL.createObjectURL(files[0]);
      setFile(file);
    } else {
      const file = files[0];
      const type = file?.name?.match(/\.[0-9a-z]+$/i)[0]
      setFile({file, type});
    }
    setIsImage(isCheckType)
  }

  return {
    file,
    onUpload,
    isImage
  }
}

import React, { useState } from 'react';

export default function useUploadFile() {
  const [file, setFile] = useState<string | undefined | any>(undefined);
  const [isImage, setIsImage] = useState<boolean>(false);

  const onUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e?.target?.files;

    if (!files) {
      return;
    }

    const isCheckType = files[0]?.type.includes('image');

    if (isCheckType) {
      const uploadedFile = URL.createObjectURL(files[0]);
      setFile(uploadedFile);
    } else {
      const uploadedFile = files[0];
      const type = file?.name?.match(/\.[0-9a-z]+$/i)[0];
      setFile({ uploadedFile, type });
    }
    setIsImage(isCheckType);
  };

  return {
    file,
    onUpload,
    isImage,
  };
}

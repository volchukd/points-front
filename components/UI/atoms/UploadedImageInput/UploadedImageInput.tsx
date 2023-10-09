import { useEffect, useState } from 'react';

import classes from './UploadedImageInput.module.scss';

interface IProps {
  imageFile: File[];
  onChange: (newImageFiles: File[]) => void;
}

export function UploadedImageInput({ imageFile, onChange }: IProps) {
  const [currentImage, setCurrentImage] = useState<File | null>(null);

  const handleClick = (file: File) => {
    onChange([file]);
    setCurrentImage(file);
  };

  useEffect(
    () => () => {
      if (currentImage) {
        URL.revokeObjectURL(URL.createObjectURL(currentImage));
      }
    },
    [currentImage],
  );
  return (
    <div className={classes.container}>
      {imageFile.map((file, index) => (
        <button key={file.name} onClick={() => handleClick(file)}>
          <img src={URL.createObjectURL(file)} alt={`uploaded ${index}`} />
        </button>
      ))}
    </div>
  );
}

import { useEffect, useState } from 'react';

import classes from './UploadedImageInput.module.scss';

interface IProps {
  imageFile: File | null;
  onChange: (newImageFile: File | null) => void;
}

export function UploadedImageInput({ imageFile, onChange }: IProps) {
  const [objectUrl, setObjectUrl] = useState<string | null>(null);

  const handleClick = () => {
    onChange(imageFile);
  };

  useEffect(() => {
    if (imageFile) {
      const url = URL.createObjectURL(imageFile);
      setObjectUrl(url);

      return () => {
        URL.revokeObjectURL(url);
      };
    }
    return () => {};
  }, [imageFile]);

  return objectUrl ? (
    <div className={classes.container}>
      <button onClick={handleClick}>
        <img src={objectUrl} alt="uploaded" />
      </button>
    </div>
  ) : null;
}

import { ChangeEvent, useRef } from 'react';

import { Text } from '../Text/Text';

import classes from './LoadDataButton.module.scss';

type IProps = {
  label: string;
  onChange: (selectedFiles: File[]) => void;
};

export function LoadDataButton({ label, onChange }: IProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const selectedFile = Array.from(e.target.files);
    onChange(selectedFile);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div>
      <label className={classes.file__label}>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleInputChange}
          className={classes.file__input}
          multiple
        />
        <Text variant="button" color="inherit">
          {label}
        </Text>
      </label>
    </div>
  );
}

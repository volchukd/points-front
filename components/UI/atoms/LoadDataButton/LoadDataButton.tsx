import { ChangeEvent, useRef, KeyboardEvent } from 'react';

import { Text } from '../Text/Text';

import classes from './LoadDataButton.module.scss';

type IProps = {
  id: string;
  label: string;
  onChange: (selectedFile: File | null) => void;
};

export function LoadDataButton({ id, label, onChange }: IProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      onChange(selectedFile);
    }
  };

  const handleLabelClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleLabelKeyDown = (e: KeyboardEvent<HTMLLabelElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleLabelClick();
    }
  };

  return (
    <div>
      <input
        type="file"
        id={id}
        ref={fileInputRef}
        onChange={handleInputChange}
        className={classes.file__input}
      />
      <label
        htmlFor={id}
        onClick={handleLabelClick}
        className={classes.file__label}
        onKeyDown={handleLabelKeyDown}
        tabIndex={0}
        // eslint-disable-next-line jsx-a11y/no-noninteractive-element-to-interactive-role
        role="button"
      >
        <Text variant="button" color="inherit">
          {label}
        </Text>
      </label>
    </div>
  );
}

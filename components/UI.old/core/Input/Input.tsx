import React, { useRef, useLayoutEffect } from 'react';
import classNames from 'classnames';

import classes from './Input.module.scss';

interface Props {
  name: string;
  value: string;
  placeholder: string;
  onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  multiline: boolean;
  onBlur: (event: React.FocusEvent<HTMLTextAreaElement>) => void;
}
export function Input({
  name,
  value,
  placeholder,
  onChange,
  multiline,
  onBlur,
}: Props) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  useLayoutEffect(() => {
    if (textareaRef && textareaRef.current && multiline) {
      textareaRef.current.style.height = '0px';
      const { scrollHeight } = textareaRef.current;
      textareaRef.current.style.height = `${scrollHeight}px`;
    }
  });
  return (
    <textarea
      name={name}
      className={classNames(classes.input, {
        [classes.input__singleline]: !multiline,
      })}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      ref={textareaRef}
      onBlur={onBlur}
      onKeyDown={(e) => {
        if (e.key === 'Enter' && !multiline) e.preventDefault();
      }}
    />
  );
}

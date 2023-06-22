import React from 'react';

import useUploadFile from '../hooks/useUploadFile';

import classes from './FileUpload.module.scss';

export function FileUpload({
  btnName,
  isMultiple,
}: {
  btnName?: string;
  isMultiple?: boolean;
}) {
  const { file, onUpload, isImage } = useUploadFile();

  const buttonTitle = !file ? 'Выберите файл' : 'Изменить фото документа';
  return (
    <div className={classes.FileUpload}>
      {isImage && (
        <img className={classes.FileUpload__image} src={file} alt="" />
      )}
      {file?.type && <p>{file?.type}</p>}
      <label className={classes.FileUpload__label}>
        <input
          onChange={onUpload}
          className={classes.FileUpload__element}
          type="file"
          multiple={isMultiple}
        />
        <span>{btnName || buttonTitle}</span>
      </label>
    </div>
  );
}

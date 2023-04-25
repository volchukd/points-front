import React from "react";

import { InputProps } from './Input.types';
import { FileUpload } from "./FileUpload";

import classes from './Input.module.scss';

function Input({ id, title, ...other }: InputProps) {
  return (
    <div className={classes.Input}>
      <label htmlFor={id} className={classes.Input__title}>{title}</label>
      <input
        id={id}
        className={classes.Input__element}
        {...other}
      />
    </div>
  )
}

Input.FileUpload = FileUpload;

export default Input;

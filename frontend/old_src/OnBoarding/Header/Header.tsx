import React from 'react';
// import { useNavigate } from 'react-router-dom';
import classes from './Header.module.scss';

// import { ReactComponent as Arrow } from './arrow.svg';

interface HeaderProps {
  text: string | React.ReactNode;
}

export function Header({ text }: HeaderProps) {
  // const navigate = useNavigate();
  return (
    <div className={classes.header}>
      <button
        type="button"
        className={classes.header__back}
      // onClick={() => navigate(-1)}
      >
        {/* <Arrow /> */}
      </button>
      <span className={classes.header__text}>
        {text}
      </span>
    </div>
  );
}

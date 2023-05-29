import React from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import cn from 'classnames';

// import classes from './MenuButton.module.scss';

// interface MenuButtonProps {
//   label?: string;
//   icon: React.ReactNode;
//   // to: string;
// }

export function MenuButton({ label, icon }: any) {
  // const navigate = useNavigate();
  // const location = useLocation();

  return (
    <button
      type="button"
    // onClick={() => navigate(to)}
    // className={cn(classes.menuButton, {
    //   // [classes.menuButton_active]: to === '/' ? location.pathname === to : location.pathname.startsWith(to),
    // })}
    >
      {icon}
      <span
      // className={classes.menuButton__label}
      >
        {label}
      </span>
    </button>
  );
}

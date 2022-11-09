import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import classNames from 'classnames';

import classes from './MenuButton.module.scss';

interface MenuButtonProps {
  label: string;
  icon: React.ReactNode;
  to: string;
}

export function MenuButton({ label, icon, to }: MenuButtonProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const clazz = classNames([classes['menu-button']], {
    [classes['menu-button--active']]: location.pathname === to,
  });
  return (
    <button type="button" onClick={() => navigate(to)} className={clazz}>
      {icon}
      <span className={classes['menu-button__label']}>{label}</span>
    </button>
  );
}

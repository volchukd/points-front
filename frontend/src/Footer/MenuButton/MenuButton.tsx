import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

import classes from './MenuButton.module.scss';

interface MenuButtonProps {
  label: string;
  icon: React.ReactNode;
  to: string;
}

export function MenuButton({ label, icon, to }: MenuButtonProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const active = location.pathname === to ? classes['menu-button--active'] : '';
  return (
    <button
      type="button"
      onClick={() => navigate(to)}
      className={`${classes['menu-button']} ${active}`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

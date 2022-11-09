import React from 'react';
import { useNavigate } from 'react-router-dom';

import classes from './MenuButton.module.scss';

interface MenuButtonProps {
  label: string;
  img: string;
  to: string;
}

function MenuButton({ label, img, to }: MenuButtonProps) {
  const navigate = useNavigate();
  return (
    <button type="button" onClick={() => navigate(to)} className={classes['menu-button']}>
      <img src={img} alt="menu icon" />
      <span>{label}</span>
    </button>
  );
}

export default MenuButton;

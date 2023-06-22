import React from 'react';
import { useRouter } from 'next/navigation';
import classes from './ProfileHeader.module.scss';
import Foto from '../foto.svg';

interface Props {
  name: string;
}
export function ProfileHeader({ name }: Props) {
  const router = useRouter();
  return (
    <div className={classes.header}>
      <Foto />
      <div className={classes.header__username}>{name}</div>
      <button
        type="button"
        className={classes.header__button}
        onClick={() => router.push('/profile/credentials')}
      >
        Редактировать профиль
      </button>
    </div>
  );
}

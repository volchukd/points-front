'use client';

import React from 'react';

import { Header } from '@/components/UI.old/composite/Header';
import { ActionButton, ActionButtonVariants, ActionButtonSizes } from '@/components/UI.old/core/ActionButton';
import { CredentialsHeader } from '../CredentialsHeader/CredentialsHeader';
import { Input } from '../Input/Input';

import classes from './CredentialsPage.module.scss';

export function CredentialsPage() {
  return (
    <div className={classes.credentialsPage}>
      <Header text="Мои данные" />
      <div className={classes.credentials}>
        <div className={classes.credentials__header}>
          <CredentialsHeader />
        </div>
        <div className={classes.credentials__main}>
          <h2 className={classes.credentials__subheader}>Учетные данные</h2>
          <div className={classes.credentials__fields}>
            <Input
              label="Телефон"
              type="tel"
            />
            <Input
              label="e-mail"
              type="email"
            />
            <Input
              label="День рождения"
            />
            <Input
              label="Пол"
            />
            <Input
              label="Страна"
            />
            <Input
              label="Профессия"
            />
          </div>
        </div>
        <div className={classes.credentials__btnWrapper}>
          <ActionButton
            text="Выйти из аккаунта"
            variant={ActionButtonVariants.white}
            size={ActionButtonSizes.block}
            className={classes.credentials__btn}
            onClick={clearStorage}
          />
          <ActionButton
            text="Удалить аккаунт"
            variant={ActionButtonVariants.white}
            size={ActionButtonSizes.block}
            className={classes.credentials__btn}
            onClick={clearStorage}
          />
        </div>
      </div>
    </div>
  );
}

function clearStorage() {
  localStorage.clear();
  alert('localStorage очищен');
}

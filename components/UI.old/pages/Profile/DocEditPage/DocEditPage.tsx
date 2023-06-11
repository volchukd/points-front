'use client';

import React from 'react';

import { Header } from '@/components/UI.old/composite/Header';
import { ActionButton, ActionButtonVariants, ActionButtonSizes } from '@/components/UI.old/core/ActionButton';
import { Input } from '../Input/Input';

import classes from './DocEditPage.module.scss';

export function DocEditPage() {
  return (
    <div className={classes.docEditPage}>
      <Header text="Документы" className={classes.docEditPage__header} />
      <div className={classes.docEditPage__content}>
        <div className={classes.docEditPage__fields}>
          <Input
            label="Серия и номер паспорта"
            initialValue="6012 245977"
          />
          <div>
            <h2 className={classes.docEditPage__subheader}>Владелец</h2>
            <div className={classes.docEditPage__fieldsBlock}>
              <Input
                label="Серия и номер паспорта"
                initialValue="Ксения Малкова"
              />
              <Input
                label="ФИО (Латинскими буквами)"
                initialValue="Malkova Xenia"
              />
              <Input
                label="Дата рождения"
                initialValue="24.06.1997"
              />
              <Input
                label="Пол"
                initialValue="Женский"
              />
            </div>
          </div>
          <div>
            <h2 className={classes.docEditPage__subheader}>Документ</h2>
            <div className={classes.docEditPage__fieldsBlock}>
              <Input
                label="Код подразделеня"
                initialValue="57839503"
              />
              <Input
                label="Кем выдан"
                initialValue="ГУ МВД по г. Москве"
              />
              <Input
                label="Дата выдачи"
                initialValue="20.08.2020"
              />
            </div>
          </div>
          <div>
            <h2 className={classes.docEditPage__subheader}>Адрес регистраци</h2>
            <div className={classes.docEditPage__fieldsBlock}>
              <Input
                label="Адрес регистраци"
                initialValue="-"
              />
              <Input
                label="Район"
                initialValue="-"
              />
              <Input
                label="Город"
                initialValue="Москва"
              />
              <Input
                label="Улица"
              />
              <div className={classes.docEditPage__fieldsInline}>
                <Input label="Дом" className={classes.docEditPage__inlineInput} />
                <Input label="Кор." className={classes.docEditPage__inlineInput} />
                <Input label="Стр." className={classes.docEditPage__inlineInput} />
                <Input label="Кв." className={classes.docEditPage__inlineInput} />
              </div>
              <Input
                label="Кем зарегистирован"
              />
              <Input
                label="Дата регистрации"
              />
            </div>
          </div>
        </div>
        <div className={classes.docEditPage__btns}>
          <ActionButton
            text="Добавить фото документа"
            variant={ActionButtonVariants.white}
            size={ActionButtonSizes.block}
          />
          <ActionButton
            text="Сохранить изменения"
            variant={ActionButtonVariants.primary}
            size={ActionButtonSizes.block}
          />
        </div>
      </div>
    </div>
  );
}

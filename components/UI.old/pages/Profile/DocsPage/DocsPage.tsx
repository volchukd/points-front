'use client';

import { useRouter } from 'next/navigation';
import React from 'react';

import { addDocumentData } from '@/common/mockData.old/Profile/AddDocuments';
import { documentData } from '@/common/mockData.old/Profile/Documents';
import { Header } from '@/components/UI.old/composite/Header';
import {
  ActionButton,
  ActionButtonVariants,
  ActionButtonSizes,
} from '@/components/UI.old/core/ActionButton';

import { AddDocument } from '../AddDocument/AddDocument';
import { Document } from '../Documents/Documents';

import classes from './DocsPage.module.scss';

export function DocsPage() {
  const router = useRouter();
  const addDocuments = addDocumentData.map((item) => (
    <AddDocument
      key={item.id}
      name={item.name}
      action={() => router.push('/profile/docEdit')}
    />
  ));
  const documents = documentData.map((item) => (
    <Document
      key={item.id}
      name={item.name}
      imageUrl={item.imageUrl}
      information={item.information}
      action={() => router.push('/profile/docEdit')}
    />
  ));
  return (
    <div className={classes.docsPage}>
      <Header text="Документы" />
      <div className={classes.docs}>
        <div className={classes.docs__cards}>
          {documents}
          {addDocuments}
        </div>
        <ActionButton
          text="Добавить документ"
          onClick={() => router.push('/profile/docEdit')}
          variant={ActionButtonVariants.white}
          size={ActionButtonSizes.block}
          className={classes.docs__btn}
        />
      </div>
    </div>
  );
}

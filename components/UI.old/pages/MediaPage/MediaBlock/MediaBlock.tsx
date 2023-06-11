'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

import { ActualCard } from '@/components/UI.old/core/ActualCard';
import { BigInfoCard } from '@/components/UI.old/core/BigInfoCard';
import { Slider } from '@/components/UI.old/core/Slider';

import classes from './MediaBlock.module.scss';

import { MediaCardData } from '../MediaPageInterfaces';

interface Props {
  title?: string | undefined;
  smallCards?: MediaCardData[] | undefined;
  bigCards?: MediaCardData[] | undefined;
}

export function MediaBlock({ title, smallCards, bigCards }: Props) {
  const { push } = useRouter();
  const smallCardsElements = smallCards?.map((item) => (
    <ActualCard
      key={item.id}
      text={item.title}
      imageUrl={item.imageUrl}
      action={() => push(`/media/${item.id}`)}
    />
  ));
  const bigCardsElements = bigCards?.map((item) => (
    <BigInfoCard
      key={item.id}
      title={item.title}
      img={item.imageUrl}
      tags={item.tags}
    />
  ));
  return (
    <div className={classes.mediaBlock}>
      {!title ? null : (
        <h2 className={classes.mediaBlock__title}>
          {title}
        </h2>
      )}
      {!smallCardsElements ? null : (
        <div className={classes.mediaBlock__smallCards}>
          <Slider elements={smallCardsElements} />
        </div>
      )}
      {!bigCardsElements ? null : (
        <Slider elements={bigCardsElements} />
      )}
    </div>
  );
}

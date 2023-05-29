'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

import { ActualCard } from '../../common/ActualCard';
import { BigInfoCard } from '../../common/BigInfoCard';
import { Slider } from '../../common/Slider';

import classes from './MediaBlock.module.scss';

import ArrowRight from '../arrowRight.svg';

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
      action={() => push(`/media-article/${item.id}`)}
    />
  ));
  const bigCardsElements = bigCards?.map((item) => (
    <BigInfoCard
      key={item.id}
      title={item.title}
      img={item.imageUrl}
      tags={item.tags}
      articleId={item.id}
    />
  ));
  return (
    <div className={classes.mediaBlock}>
      {!title ? null : (
        <h2 className={classes.mediaBlock__title}>
          <span>
            {title}
          </span>
          {/* <img src={arrowRight} alt={title} /> */}
          {/* <ArrowRight /> */}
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

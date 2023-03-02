import React from 'react';
import { MediaBlock } from './MediaBlock';
import classes from './MediaPage.module.scss';
import {
  mediaCardsCountries,
  mediaCardsActual,
  mediaCardsmontenegro,
  mediaCardsAll,
} from '../mockData';

export function MediaPage() {
  return (
    <div className={classes.media__layout}>
      <div className={classes.media}>
        <MediaBlock
          title="Страны"
          // smallCards={mediaCards}
          bigCards={mediaCardsCountries}
        />
        <MediaBlock
          title="Актуальное"
          smallCards={mediaCardsActual}
        />
        <MediaBlock
          title="Черногория"
          bigCards={mediaCardsmontenegro}
        />
        <MediaBlock
          title="Все публикации"
          smallCards={mediaCardsAll}
        />
      </div>
    </div>
  );
}

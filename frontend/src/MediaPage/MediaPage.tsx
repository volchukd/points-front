import React from 'react';
import { MediaBlock } from './MediaBlock';
import classes from './MediaPage.module.scss';
import { mediaCards, actualData } from '../mockData';

export function MediaPage() {
  return (
    <div className={classes.media__layout}>
      <div className={classes.media}>
        <MediaBlock
          title="Страны"
          smallCards={actualData}
          bigCards={mediaCards}
        />
        <MediaBlock
          title="Актуальное"
          smallCards={actualData}
        />
        <MediaBlock
          title="Переезд"
          smallCards={actualData}
          bigCards={mediaCards}
        />
      </div>
    </div>
  );
}

import React from 'react';
import { MediaBlock } from './MediaBlock';
import classes from './MediaPage.module.scss';
import { mediaCards } from '../mockData';

export function MediaPage() {
  return (
    <div className={classes.media__layout}>
      <div className={classes.media}>
        <MediaBlock
          title="Страны"
          smallCards={mediaCards}
          bigCards={mediaCards}
        />
        <MediaBlock
          title="Актуальное"
          smallCards={mediaCards}
        />
        <MediaBlock
          title="Переезд"
          smallCards={mediaCards}
          bigCards={mediaCards}
        />
      </div>
    </div>
  );
}

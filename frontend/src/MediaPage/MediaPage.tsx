import React from 'react';

import arrowRight from './arrowRight.svg';
import classes from './MediaPage.module.scss';
import { Countries } from './Countries';

export function MediaPage() {
  return (
    <div className={classes.media__layout}>

      <div className={classes.media}>

        <div className={classes.media__countries}>

          <h2 className={classes.media__title}>
            <span className={classes.media__title_txt}>
              Страны
            </span>
            <img src={arrowRight} alt="country" />
          </h2>

          <div>
            <Countries />
          </div>

        </div>

        <div className={classes.media__actual}>

          <h2 className={classes.media__title}>
            <span className={classes.media__title_txt}>
              Актуальное
            </span>
            <img src={arrowRight} alt="actual" />
          </h2>

        </div>

        <div className={classes.media__move}>

          <h2 className={classes.media__title}>
            <span className={classes.media__title_txt}>
              Переезд
            </span>
            <img src={arrowRight} alt="relocate" />
          </h2>

        </div>

      </div>

    </div>
  );
}

import React from 'react';

import classes from './CountryCard.module.scss';
import { ProgressBar } from '../common/ProgressBar';
import imgContry from './img.png';
import icons from './icons';
import iconst from '../Footer/Menu/icons';

export function CountryCard() {
  return (
    <div className={classes.card}>
      <div className={classes.card__location}>
        <div className={classes.card__name}>
          <div className={classes.card__country}>Грузия:</div>
          <div className={classes.card__city}>Тбилиси</div>
        </div>
        <div className={classes.card__container}>
          <div className={classes.card__img}>
            <img src={imgContry} alt="ddd" />
          </div>
          <div className={classes.card__wrapper}>
            <div className={classes.card__item}>
              <icons.plane />
              <iconst.media />
              <div className={classes.card__progressbar}>
                <ProgressBar progress={50} />
              </div>
              300 $
            </div>
            <div className={classes.card__item}>
              <icons.apple />
              <iconst.main />
              <div className={classes.card__progressbar}>
                <ProgressBar progress={10} />
              </div>
              340 $
            </div>
            <div className={classes.card__item}>
              <icons.home />
              <div className={classes.card__progressbar}>
                <ProgressBar progress={10} />
              </div>
              1 000 $ / мес
            </div>
            <div className={classes.card__item}>
              <icons.weather />
              <div className={classes.card__progressbar}>
                <ProgressBar progress={10} />
              </div>
              + 28
            </div>
            <div className={classes.card__item}>
              <icons.animals />
              <div className={classes.card__progressbar}>
                <ProgressBar progress={10} />
              </div>
              5/10
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React from 'react';

import classes from './CountryCard.module.scss';
import { ProgressBar } from '../common/ProgressBar';
import imgContry from './img.png';
import iconPlane from './icons/plane.svg';
import iconApple from './icons/apple.svg';
import iconHome from './icons/home.svg';
import iconWeather from './icons/weather.svg';
import iconAnimal from './icons/animal.svg';

export function CountryCard() {
  return (
    <div className={classes.card}>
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
            <img src={iconPlane} alt="plane" />
            <div className={classes.card__progressbar}>
              <ProgressBar progress={50} />
            </div>
            300 $
          </div>
          <div className={classes.card__item}>
            <img src={iconApple} alt="apple" />
            <div className={classes.card__progressbar}>
              <ProgressBar progress={40} />
            </div>
            340 $
          </div>
          <div className={classes.card__item}>
            <img src={iconHome} alt="home" />
            <div className={classes.card__progressbar}>
              <ProgressBar progress={60} />
            </div>
            1 000 $ / мес
          </div>
          <div className={classes.card__item}>
            <img src={iconWeather} alt="weather" />
            <div className={classes.card__progressbar}>
              <ProgressBar progress={30} />
            </div>
            + 28
          </div>
          <div className={classes.card__item}>
            <img src={iconAnimal} alt="animal" />
            <div className={classes.card__progressbar}>
              <ProgressBar progress={50} />
            </div>
            5/10
          </div>
        </div>
      </div>
    </div>
  );
}

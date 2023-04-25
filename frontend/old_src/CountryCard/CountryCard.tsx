import React from 'react';
// import { useNavigate } from 'react-router-dom';

import classes from './CountryCard.module.scss';
import { ProgressBar } from '../common/ProgressBar';
import iconPlane from './icons/plane.svg';
import iconApple from './icons/apple.svg';
import iconHome from './icons/home.svg';
import iconWeather from './icons/weather.svg';
import iconAnimal from './icons/animal.svg';

interface Props {
  countryName: string,
  countryEnglishName: string,
  townName: string,
  imageUrl: string,
  parameters: {
    flightCost: number,
    foodCost: number,
    flatCost: number,
    weather: string,
    pet: number,
  },
}

export function CountryCard({
  countryName, countryEnglishName, townName, imageUrl, parameters,
}: Props) {
  // const navigate = useNavigate();
  return (
    <button
      className={classes.card}
      type="button"
    // onClick={() => navigate(`/country/${countryEnglishName}`)}
    >
      <div className={classes.card__name}>
        <div className={classes.card__country}>{`${townName}:`}</div>
        <div className={classes.card__city}>{countryName}</div>
      </div>
      <div className={classes.card__container}>
        <div className={classes.card__img}>
          <img src={imageUrl} alt="ddd" />
        </div>
        <div className={classes.card__wrapper}>
          <div className={classes.card__item}>
            <img src={iconPlane} alt="plane" />
            <div className={classes.card__progressbar}>
              <ProgressBar progress={50} />
            </div>
            {`${parameters.flightCost} $`}
          </div>
          <div className={classes.card__item}>
            <img src={iconApple} alt="apple" />
            <div className={classes.card__progressbar}>
              <ProgressBar progress={40} />
            </div>
            {`${parameters.foodCost} $`}
          </div>
          <div className={classes.card__item}>
            <img src={iconHome} alt="home" />
            <div className={classes.card__progressbar}>
              <ProgressBar progress={60} />
            </div>
            {`${parameters.flatCost} $ / мес`}
          </div>
          <div className={classes.card__item}>
            <img src={iconWeather} alt="weather" />
            <div className={classes.card__progressbar}>
              <ProgressBar progress={30} />
            </div>
            {parameters.weather}
          </div>
          <div className={classes.card__item}>
            <img src={iconAnimal} alt="animal" />
            <div className={classes.card__progressbar}>
              <ProgressBar progress={50} />
            </div>
            {parameters.pet}
          </div>
        </div>
      </div>
    </button>
  );
}

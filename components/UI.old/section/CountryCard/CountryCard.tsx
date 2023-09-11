'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';

import { ProgressBar } from '../../core/ProgressBar';

import IconAnimal from './icons/animal.svg';
import IconApple from './icons/apple.svg';
import IconHome from './icons/home.svg';
import IconPlane from './icons/plane.svg';
import IconWeather from './icons/weather.svg';

import classes from './CountryCard.module.scss';

interface Props {
  countryName: string;
  countryEnglishName: string;
  townName: string;
  imageUrl: string;
  parameters: {
    flightCost: number;
    foodCost: number;
    flatCost: number;
    weather: string;
    pet: number;
  };
}

export function CountryCard({
  countryName,
  countryEnglishName,
  townName,
  imageUrl,
  parameters,
}: Props) {
  const router = useRouter();
  return (
    <button
      className={classes.card}
      type="button"
      onClick={() => router.push(`/country/${countryEnglishName}`)}
    >
      <div className={classes.card__name}>
        <div className={classes.card__country}>{`${townName}:`}</div>
        <div className={classes.card__city}>{countryName}</div>
      </div>
      <div className={classes.card__container}>
        <div className={classes.card__img}>
          <Image src={imageUrl} alt={countryName} width={200} height={200} />
        </div>
        <div className={classes.card__wrapper}>
          <div className={classes.card__item}>
            <IconPlane />
            <div className={classes.card__progressbar}>
              <ProgressBar progress={50} />
            </div>
            {`${parameters.flightCost} $`}
          </div>
          <div className={classes.card__item}>
            <IconApple />
            <div className={classes.card__progressbar}>
              <ProgressBar progress={40} />
            </div>
            {`${parameters.foodCost} $`}
          </div>
          <div className={classes.card__item}>
            <IconHome />
            <div className={classes.card__progressbar}>
              <ProgressBar progress={60} />
            </div>
            {`${parameters.flatCost} $ / мес`}
          </div>
          <div className={classes.card__item}>
            <IconWeather />
            <div className={classes.card__progressbar}>
              <ProgressBar progress={30} />
            </div>
            {parameters.weather}
          </div>
          <div className={classes.card__item}>
            <IconAnimal />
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

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Header } from '../Header/Header';
import { Radio } from '../../common/Radio/Radio';
import { ActionButton, ActionButtonVariants, ActionButtonSizes } from '../../common/ActionButton';

import classes from './CountryPage.module.scss';

import { countriesData } from '../../mockData';

interface countryData {
  id: string;
  imageUrl: string;
  name: string;
  title: string;
  content: (React.ReactNode | string)[];
}

export function CountryPage() {
  const [data, setData] = useState<countryData | undefined | null>(null);
  const [tab, setTab] = useState<string>('about');
  const { countryName } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    setData(countriesData.find(({ name }) => name === countryName)); // тут потом запрос на сервер
  }, []);
  return !data ? null : (
    <div className={classes.country}>
      <Header text={data.title} />
      <div className={classes.country__thumbnail}>
        <img src={data.imageUrl} alt="county thumbnail" />
      </div>
      <div className={classes.country__content}>
        <div className={classes.country__nav}>
          <Radio
            key="about"
            id="about"
            name="tab"
            value="about"
            checked={tab === 'about'}
            className={classes.country__navBtn}
            onChange={setTab}
            text="О стране"
          />
          <Radio
            key="quest"
            id="quest"
            name="tab"
            value="quest"
            checked={tab === 'quest'}
            className={classes.country__navBtn}
            onChange={setTab}
            text="Квест"
          />
        </div>
        {tab !== 'about' ? null : (
          <div className={classes.country__info}>
            {data.content.map((text) => (
              <span className={classes.country__text}>
                {text}
              </span>
            ))}
          </div>
        )}
        <ActionButton
          text="Начать"
          size={ActionButtonSizes.sm}
          variant={ActionButtonVariants.primary}
          className={classes.country__btn}
          onClick={() => {
            if (countryName) {
              localStorage.setItem('countryName', countryName);
              navigate('/quests');
            }
          }}
        />
      </div>
    </div>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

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

export function CountryPage({ params }: any) {
  const router = useRouter();
  const { slug } = params;
  const [data, setData] = useState<countryData | undefined | null>(null);
  const [tab, setTab] = useState<string>('about');


  useEffect(() => {
    setData(countriesData.find(({ name }) => name === slug)); // тут потом запрос на сервер
  }, []);

  return !data ? null : (
    <div className={classes.country}>
      <Header text={data.title} />
      <div className={classes.country__thumbnail}>
        <img src={data.imageUrl?.src} alt="county thumbnail" />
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
        </div>
        {tab !== 'about' ? null : (
          <div className={classes.country__info}>
            {data.content.map((text, index) => (
              <span key={index} className={classes.country__text}>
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
            if (slug) {
              typeof localStorage !== 'undefined' ? localStorage.setItem('countryName', slug as string) : null;
              router.push('/quests');
            }
          }}
        />
      </div>
    </div>
  );
}

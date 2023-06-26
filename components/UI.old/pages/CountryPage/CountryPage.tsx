'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { useState, useEffect } from 'react';

import { countriesData } from '@/common/mockData';

import { Header } from '../../composite/Header';
import {
  ActionButton,
  ActionButtonVariants,
  ActionButtonSizes,
} from '../../core/ActionButton';
import { Radio } from '../../core/Radio';

import classes from './CountryPage.module.scss';

interface CountryData {
  id: string;
  imageUrl: string;
  name: string;
  title: string;
  content: (React.ReactNode | string)[];
}

interface Props {
  slug: string;
}

export function CountryPage({ slug }: Props) {
  const router = useRouter();
  const [data, setData] = useState<CountryData | undefined | null>(null);
  const [tab, setTab] = useState<string>('about');

  useEffect(() => {
    setData(countriesData.find(({ name }) => name === slug)); // тут потом запрос на сервер
  }, []);

  return !data ? null : (
    <div className={classes.country}>
      <Header text={data.title} />
      <div className={classes.country__thumbnail}>
        <Image src={data.imageUrl} alt={data.title} width={800} height={800} />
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
              // eslint-disable-next-line react/no-array-index-key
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
            if (slug && localStorage) {
              localStorage.setItem('countryName', slug);
              router.push('/quest');
            }
          }}
        />
      </div>
    </div>
  );
}

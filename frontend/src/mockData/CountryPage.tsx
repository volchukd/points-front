import React from 'react';
import imageUrl from './images/montenegro.jpg';

export const countriesData: {
  id: string,
  imageUrl: string,
  name: string,
  title: string,
  content: (string | React.ReactNode)[]
}[] = [
  {
    id: '1upxpnCGcQtE5nfGxVwCn',
    imageUrl,
    name: 'montenegro',
    title: 'Черногория',
    content: [
      'Небольшое государство на западе Балканского полуострова, европейская страна на берегу Адриатического моря, на две трети состоящая из гор.',
      'Уютные города с медленным темпом жизни, близость природы, балканский колорит, мягкий климат и довольно простые правила легализации.',
      'Язык — черногорский. ',
      <span>
        Стоимость жизни
        <b> ~ 1000-1200€ в месяц </b>
        на человека с учётом аренды жилья.
      </span>,
    ],
  },
];

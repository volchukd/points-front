import { shuffle } from 'radash';

import img from './images/allImage.jpg';
import montenegro from './images/media/montenegro.jpg';
import turkey from './images/media/turkey.png';
import kazakhstan from './images/media/kazakhstan.png';
import nalog from './images/media/nalog.png';
import pmg from './images/media/pmg.png';
import residents from './images/media/residence.png';
import notif from './images/media/notif.png';
import documents from './images/media/documents.png';
import road from './images/media/road.png';
import cat from './images/media/cat.png';
import ligaliz from './images/media/ligalize.png';

type MediaCardData = {
  id: string,
  title: string,
  imageUrl: string,
  tags: string[],
  text: string,
  author: string,
  date: string,
  hasImage: boolean,
}

export const mediaCards: MediaCardData[] = [
  // Countries [0, 1, 2]
  {
    id: 'montenegro',
    title: 'Черногория по&nbsp;пунктам',
    imageUrl: montenegro,
    tags: ['Переезд', 'Черногория', ''],
    text: ''
      + '<a href="/media-article/af6812f9-ee6d-4325-8be4-e038c6719b9b">Документы для въезда и правила</a>'
      + '<a href="/media-article/142e1a06-3a00-4725-ad8d-585a6794cfd4">Как въехать</a>'
      + '<a href="/media-article/ffa50a72-0820-4c5a-8dc8-da5643985757">Переезд с питомцем</a>'
      + '<a href="/media-article/02b38864-e0e2-476a-8a7d-920bfca57ae6">Легализация</a>'
      + '<a href="/media-article/9b3d3e4d-56f3-43fa-bfb7-169f088c81b2">Мобильная связь и интернет</a>'
      + '<a href="/media-article/b745ef2c-4c8b-4001-919f-34d9196cace5">Финансы</a>'
      + '<a href="/media-article/16d17066-9a5a-4a1a-b37a-939066e2a13f">Медицина</a>'
      + '<a href="/media-article/b8558944-cdc9-4f2a-a8d3-40a95ac71d32">Стоимость жизни</a>'
      + '<a href="/media-article/2798f1c8-dcfd-430b-9060-52a2b8044ffd">Детские сады</a>'
      + '<a href="/media-article/23a77278-37e5-4658-bc18-96cce285f6c2">Школы</a>'
      + '',
    author: '@pointsmedia',
    date: '1.3.2023',
    hasImage: true,
  },
  {
    id: 'turkey',
    title: 'Турция по&nbsp;пунктам',
    imageUrl: turkey,
    tags: ['Переезд', 'Турция', ''],
    text: '<a href="/media-article/montenegro">Документы для въезда и правила</a>'
      + '<a href="/media-article/montenegro">Как въехать</a>'
      + '<a href="/media-article/montenegro">Переезд с питомцем</a>'
      + '<a href="/media-article/montenegro">Легализация</a>'
      + '<a href="/media-article/montenegro">Мобильная связь и интернет</a>'
      + '<a href="/media-article/montenegro">Финансы</a>'
      + '<a href="/media-article/montenegro">Медицина</a>'
      + '<a href="/media-article/montenegro">Стоимость жизни</a>',
    author: '@pointsmedia',
    date: '1.3.2023',
    hasImage: true,
  },
  {
    id: 'kazakhstan',
    title: 'Казахстан по&nbsp;пунктам',
    imageUrl: kazakhstan,
    tags: ['Переезд', 'Казахстан', ''],
    text: '<a href="/media-article/montenegro">Документы для въезда и правила</a>'
      + '<a href="/media-article/montenegro">Как въехать</a>'
      + '<a href="/media-article/montenegro">Переезд с питомцем</a>'
      + '<a href="/media-article/montenegro">Легализация</a>'
      + '<a href="/media-article/montenegro">Мобильная связь и интернет</a>'
      + '<a href="/media-article/montenegro">Финансы</a>'
      + '<a href="/media-article/montenegro">Медицина</a>'
      + '<a href="/media-article/montenegro">Стоимость жизни</a>',
    author: '@pointsmedia',
    date: '1.3.2023',
    hasImage: true,
  },
  // Actual [3, 4, 5, 6]
  {
    id: 'd82d8406-3e8e-44d0-baf4-1e1ffef6c49e',
    title: '(Не)резидентство: налоговые отношения релоканта с РФ',
    imageUrl: nalog,
    tags: ['Актуальное', 'Налоги'],
    text: ''
      + '',
    author: '@pointsmedia',
    date: '1.3.2023',
    hasImage: true,
  },
  {
    id: '7629a5b7-9240-4984-b4de-1b5bda057764',
    title: 'РВП, ВНЖ, ПМЖ: как отличить одно от другого',
    imageUrl: pmg,
    tags: ['Актуальное', 'Документы'],
    text: ''
      + '',
    author: '@pointsmedia',
    date: '1.3.2023',
    hasImage: true,
  },
  {
    id: '94306b43-5207-406e-8d55-389abdd19909',
    title: 'Второе vs. двойное гражданство',
    imageUrl: residents,
    tags: ['Актуальное', 'Документы'],
    text: ''
      + '',
    author: '@pointsmedia',
    date: '1.3.2023',
    hasImage: true,
  },
  {
    id: '1a70bcaf-45cd-4c45-82f1-105ce0b45bda',
    title: 'Как уведомить РФ о получении ВНЖ и зачем это делать',
    imageUrl: notif,
    tags: ['Актуальное', 'Документы'],
    text: ''
      + '',
    author: '@pointsmedia',
    date: '1.3.2023',
    hasImage: true,
  },
  // Points Montenegro [7, 8, 9, 10, 11, 12, 13, 14, 15, 16]
  {
    id: 'af6812f9-ee6d-4325-8be4-e038c6719b9b',
    title: 'Документы для въезда и правила',
    imageUrl: documents,
    tags: ['Черногория', 'Документы'],
    text: ''
      + '<p>Граждане РФ могут пребывать в Черногории до 30 дней с действующим загранпаспортом, без визы.</p>'
      + '<p>Как пройдёт 30 дней, нужно выехать из страны (например, в соседнюю Сербию или Боснию и Герцеговину) и вернуться снова — тогда счётчик обнулится. Или получить туристическую визу: за ней нужно обращаться в посольство Черногории.</p>'
      + '<p>После въезда в страну нужно в течение суток зарегистрироваться в бюро туристической информации (нужен адрес отеля/квартиры + ФИО его владельца) и заплатить туристический налог (примерно евро за сутки). Нарушение этого правила приводит к неизбежному штрафу при попытке выехать из Черногории (у пограничников есть база регистрации).</p>'
      + '<p>Ввозить в Черногорию без декларации разрешено не более 10000€ на человека или на семью. Партнёры не в браке могут ввести на двоих без декларирования 20000€, в браке — только 10000€.</p>'
      + '',
    author: '@pointsmedia',
    date: '1.3.2023',
    hasImage: true,
  },
  {
    id: '142e1a06-3a00-4725-ad8d-585a6794cfd4',
    title: 'Как въехать',
    imageUrl: road,
    tags: ['Черногория', 'Дорога'],
    text: ''
      + '<h6>Самолётом:</h6>'
      + '<p>Прямого авиасообщения у РФ с Черногорией нет, страна небольшая, в ней всего два аэропорта — в Подгорице и в Тивате.<br>'
      + 'Маршруты с удобными пересадками:<br>'
      + 'Москва-Стамбул-Подгорица/Тиват<br>'
      + 'Москва-Белград-Подгорица/Тиват<br>'
      + 'Из Белграда также можно доехать до Черногории на поезде.</p>'
      + '<h6>На машине:</h6>'
      + '<p>Сейчас возможно переехать из России в Черногорию на автомобиле по маршруту Россия-Грузия-Турция-Болгария-Сербия-Черногория. Такой путь проехали ребята из команды POINTS, мы рассказывали об этом подробно в нашем Telegram-канале.</p'
      + '',
    author: '@pointsmedia',
    date: '1.3.2023',
    hasImage: true,
  },
  {
    id: 'ffa50a72-0820-4c5a-8dc8-da5643985757',
    title: 'Переезд с питомцем',
    imageUrl: cat,
    tags: ['Черногория'],
    text: ''
      + ''
      + '',
    author: '@pointsmedia',
    date: '1.3.2023',
    hasImage: true,
  },
  {
    id: '02b38864-e0e2-476a-8a7d-920bfca57ae6',
    title: 'Легализация',
    imageUrl: ligaliz,
    tags: ['Черногория'],
    text: ''
      + ''
      + '',
    author: '@pointsmedia',
    date: '1.3.2023',
    hasImage: true,
  },
  {
    id: '9b3d3e4d-56f3-43fa-bfb7-169f088c81b2',
    title: 'Мобильная связь и интернет',
    imageUrl: img,
    tags: ['Черногория'],
    text: ''
      + ''
      + '',
    author: '@pointsmedia',
    date: '1.3.2023',
    hasImage: true,
  },
  {
    id: 'b745ef2c-4c8b-4001-919f-34d9196cace5',
    title: 'Финансы',
    imageUrl: img,
    tags: ['Черногория'],
    text: ''
      + ''
      + '',
    author: '@pointsmedia',
    date: '1.3.2023',
    hasImage: true,
  },
  {
    id: '16d17066-9a5a-4a1a-b37a-939066e2a13f',
    title: 'Медицина',
    imageUrl: img,
    tags: ['Черногория'],
    text: ''
      + ''
      + '',
    author: '@pointsmedia',
    date: '1.3.2023',
    hasImage: true,
  },
  {
    id: 'b8558944-cdc9-4f2a-a8d3-40a95ac71d32',
    title: 'Стоимость жизни',
    imageUrl: img,
    tags: ['Черногория'],
    text: ''
      + ''
      + '',
    author: '@pointsmedia',
    date: '1.3.2023',
    hasImage: true,
  },
  {
    id: '2798f1c8-dcfd-430b-9060-52a2b8044ffd',
    title: 'Детские сады',
    imageUrl: img,
    tags: ['Черногория'],
    text: ''
      + ''
      + '',
    author: '@pointsmedia',
    date: '1.3.2023',
    hasImage: true,
  },
  {
    id: '23a77278-37e5-4658-bc18-96cce285f6c2',
    title: 'Школы',
    imageUrl: img,
    tags: ['Черногория'],
    text: ''
      + ''
      + '',
    author: '@pointsmedia',
    date: '1.3.2023',
    hasImage: true,
  },
];

export const mediaCardsCountries: MediaCardData[] = [
  mediaCards[0],
  mediaCards[1],
  mediaCards[2],
];

export const mediaCardsActual: MediaCardData[] = [
  mediaCards[3],
  mediaCards[4],
  mediaCards[5],
  mediaCards[6],
];

export const mediaCardsmontenegro: MediaCardData[] = [
  mediaCards[7],
  mediaCards[8],
  mediaCards[9],
  mediaCards[10],
  mediaCards[11],
  mediaCards[12],
  mediaCards[13],
  mediaCards[14],
  mediaCards[15],
  mediaCards[16],
];

export const mediaCardsAll: MediaCardData[] = shuffle(mediaCards);

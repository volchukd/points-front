import type { ILinkData } from './types';

export const links: ILinkData[] = [
  {
    label: 'Главная',
    iconName: 'home',
    href: '/main',
  },
  {
    label: 'Услуги',
    iconName: 'shop',
    href: '/main/service',
  },
  {
    label: 'Квесты',
    iconName: 'checklist',
    href: '/main/quest',
  },
  {
    label: 'Медиа',
    iconName: 'media',
    href: '/main/media',
  },
  {
    label: 'Профиль',
    iconName: 'person',
    href: '/main/profile',
  },
];

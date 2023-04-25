import Icon from './icons';

export enum MainMenuName {
  MAIN = 'main',
  SERVICES = 'services',
  QUESTS = 'quests',
  MEDIA = 'media',
  PROFILE = 'profile'
};

export const MainMenuRouter = {
  [MainMenuName.MAIN]: '/',
  [MainMenuName.SERVICES]: '/services',
  [MainMenuName.QUESTS]: '/quests',
  [MainMenuName.MEDIA]: '/media',
  [MainMenuName.PROFILE]: '/profile'
};

export const mainMenu = {
  [MainMenuName.MAIN]: {
    to: MainMenuRouter[MainMenuName.MAIN],
    label: 'Главная',
    Icon: Icon[MainMenuName.MAIN]
  },
  [MainMenuName.SERVICES]: {
    to: MainMenuRouter[MainMenuName.SERVICES],
    label: 'Страны',
    Icon: Icon[MainMenuName.SERVICES]
  },
  [MainMenuName.QUESTS]: {
    to: MainMenuRouter[MainMenuName.QUESTS],
    label: 'Квесты',
    Icon: Icon[MainMenuName.QUESTS]
  },
  [MainMenuName.MEDIA]: {
    to: MainMenuRouter[MainMenuName.MEDIA],
    label: 'Медиа',
    Icon: Icon[MainMenuName.MEDIA]
  },
  [MainMenuName.PROFILE]: {
    to: MainMenuRouter[MainMenuName.PROFILE],
    label: 'Профиль',
    Icon: Icon[MainMenuName.PROFILE]
  }
};
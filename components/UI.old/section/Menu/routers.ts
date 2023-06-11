import Icon from './icons';

export enum MainMenuName {
  MAIN = 'main',
  SERVICE = 'service',
  QUEST = 'quest',
  MEDIA = 'media',
  PROFILE = 'profile',
}

export const MainMenuRouter = {
  [MainMenuName.MAIN]: '/',
  [MainMenuName.SERVICE]: '/service',
  [MainMenuName.QUEST]: '/quest',
  [MainMenuName.MEDIA]: '/media',
  [MainMenuName.PROFILE]: '/profile',
};

export const mainMenu = {
  [MainMenuName.MAIN]: {
    to: MainMenuRouter[MainMenuName.MAIN],
    label: 'Главная',
    Icon: Icon[MainMenuName.MAIN],
  },
  [MainMenuName.SERVICE]: {
    to: MainMenuRouter[MainMenuName.SERVICE],
    label: 'Страны',
    Icon: Icon[MainMenuName.SERVICE],
  },
  [MainMenuName.QUEST]: {
    to: MainMenuRouter[MainMenuName.QUEST],
    label: 'Квесты',
    Icon: Icon[MainMenuName.QUEST],
  },
  [MainMenuName.MEDIA]: {
    to: MainMenuRouter[MainMenuName.MEDIA],
    label: 'Медиа',
    Icon: Icon[MainMenuName.MEDIA],
  },
  [MainMenuName.PROFILE]: {
    to: MainMenuRouter[MainMenuName.PROFILE],
    label: 'Профиль',
    Icon: Icon[MainMenuName.PROFILE],
  },
};

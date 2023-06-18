# Общие требования/правила по ведению проекта
## Структура проекта

- `common`  -> Папка для переиспользуемых типов, конфигов, настроек
  - `api`   -> Место для храннения настроек api
  - `types` -> Общие типы
  - `utils` -> Переиспользуемые настройки, полифилы и т.д.
  - `hooks` -> Общие хуки
- `components` -> Тут храним все компоненты
  - ... -> Возможны еще папки
  - `UI` -> Папка в которой храняться компоненты по уровням
    - `core` -> Кнопки, инпуты, чекбоксы и т.д.
    - `composite`  -> Компоненты состоящие из атомарных компонентов
    - `section`  -> Компоненты состоящие из молекул
- `app`   -> Папка со страницами сайта
  - `[page]` -> страницы [сайта](https://nextjs.org/docs/app/building-your-application/routing)
  - `page.tsx` -> корневая страница
  - `layout.tsx` -> корневой layout
- `styles`  -> Глобальные стили
- ...
- `old_src` -> предыдущая реализация проекта // TODO: удалить после переноса

## Папка компонента components/UI/...

- `[ComponentNameFolder]` - Название компонента, например, Button
  - `index.tsx` -> template компоненты
  - `[ComponentName].module.scss` -> файл ститлей, например, Button.module.scss
  - `[ComponentName].types.ts` -> типы компонента Button.types.ts
  - `hooks` -> папка с хуками/behaviour
    - `use[ComponentName][params].ts` -> кастомный хук, например, useButton.ts / useButtonArea.ts
  - `[ComponentName].stories.tsx` -> подключаем компонент к [storybook](https://storybook.js.org/docs/react/get-started/why-storybook) (Button.stories.tsx)

>### Пример

```
  Button
    - index.tsx | Button.tsx
    - Button.module.scss
    - Button.types.ts
    - Button.stories.ts
    - hooks
      - useButton.ts
      - useButtonArea.ts
```

## Правила именования типов

  > - interface |  `I[NameInCamelCaseOrSimpleName]`, например, `IResponseUser` | `IUser`
  > - type |  `[NameInCamelCaseOrSimpleName]`, например, `ResponseUser` | `User`
  > - enum |  `[NameInCamelCaseOrSimpleName]Enum`, например, `ResponseUserEnum` | `UserEnum`

## Полезные ссылки

- [Документация next.js](https://nextjs.org/docs)
- [Документация StoryBook](https://storybook.js.org/docs/react/get-started/why-storybook)
- Atomic Design
   - [Ссылка1](https://dev.to/adancarrasco/scaling-atomic-design-with-react-oo9)
   - [Ссылка2](https://paulonteri.com/thoughts/atomic-design-react)
   - [Ссылка3](https://andela.com/insights/structuring-your-react-application-atomic-design-principles/)
   - [Ссылка4](https://blog.logrocket.com/applying-atomic-design-next-js-project/)
- SSR
  - [Ссылка1](https://habr.com/ru/articles/551948/)
  - [Ссылка2](https://habr.com/ru/companies/alfa/articles/725626/)
  - [Ссылка2](https://habr.com/ru/articles/588468/)

  ## Git

  Управление ветками осуществляется по методике [`git-flow`](http://danielkummer.github.io/git-flow-cheatsheet/index.ru_RU.html)

  ### Именование веток

  > feat/<номер тикета> - ветка с разработкой нового/доработкой старого функционала
  > fix/<номер тикета> - ветка с исправлением существующего дефекта
  > hotfix/<номер тикета> - хотфикс к релизу
  > revert/<номер тикета> - откат изменений

  >#### Пример

  ```
    feat/MD-3-profile
    feat/MD-8
    fix/MD-15-footer
  ```

  ### Общие правила по формату коммита
  ```
  <type>(<area>):<номер тикета> <сообщение коммита>
  или
  <type>:<номер тикета> <сообщение коммита>
  ```
  Где `<type>` тип изменения в коммите соответствующий списку:
    - feat - для фич
    - fix - для исправлений
    - revert - для отката изменений

  `<area>` - название блока, части проекта или компонента в котором проводились работы (можно опустить)

  >#### Пример

  ```
    feat(Profile): MD-3 add fields validation
    fix(Profile): MD-3 fix RegEx for validation fields
    feat(Button): MD-3 add type "primary"
  ```
    [Соглашение о коммитах](https://www.conventionalcommits.org/ru/v1.0.0/)
## Роутинг

### Структура файлов и папок:

- app/
  - `page.tsx = '/'`
  - country
    - `page.tsx = '/country'`
    - [slug]
      - `page.tsx = '/country/:slug'`
  - quest
    - `page.tsx = '/quest'`
    - [questId]
      - `page.tsx = '/quest/:questId'`
    - [subQuestId]
      - `page.tsx = '/quest/:questId/:subQuestId'`
  - profile
    - `page.tsx = '/profile'`
  - auth
    - `page.tsx = '/auth'`
  - register
    - `page.tsx = '/register'`

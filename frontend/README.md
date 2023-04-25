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
    - `atoms/core` -> Кнопки, инпуты, чекбоксы и т.д.
    - `molecules`  -> Компоненты состоящие из атомарных компонентов
    - `organisms`  -> Компоненты состоящие из молекул
- `pages`   -> Папка со страницами сайта
  - `api` -> моки, можно удалить!!!
  - `_app.tsx` -> Корень проекта
  - `_document.tsx` - структура html
  - `[page]` -> страницы [сайта](https://nextjs.org/docs/routing/introduction)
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
    - index.tsx
    - Button.module.scss
    - Button.types.ts
    - Button.stories.tsx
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



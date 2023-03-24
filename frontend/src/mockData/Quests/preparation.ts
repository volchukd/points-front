export const preparation: {
  id: string,
  title: string,
  cards: {
    description: string,
    id: string,
    subquest?: {
        id: string,
        description: string,
    }[]
  }[]
} = {
  id: 'a78fds9',
  title: 'Подготовка',
  cards: [
    {
      id: 'dsfkdslgk',
      description: 'Подготовка документов к переезду',
      subquest: [
        {
          id: 'fhwejhfiuwehuifahnuae',
          description: 'Cправка о несудимости ',
        },
        {
          id: 'fhejhfiuwefgsfdge',
          description: 'Диплом из ВУЗа',
        },
        {
          id: 'sdfgsdffdsgdffdgs',
          description: 'Документы из ЗАГСа',
        },
        {
          id: 'hgjghjghfjghfjhgfj',
          description: 'Доверенность на родственников',
        },
        {
          id: '67ur67u67u76ur6',
          description: 'Шенгенская виза',
        },
      ],
    },
    {
      id: 'dfjsadklfjkds',
      description: 'Подготовка питомца к переезду',
    },
  ],
};

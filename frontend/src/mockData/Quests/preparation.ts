export const preparation: {
  id: string,
  title: string,
  cards: {
    description: string,
    id: string,
    subquest?: {
      id: string,
      description: string,
      done: boolean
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
          done: false,
        },
        {
          id: 'fhejhfiuwefgsfdge',
          description: 'Диплом из ВУЗа',
          done: false,
        },
        {
          id: 'sdfgsdffdsgdffdgs',
          description: 'Документы из ЗАГСа',
          done: false,
        },
        {
          id: 'hgjghjghfjghfjhgfj',
          description: 'Доверенность на родственников',
          done: false,
        },
        {
          id: '67ur67u67u76ur6',
          description: 'Шенгенская виза',
          done: false,
        },
      ],
    },
    {
      id: 'dfjsadklfjkds',
      description: 'Подготовка питомца к переезду',
    },
  ],
};

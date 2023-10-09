import { ICountryCardInfo } from '@/common/types';
import { IResidencePermitInfo } from '@/common/types/country';
import { IFormQuestion, EFieldType } from '@/common/types/formTypes';
import kazakhstan from '@/public/images/media/kazakhstan.png';

export enum EOnBoardingNavLinks {
  chooseCountry = 'country',
  chooseResidencePermit = 'residence',
  questions = 'questions',
}

export const nestedFormQuestionsArr: IFormQuestion[] = [
  {
    id: 'exampleForm',
    title: 'C кем вы переезжаете?',

    answers: [
      {
        id: 'parent2',
        label: 'Один',
        name: 'withWho',
        type: EFieldType.radio,

        required: true,

        params: {
          id: '2asfkjjdlksjf3',
          stringValue: 'alone',
          label: 'label',
          name: 'name',
          checked: false,
        },
      },
      {
        id: 'parent1',
        label: 'С близкими и/или знакомыми',
        name: 'withWho',
        type: EFieldType.radio,

        required: true,

        params: {
          id: '23',
          stringValue: 'family and friends',
          label: 'label',
          name: 'name',
          checked: false,
        },
        childrenFields: [
          {
            id: 'partner',
            label: 'Супруг(а)',
            name: 'partner',
            type: EFieldType.checkbox,
            params: {
              id: 'dsjfkjsdlkf',
              label: '',
              name: 'partner',
              stringValue: 'withPartner',
            },
          },
          {
            id: 'children',
            label: 'Дети',
            name: 'children',
            type: EFieldType.counter,
            params: {
              id: '48uwqoi94',
              label: 'label',
              name: 'name',
              numberValue: 0,
              min: 0,
              max: 200,
            },
          },
          {
            id: 'parents',
            label: 'Родители',
            name: 'parents',
            type: EFieldType.counter,
            params: {
              id: '443i923894',
              label: 'label',
              name: 'parents',
              numberValue: 0,
              min: 0,
              max: 200,
            },
          },
          {
            id: 'friends',
            label: 'Друзья',
            name: 'friends',
            type: EFieldType.counter,
            params: {
              id: '9230129',
              label: 'label',
              name: 'friends',
              numberValue: 0,
              min: 0,
              max: 200,
            },
          },
        ],
      },
      {
        id: 'parent2213',
        label: 'С коммерческой компанией (владелец)',
        name: 'withWho',
        type: EFieldType.radio,

        required: true,

        params: {
          id: '2dssdf3',
          stringValue: 'company',
          label: 'label',
          name: 'name',
          checked: false,
        },
      },
      {
        id: 'par213ent2',
        label: 'У меня другой случай',
        name: 'withWho',
        type: EFieldType.radio,

        required: true,

        params: {
          id: '21233',
          stringValue: 'other',
          label: 'label',
          name: 'name',
          checked: false,
        },

        childrenFields: [
          {
            id: 'kdjskfjlskjfdkl',
            label: '',
            name: 'anotherNotation',
            type: EFieldType.textarea,

            required: true,
            params: {
              id: 'dmjsflksjd',
              label: 'Описание вашего случая',
              name: 'textarea',
              stringValue: '',
            },
          },
        ],
      },
    ],
  },
  // {
  //   id: 'exampleForm',
  //   title: 'У вас есть родственники в Черногории ?',
  //
  //   answers: [
  //     {
  //       id: 'hasRelatives',
  //       label: 'Да',
  //       name: 'relatives',
  //       type: EFieldType.radio,
  //
  //       params: {
  //         id: 'dnasfjasdnkjf',
  //         stringValue: 'hasRelatives',
  //         label: '',
  //         name: '',
  //         checked: false,
  //       },
  //
  //       childrenFields: [],
  //     },
  //     {
  //       id: 'hasNoRelatives',
  //       label: 'Нет',
  //       name: 'relatives',
  //       type: EFieldType.radio,
  //
  //       params: {
  //         id: 'lgdpkgokdfm',
  //         stringValue: 'hasNoRelatives',
  //         label: '',
  //         name: '',
  //         checked: false,
  //       },
  //
  //       childrenFields: [],
  //     },
  //     ]
  // },
];

export const countriesInfo: ICountryCardInfo[] = [
  {
    id: 'montenegro',
    country: 'Черногория',
    rent: 700,
    food: 600,
    weather: '+7/+27',
    img: kazakhstan.src,
  },
  {
    id: 'turkey',
    country: 'Турция',
    rent: 700,
    food: 600,
    weather: '+7/+27',
    img: kazakhstan.src,
  },
  {
    id: 'kazakhstan',
    country: 'Казахстан',
    rent: 700,
    food: 600,
    weather: '+7/+27',
    img: kazakhstan.src,
  },
];

export const residencePermitInfo: IResidencePermitInfo[] = [
  {
    id: 'digital',
    title: 'Для цифровых качевников',
    description: 'Для тех, кто планирует открывать бизнес в новой стране',
    params: [
      {
        description: 'От $1400',
      },
      {
        description: '1 - 2 мес',
      },
      {
        description: 'Удаленный доход от $1200',
      },
      {
        description: 'полный пакет документов',
        icon: '💼',
      },
      {
        description: 'все инстанции',
        icon: '🏢',
      },
      {
        description: 'откроем фирму',
        icon: '📝',
      },
      {
        description: 'откроем счет в банке',
        icon: '💸',
      },
      {
        description: 'подадим документы на ВНЖ',
        icon: '🏡',
      },
      {
        description: 'свяжем с проверенным бухгалтером',
        icon: '🧑‍💼',
      },
      {
        description: 'будем с вами рядом, если возникнут вопросы',
        icon: '📱',
      },
    ],
  },
  {
    id: 'doo',
    title: 'Для тех, кто хочет открыть компанию',
    description: 'Для тех, кто планирует открывать бизнес в новой стране',
    params: [
      {
        description: 'От $1400',
      },
      {
        description: '1 - 2 мес',
      },
      {
        description: 'Удаленный доход от $1200',
      },
      {
        description: 'полный пакет документов',
        icon: '💼',
      },
      {
        description: 'все инстанции',
        icon: '🏢',
      },
      {
        description: 'откроем фирму',
        icon: '📝',
      },
      {
        description: 'откроем счет в банке',
        icon: '💸',
      },
      {
        description: 'подадим документы на ВНЖ',
        icon: '🏡',
      },
      {
        description: 'свяжем с проверенным бухгалтером',
        icon: '🧑‍💼',
      },
      {
        description: 'будем с вами рядом, если возникнут вопросы',
        icon: '📱',
      },
    ],
  },
];

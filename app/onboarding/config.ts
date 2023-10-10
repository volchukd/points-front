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
    id: '0',
    title: 'C кем вы переезжаете?',

    answers: [
      {
        id: '1',
        label: 'Один',
        name: 'withWho',
        type: EFieldType.radio,

        required: true,

        params: {
          id: '2',
          stringValue: 'alone',
          label: 'label',
          name: 'name',
          checked: false,
        },
      },
      {
        id: '3',
        label: 'С близкими и/или знакомыми',
        name: 'withWho',
        type: EFieldType.radio,

        required: true,

        params: {
          id: '4',
          stringValue: 'family and friends',
          label: 'label',
          name: 'name',
          checked: false,
        },
        childrenFields: [
          {
            id: '5',
            label: 'Супруг(а)',
            name: 'partner',
            type: EFieldType.checkbox,
            params: {
              id: '7',
              label: '',
              name: 'partner',
              stringValue: 'withPartner',
            },
          },
          {
            id: '6',
            label: 'Дети',
            name: 'children',
            type: EFieldType.counter,
            params: {
              id: '8',
              label: 'label',
              name: 'name',
              numberValue: 0,
              min: 0,
              max: 200,
            },
          },
          {
            id: '9',
            label: 'Родители',
            name: 'parents',
            type: EFieldType.counter,
            params: {
              id: '10',
              label: 'label',
              name: 'parents',
              numberValue: 0,
              min: 0,
              max: 200,
            },
          },
          {
            id: '11',
            label: 'Друзья',
            name: 'friends',
            type: EFieldType.counter,
            params: {
              id: '12',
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
        id: '13',
        label: 'С коммерческой компанией (владелец)',
        name: 'withWho',
        type: EFieldType.radio,

        required: true,

        params: {
          id: '14',
          stringValue: 'company',
          label: 'label',
          name: 'name',
          checked: false,
        },
      },
      {
        id: '15',
        label: 'У меня другой случай',
        name: 'withWho',
        type: EFieldType.radio,

        required: true,

        params: {
          id: '16',
          stringValue: 'other',
          label: 'label',
          name: 'name',
          checked: false,
        },

        childrenFields: [
          {
            id: '17',
            label: '',
            name: 'anotherNotation',
            type: EFieldType.textarea,

            required: true,
            params: {
              id: '18',
              label: 'Описание вашего случая',
              name: 'textarea',
              stringValue: '',
            },
          },
        ],
      },
    ],
  },
  {
    id: '19',
    title: 'C кем вы переезжаете?',

    answers: [
      {
        id: '20',
        label: 'Один',
        name: 'withWho',
        type: EFieldType.radio,

        required: true,

        params: {
          id: '21',
          stringValue: 'alone',
          label: 'label',
          name: 'name',
          checked: false,
        },
      },
      {
        id: '22',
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
            id: '24',
            label: 'Дети',
            name: 'children',
            type: EFieldType.counter,
            params: {
              id: '25',
              label: 'label',
              name: 'name',
              numberValue: 0,
              min: 0,
              max: 200,
            },
          },
          {
            id: '26',
            label: 'Родители',
            name: 'parents',
            type: EFieldType.counter,
            params: {
              id: '27',
              label: 'label',
              name: 'parents',
              numberValue: 0,
              min: 0,
              max: 200,
            },
          },
          {
            id: '28',
            label: 'Друзья',
            name: 'friends',
            type: EFieldType.counter,
            params: {
              id: '29',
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
        id: '30',
        label: 'С коммерческой компанией (владелец)',
        name: 'withWho',
        type: EFieldType.radio,

        required: true,

        params: {
          id: '31',
          stringValue: 'company',
          label: 'label',
          name: 'name',
          checked: false,
        },
      },
      {
        id: '32',
        label: 'У меня другой случай',
        name: 'withWho',
        type: EFieldType.radio,

        required: true,

        params: {
          id: '33',
          stringValue: 'other',
          label: 'label',
          name: 'name',
          checked: false,
        },

        childrenFields: [
          {
            id: '34',
            label: '',
            name: 'anotherNotation',
            type: EFieldType.textarea,

            required: true,
            params: {
              id: '35',
              label: 'Описание вашего случая',
              name: 'textarea',
              stringValue: '',
            },
          },
        ],
      },
    ],
  },
  {
    id: '36',
    title: 'У вас есть собака?',

    answers: [
      {
        id: '37',
        label: 'Да',
        name: 'hasDog',
        type: EFieldType.radio,

        required: true,

        params: {
          id: '38',
          stringValue: 'hasDog',
          label: '',
          name: '',
          checked: false,
        },
      },
      {
        id: '39',
        label: 'Да',
        name: 'hasDog',
        type: EFieldType.radio,

        required: true,

        params: {
          id: '40',
          stringValue: 'hasNoDog',
          label: '',
          name: '',
          checked: false,
        },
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

import { ICountryCardInfo } from '@/common/types';
import { IResidencePermitInfo } from '@/common/types/country';
import { IFormQuestion, EFieldType } from '@/common/types/formTypes';
import kazakhstan from '@/public/images/media/kazakhstan.png';

export enum EOnBoardingNavLinks {
  chooseCountry = 'chooseCountry',
  questions = 'questions?step=0',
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
  {
    id: 'exampleForm',
    title: 'C кем вы переезжаете? ))))))',

    answers: [
      {
        id: 'parent2',
        label: 'Один )))',
        name: 'withWhok',
        type: EFieldType.radio,

        params: {
          id: '2asfkjjdlkmdkkfssjf3',
          stringValue: 'alone',
          label: 'label))',
          name: 'name))',
          checked: false,
        },
      },
      {
        id: 'parent112',
        label: 'С близкими и/или знакомыми',
        name: 'withWhok',
        type: EFieldType.radio,

        params: {
          id: '23dsfsddsf',
          stringValue: 'family and friends',
          label: 'label',
          name: 'name',
          checked: false,
        },
        childrenFields: [
          {
            id: 'partnerdsfsd',
            label: 'Супруг(а)',
            name: 'partner',
            type: EFieldType.checkbox,
            params: {
              id: 'dsjfksdfjsdlkf',
              label: '',
              name: 'partner',
              stringValue: 'withPartner',
            },
          },
          {
            id: 'chilfdsfsddren',
            label: 'Дети',
            name: 'children',
            type: EFieldType.counter,
            params: {
              id: '48uwdsfsdqoi94',
              label: 'label',
              name: 'name',
              numberValue: 0,
              min: 0,
              max: 200,
            },
          },
          {
            id: 'paresdfsdnts',
            label: 'Родители',
            name: 'parents',
            type: EFieldType.counter,
            params: {
              id: '443i9dsfsd23894',
              label: 'label',
              name: 'parents',
              numberValue: 0,
              min: 0,
              max: 200,
            },
          },
          {
            id: 'friesdfnds',
            label: 'Друзья',
            name: 'friends',
            type: EFieldType.counter,
            params: {
              id: '9230sdfsd129',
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
        id: 'parentsdf2213',
        label: 'С коммерческой компанией (владелец)',
        name: 'withWhok',
        type: EFieldType.radio,

        params: {
          id: '2dssdfsdsdf3',
          stringValue: 'company',
          label: 'label',
          name: 'name',
          checked: false,
        },
      },
      {
        id: 'par213ensdft2',
        label: 'У меня другой случай',
        name: 'withWhok',
        type: EFieldType.radio,

        params: {
          id: '21sdfdsf233',
          stringValue: 'other',
          label: 'label',
          name: 'name',
          checked: false,
        },

        childrenFields: [
          {
            id: 'kdjskfsdfsdjlskjfdkl',
            label: '',
            name: 'anotherNotation',
            type: EFieldType.textarea,
            params: {
              id: 'dmjsdsldklflksjd',
              label: 'Описание вашего случая',
              name: 'textarea',
              stringValue: '',
            },
          },
        ],
      },
    ],
  },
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

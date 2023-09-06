import { IFormQuestionNested, EFieldType } from '@/common/types/formTypes';

export const nestedFormQuestionObj: IFormQuestionNested = {
  id: 'exampleForm',
  title: 'C кем вы переезжаете?',

  answers: [
    {
      id: 'parent1',
      label: 'alone',
      name: 'alone',
      type: EFieldType.radio,

      params: {
        id: '23',
        stringValue: 'selected',
        label: 'label',
        name: 'name',
        checked: false,
      },
      childrenFields: [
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
      id: 'parent2',
      label: 'alone',
      name: 'alone',
      type: EFieldType.radio,

      params: {
        id: '23',
        stringValue: 'selected1',
        label: 'label',
        name: 'name',
        checked: false,
      },
    },
    {
      id: '2',
      label: 'family',
      name: 'familyInput',
      type: EFieldType.inputText,
      params: {
        id: 'id324342',
        label: 'label',
        name: 'name',
        stringValue: 'someText',
      },
    },
  ],
};

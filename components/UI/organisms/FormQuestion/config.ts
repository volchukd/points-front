import { EFieldType, IFormQuestion } from '@/common/types/formTypes';

export const formQuestionObj: IFormQuestion = {
  id: 'exampleForm',
  title: 'C кем вы переезжаете?',

  answers: [
    {
      id: '1',
      label: 'alone',
      name: 'alone',
      type: EFieldType.radio,

      params: {
        id: '23',
        label: 'label',
        name: 'name',
        checked: false,
      },

      childrenFields: [
        {
          id: '4',
          label: 'family',
          name: 'family',
          type: EFieldType.counter,
          params: {
            id: '4894',
            label: 'label',
            name: 'name',
            numberValue: 0,
            min: 0,
            max: 200,
          },
        },
      ],
    },
    {
      id: '2',
      label: 'family',
      name: 'family',
      type: EFieldType.inputText,
      params: {
        id: 'id2',
        label: 'label',
        name: 'name',
        stringValue: 'someText',
      },
    },
  ],
};

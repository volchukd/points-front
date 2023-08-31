'use client';

import { Form } from '@/components/UI/organisms/Form/Form';
import type {
  FieldOptionsArray,
  DefaultValues,
} from '@/components/UI/organisms/Form/types';

const fields = [
  {
    id: '1',
    type: 'radio',
    name: 'quest1',
    label: 'label',
    value: 'value1',
  },
  {
    id: '2',
    type: 'radio',
    name: 'quest1',
    label: 'label',
    value: 'value2',
  },
  {
    id: '3',
    type: 'count',
    name: 'countQuest',
    label: 'label',
  },
] as const satisfies FieldOptionsArray;

const defaultValues: DefaultValues<typeof fields> = {
  quest1: 'value1',
  countQuest: 1,
};

export default function Page() {
  return (
    <div>
      <Form fields={fields} defaultValues={defaultValues} />
    </div>
  );
}

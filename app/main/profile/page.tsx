'use client';

import { useState } from 'react';

import { InputAvatar } from '@/components/UI/atoms/InputAvatar/InputAvatar';
import { Text } from '@/components/UI/atoms/Text';
import { InputDateEntry } from '@/components/UI/molecules/InputDateEntry';
import { InputDropDown } from '@/components/UI/molecules/InputDropDown/InputDropDown';
import { InputPhone } from '@/components/UI/molecules/InputPhone/InputPhone';
import { InputText } from '@/components/UI/molecules/InputText';

import classes from './profileLayout.module.scss';

export default function Page() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [gender, setGender] = useState<string>();
  const [countries, setCountries] = useState<string>();

  const handleFileChange = (newFile: File | null) => {
    if (newFile) {
      setSelectedFile(newFile);
    } else {
      setSelectedFile(null);
    }
  };

  const sex = [
    {
      id: 'djshfjksdfjksd',
      imgURL: '',
      label: 'женский',
      value: '5',
    },
    {
      id: 'djshfjksdfjksd',
      imgURL: '',
      label: 'мужской',
      value: '6',
    },
  ];

  const country = [
    {
      id: 'djshfjksdfjksd',
      imgURL: '',
      label: 'Турция',
      value: '0',
    },
    {
      id: 'djshfjksdfjksd',
      imgURL: '',
      label: 'Россия',
      value: '1',
    },
    {
      id: 'djshfjksdfjksd',
      imgURL: '',
      label: 'Сербия',
      value: '2',
    },
  ];

  return (
    <div className={classes.container}>
      <InputAvatar
        name="Василий"
        imageFile={selectedFile}
        onChange={handleFileChange}
      />
      <div className={classes.container__children}>
        <Text variant="h3">Учетные данные</Text>
        <InputPhone
          label="Номер телефона"
          id="hjgkjygfdgd"
          errorMessage="Не правильно введена дата"
          disabled={false}
          hasError={false}
        />
        <InputText
          id="dskjfidsjfg"
          type="email"
          label="Введите e-mail"
          placeholder="e-mail"
          errorMessage="Не правильно введена дата"
          disabled={false}
          hasError={false}
        />
        <InputDateEntry
          label="Дата рождения"
          id="hjgkjyg"
          errorMessage="Не правильно введена дата"
          disabled={false}
          hasError={false}
        />
        <InputDropDown
          id="dfsjafkj"
          label="Пол"
          errorMessage="Не правильно введён пол"
          disabled={false}
          hasError={false}
          options={sex}
          value={gender}
          onChange={setGender}
        />
        <InputDropDown
          id="dfsjafkj"
          label="Страна"
          errorMessage="Не правильно введена страна"
          disabled={false}
          hasError={false}
          options={country}
          value={countries}
          onChange={setCountries}
        />
        <InputText
          id="dskjfidsjfg"
          type="text"
          label="Ваша профессия"
          placeholder="Профессия"
          errorMessage="Не правильно введена профессия"
          disabled={false}
          hasError={false}
        />
      </div>
      <div className={classes.accountSettings}>
        <Text variant="large" color="blue">
          Удалить аккаунт
        </Text>
        <Text variant="large" color="blue">
          Выйти из аккаунта
        </Text>
      </div>
    </div>
  );
}

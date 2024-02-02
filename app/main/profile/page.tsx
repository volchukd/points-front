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
      title: 'женский',
    },
    {
      id: 'djshfjksdfjksd',
      imgURL: '',
      title: 'мужской',
    },
  ];

  const country = [
    {
      id: 'djshfjksdfjksd',
      imgURL: '',
      title: 'Турция',
    },
    {
      id: 'djshfjksdfjksd',
      imgURL: '',
      title: 'Россия',
    },
    {
      id: 'djshfjksdfjksd',
      imgURL: '',
      title: 'Сербия',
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
          items={sex}
        />
        <InputDropDown
          id="dfsjafkj"
          label="Страна"
          errorMessage="Не правильно введена страна"
          disabled={false}
          hasError={false}
          items={country}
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

'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { type SubmitHandler, useForm, Controller } from 'react-hook-form';

import { Button } from '@/components/UI/atoms/Button';
import { Text } from '@/components/UI/atoms/Text';
import { InputPassword } from '@/components/UI/molecules/InputPassword';
import { InputText } from '@/components/UI/molecules/InputText';
import { TopNavBar } from '@/components/UI/molecules/TopNavBar';

import { regFormSchema, type RegForm } from './schema';

import classes from './auth.module.scss';

export default function AuthPage() {
  const router = useRouter();

  const {
    control,
    handleSubmit,
    formState: { isDirty, isValid },
  } = useForm<RegForm>({
    defaultValues: { email: '', password: '', confirmPassword: '' },
    resolver: zodResolver(regFormSchema),
  });

  const onSubmit: SubmitHandler<RegForm> = (data) => {
    console.log(data);
  };

  return (
    <>
      <TopNavBar title="Регистрация" onBack={() => router.back()} />

      <form className={classes.form} onSubmit={handleSubmit(onSubmit)}>
        <Text variant="h2" as="h1">
          Регистрация
        </Text>

        <div className={classes.form__fields}>
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <InputText
                type="email"
                label="e-mail"
                placeholder="e-mail"
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />
          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <InputPassword
                label="Пароль"
                placeholder="Пароль"
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />

          <Controller
            name="confirmPassword"
            control={control}
            render={({ field }) => (
              <InputPassword
                label="Подтвердите пароль"
                placeholder="Подтвердите пароль"
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />
        </div>

        <div className={classes.form__bottom}>
          <Text variant="h4">Уже есть аккаунт </Text>
          <Text variant="h4" color="blue">
            <Link href="/main/auth">Войти</Link>
          </Text>
        </div>

        <Button
          className={classes.form__submitButton}
          type="submit"
          text="Войти"
          disabled={!isDirty || !isValid}
        />
      </form>
    </>
  );
}

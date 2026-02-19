import * as z from 'zod'
import { Button, Field, FieldError, FieldGroup, FieldLabel, FieldSet, Input } from '../ui'
import { useUserStore } from '@/stores/user-store'
import { useRegister } from '@/hooks/useAuthService'
import { toast } from 'sonner'
import { AxiosError } from 'axios'
import { useForm } from '@tanstack/react-form'

const formSchema = z
  .object({
    email: z.string({ message: 'Email jest wymagany' }).email({ message: 'Nieprawidłowy adres email' }),
    username: z
      .string({ message: 'Nazwa użytkownika jest wymagana' })
      .min(3, { message: 'Nazwa użytkownika musi mieć co najmniej 3 znaki' }),
    password: z.string({ message: 'Hasło jest wymagane' }).min(6, { message: 'Hasło musi mieć co najmniej 6 znaków' }),
    confirmPassword: z
      .string({ message: 'Potwierdzenie hasła jest wymagane' })
      .min(6, { message: 'Hasło musi mieć co najmniej 6 znaków' }),
  })
  .superRefine((data, ctx) => {
    if (data.confirmPassword !== data.password) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Hasła muszą być takie same',
        path: ['confirmPassword'],
      })
    }
  })

interface props {
  onLoginClick: () => void
  onOpenChange: (v: boolean) => void
}

const RegisterForm = ({ onLoginClick, onOpenChange }: props) => {
  const { setUserData } = useUserStore()

  const form = useForm({
    defaultValues: {
      email: '',
      username: '',
      password: '',
      confirmPassword: '',
    },
    validators: {
      onSubmit: formSchema,
      onChange: formSchema,
    },
    onSubmit: (values) => {
      mutate(values.value, {
        onSuccess: (data) => {
          setUserData(data)
          onOpenChange(false)
        },
        onError: (error) => {
          if (error instanceof AxiosError && error.response?.status === 409) {
            toast.error('Użytkownik z tym emailem lub nazwą użytkownika już istnieje. Wybierz inny email lub nazwę użytkownika.')
            return
          }
          toast.error('Nie udało się zarejestrować. Sprawdź swoje dane i spróbuj ponownie.')
        },
      })
    },
  })

  const { mutate } = useRegister()

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        form.handleSubmit()
      }}
    >
      <FieldSet>
        <FieldGroup>
          <form.Field
            name='email'
            children={(field) => (
              <Field data-invalid={field.state.meta.isValid === false && field.state.meta.isDirty}>
                <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                <Input
                  id={field.name}
                  type='email'
                  placeholder='Wprowadź email'
                  aria-invalid={field.state.meta.isValid === false && field.state.meta.isDirty}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                {field.state.meta.errors && field.state.meta.isDirty && <FieldError errors={field.state.meta.errors} />}
              </Field>
            )}
          />

          <form.Field
            name='username'
            children={(field) => (
              <Field data-invalid={field.state.meta.isValid === false && field.state.meta.isDirty}>
                <FieldLabel htmlFor={field.name}>Nazwa użytkownika</FieldLabel>
                <Input
                  id={field.name}
                  placeholder='Wprowadź nazwę użytkownika'
                  aria-invalid={field.state.meta.isValid === false && field.state.meta.isDirty}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                {field.state.meta.errors && field.state.meta.isDirty && <FieldError errors={field.state.meta.errors} />}
              </Field>
            )}
          />

          <form.Field
            name='password'
            children={(field) => (
              <Field data-invalid={field.state.meta.isValid === false && field.state.meta.isDirty}>
                <FieldLabel htmlFor={field.name}>Hasło</FieldLabel>
                <Input
                  id={field.name}
                  type='password'
                  placeholder='Wprowadź hasło'
                  aria-invalid={field.state.meta.isValid === false && field.state.meta.isDirty}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                {field.state.meta.errors && field.state.meta.isDirty && <FieldError errors={field.state.meta.errors} />}
              </Field>
            )}
          />

          <form.Field
            name='confirmPassword'
            children={(field) => (
              <Field data-invalid={field.state.meta.isValid === false && field.state.meta.isDirty}>
                <FieldLabel htmlFor={field.name}>Potwierdź hasło</FieldLabel>
                <Input
                  id={field.name}
                  type='password'
                  placeholder='Wprowadź hasło ponownie'
                  aria-invalid={field.state.meta.isValid === false && field.state.meta.isDirty}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                {field.state.meta.errors && field.state.meta.isDirty && <FieldError errors={field.state.meta.errors} />}
              </Field>
            )}
          />
        </FieldGroup>

        <Button type='submit'>Zarejestruj się</Button>
      </FieldSet>
      <Button onClick={onLoginClick} variant='link' size='xs' className='w-min px-0'>
        Zaloguj się
      </Button>
    </form>
  )
}

export default RegisterForm

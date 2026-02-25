import * as z from 'zod'
import { Button, Field, FieldError, FieldGroup, FieldLabel, FieldSet, Input } from '../ui'
import { useLogin } from '@/hooks/useAuthService'
import { useUserStore } from '@/stores/user-store'
import { toast } from 'sonner'
import { useForm } from '@tanstack/react-form'
import { AxiosError } from 'axios'

const formSchema = z.object({
  email: z.string({ message: 'Email jest wymagany' }).email({ message: 'Nieprawidłowy adres email' }),
  password: z.string({ message: 'Hasło jest wymagane' }),
})

interface props {
  onRegisterClick: () => void
  onOpenChange: (v: boolean) => void
}

const LoginForm = ({ onRegisterClick, onOpenChange }: props) => {
  const { setUserData } = useUserStore()

  const form = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
    validators: {
      onSubmit: formSchema,
    },
    onSubmit: (values) => {
      mutate(values.value, {
        onSuccess: (data) => {
          setUserData(data)
          onOpenChange(false)
        },
        onError: (error) => {
          if (error instanceof AxiosError && error.response?.status === 423) {
            toast.error('Zbyt dużo nieudanych prób logowania. Twoje konto jest zablokowane.')
          }
          toast.error('Nie udało się zalogować. Sprawdź swoje dane.')
        },
      })
    },
  })
  const { mutate } = useLogin()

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
        </FieldGroup>

        <Button type='submit'>Zaloguj się</Button>
      </FieldSet>
      <Button onClick={onRegisterClick} variant='link' size='xs' className='w-min px-0'>
        Zarejestruj się
      </Button>
    </form>
  )
}

export default LoginForm

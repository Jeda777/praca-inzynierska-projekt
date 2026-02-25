import { useEffect, useState } from 'react'
import { Button, Input, Textarea, Label, Card, CardContent, Checkbox, Field, FieldGroup, Spinner } from '@/components/ui'
import { Plus, Save } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { QuestionType } from '@/types/question-type.type'
import { QuestionFormCard } from '@/components/quizForm/QuestionFormCard'
import { QuestionButton } from '@/components/quizForm/QuestionButton'
import { quizFormDefault, quizFormOptions, useQuizForm, type QuizFormValues } from '@/hooks/useQuizForm'
import { toast } from 'sonner'
import { useCreateQuiz, useGetQuiz, useUpdateQuiz } from '@/hooks/useQuizService'

export default function QuizEditor() {
  const navigate = useNavigate()
  let params = useParams()

  const {
    data: editingQuiz,
    isError,
    isLoading,
    error,
  } = useGetQuiz(params.id ? parseInt(params.id) : undefined, { includeCorrectAnswers: true })

  const { mutate: mutateCreate } = useCreateQuiz()
  const { mutate: mutateUpdate } = useUpdateQuiz()

  const form = useQuizForm({
    ...quizFormOptions,
    defaultValues: (editingQuiz as QuizFormValues) || quizFormDefault,
    onSubmit: ({ formApi, value }) => {
      if (params.id) {
        mutateUpdate(
          { id: parseInt(params.id), quizData: value },
          {
            onSuccess: () => {
              toast.success('Quiz został pomyślnie zaktualizowany')
              formApi.reset()
              navigate('/profile')
            },
            onError: (error) => {
              toast.error('Wystąpił błąd podczas aktualizacji quizu')
              console.error('Error updating quiz:', error)
            },
          },
        )
      } else {
        mutateCreate(value, {
          onSuccess: () => {
            toast.success('Quiz został pomyślnie utworzony')
            formApi.reset()
            navigate('/profile')
          },
          onError: (error) => {
            toast.error('Wystąpił błąd podczas tworzenia quizu')
            console.error('Error creating quiz:', error)
          },
        })
      }
    },
    onSubmitInvalid: ({ formApi }) => {
      const errors = formApi.state.errors
      console.error('Form validation errors:', errors)
      errors.forEach((error) => {
        if (error) {
          Object.values(error).forEach((error2) => {
            error2.forEach((e) => toast.error(e.message))
          })
        }
      })
    },
  })

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0)

  useEffect(() => {
    if (isError) {
      if (error?.response?.status === 403) {
        toast.error('Nie masz uprawnień do edycji tego quizu')
      } else {
        toast.error('Coś poszło nie tak podczas ładowania quizu')
      }

      navigate('/profile')
    }
  }, [isError, navigate])

  useEffect(() => {
    if (editingQuiz?.isPublic) {
      toast.error('Nie można edytować quizu publicznego')
      navigate('/profile')
    } else if (editingQuiz?.finishCount > 0) {
      toast.error('Nie można edytować quizu, który został już rozwiązany')
      navigate('/profile')
    }
  }, [editingQuiz, navigate])

  const handleAddQuestion = () => {
    const questionFields = form.getFieldValue('questions') || []
    if (questionFields.length >= 255) {
      toast.error('Nie można dodać więcej niż 255 pytań')
      return
    }
    form.pushFieldValue('questions', {
      content: 'Pytanie ' + (questionFields.length + 1),
      number: questionFields.length + 1,
      points: 1,
      answers: quizFormDefault.questions[0].answers,
      type: QuestionType.SingleChoice,
    })
    setCurrentQuestionIndex(questionFields.length)
  }

  const handleRemoveQuestion = (index: number) => {
    const questionFields = form.getFieldValue('questions') || []
    if (questionFields.length <= 1) return

    const updated = questionFields
      .filter((_, i) => i !== index)
      .map((q, idx) => ({
        ...q,
        number: idx + 1,
      }))

    form.setFieldValue('questions', updated)

    if (currentQuestionIndex >= index) {
      setCurrentQuestionIndex(0)
    }
  }

  if (isLoading) {
    return <Spinner className='mx-auto size-20 mt-20' />
  }

  return (
    <div className='flex flex-col lg:flex-row gap-8 h-full overflow-y-auto md:overflow-y-visible'>
      {/* Sidebar - Question List / Settings */}
      <Card className='lg:basis-2/6 flex flex-col gap-4 h-full min-h-[80vh] md:min-h-0'>
        <CardContent className='flex-1 min-h-0 gap-6'>
          <div className='flex flex-col flex-1 min-h-0 gap-6 overflow-y-auto'>
            <FieldGroup>
              <Field>
                <Label htmlFor='title'>Tytuł quizu</Label>
                <form.Field
                  name='title'
                  children={(field) => (
                    <Input id='title' value={field.state.value} onChange={(e) => field.handleChange(e.target.value)} />
                  )}
                />
              </Field>
              <Field>
                <Label htmlFor='desc'>Opis</Label>
                <form.Field
                  name='description'
                  children={(field) => (
                    <Textarea id='desc' value={field.state.value} onChange={(e) => field.handleChange(e.target.value)} />
                  )}
                />
              </Field>
              <Field>
                <Label htmlFor='defaultTimePerQuestion'>Domyślny czas na pytanie (sekundy)</Label>
                <form.Field
                  name='defaultTimePerQuestion'
                  children={(field) => (
                    <Input
                      id='defaultTimePerQuestion'
                      type='number'
                      value={field.state.value}
                      onChange={(e) => field.handleChange(parseInt(e.target.value) || 0)}
                    />
                  )}
                />
              </Field>
              <Field orientation='horizontal'>
                <form.Field
                  name='isPublic'
                  children={(field) => (
                    <Checkbox
                      id='isPublic'
                      name='publiczny'
                      aria-label='Czy quiz jest publiczny'
                      checked={field.state.value}
                      onCheckedChange={(e) => field.handleChange(e)}
                    />
                  )}
                />
                <Label htmlFor='isPublic'>Publiczny</Label>
              </Field>
            </FieldGroup>

            <FieldGroup className='-mb-6'>
              <p className='font-semibold text-base'>Pytania</p>

              <div className='flex flex-col gap-2 overflow-y-auto max-h-[40vh]'>
                <form.Subscribe
                  selector={(state) => state.values.questions}
                  children={(questions) => (
                    <>
                      {questions.map((_, i) => (
                        <QuestionButton
                          key={i}
                          form={form}
                          questionIndex={i}
                          isActive={currentQuestionIndex === i}
                          onClick={() => setCurrentQuestionIndex(i)}
                          onDelete={() => {
                            handleRemoveQuestion(i)
                          }}
                        />
                      ))}
                    </>
                  )}
                />
              </div>

              <Button onClick={handleAddQuestion} variant='outline' className='w-full my-2'>
                <Plus className='mr-2 h-4 w-4' />
                Dodaj pytanie
              </Button>
            </FieldGroup>
          </div>

          <div className='border-t mt-auto pt-2'>
            <Button className='w-full' onClick={form.handleSubmit}>
              <Save className='mr-2 h-4 w-4' />
              Zapisz Quiz
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Main Form - Question Editor */}
      <QuestionFormCard currentQuestionIndex={currentQuestionIndex} form={form} />
    </div>
  )
}

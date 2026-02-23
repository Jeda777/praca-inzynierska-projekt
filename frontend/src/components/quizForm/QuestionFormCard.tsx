import {
  Button,
  Textarea,
  Label,
  Card,
  CardContent,
  CardHeader,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Input,
} from '@/components/ui'
import { Plus } from 'lucide-react'
import { QuestionType } from '@/types/question-type.type'
import { quizFormOptions, withQuizForm } from '@/hooks/useQuizForm'
import { AnswerForm } from './AnswerForm'
import { toast } from 'sonner'

export const QuestionFormCard = withQuizForm({
  ...quizFormOptions,
  props: {
    currentQuestionIndex: 0,
  },
  render: function Render({ form, currentQuestionIndex }) {
    const handleAddAnswer = () => {
      const answerFields = form.getFieldValue(`questions[${currentQuestionIndex}].answers`)
      if (answerFields.length >= 255) {
        toast.error('Nie można dodać więcej niż 255 odpowiedzi')
        return
      }
      form.pushFieldValue(`questions[${currentQuestionIndex}].answers`, {
        content: 'Odpowiedź ' + (answerFields.length + 1),
        isCorrect: false,
        number: answerFields.length + 1,
      })
    }

    // const handleMoveAnswerUp = (index: number) => {
    //   if (index === 0) return
    //   const currentAnswers = form.getFieldValue(`questions[${currentQuestionIndex}].answers`)
    //   const updated = currentAnswers.map((a, idx) => ({
    //     ...a,
    //     number: idx == index ? idx - 1 : idx === index - 1 ? idx + 1 : idx,
    //   }))

    //   form.setFieldValue(`questions[${currentQuestionIndex}].answers`, updated)
    // }

    // const handleMoveAnswerDown = (index: number) => {
    //   const currentAnswers = form.getFieldValue(`questions[${currentQuestionIndex}].answers`)
    //   if (index === currentAnswers.length - 1) return
    //   const updated = currentAnswers.map((a, idx) => ({
    //     ...a,
    //     number: idx == index ? idx + 1 : idx === index + 1 ? idx - 1 : idx,
    //   }))

    //   form.setFieldValue(`questions[${currentQuestionIndex}].answers`, updated)
    // }

    const handleTypeChange = (type: QuestionType) => {
      if (type === QuestionType.MultipleChoice) {
      } else if (type === QuestionType.TrueFalse) {
        form.setFieldValue(`questions[${currentQuestionIndex}].answers`, [
          { content: 'Prawda', isCorrect: true, number: 1 },
          { content: 'Fałsz', isCorrect: false, number: 2 },
        ])
      } else {
        const answers = form.getFieldValue(`questions[${currentQuestionIndex}].answers`)
        const correctAnswersCount = answers.filter((a) => a.isCorrect).length
        if (correctAnswersCount > 1) {
          form.setFieldValue(
            `questions[${currentQuestionIndex}].answers`,
            answers.map((a, idx) => ({ ...a, isCorrect: idx === 0 })),
          )
        }
      }
    }

    return (
      <Card className='h-full lg:basis-4/6 min-h-[80vh] md:min-h-0'>
        <CardHeader className='border-b flex flex-col md:flex-row md:items-center gap-3'>
          <span className='bg-primary-foreground text-primary px-2 py-1 rounded text-xs font-bold uppercase tracking-wider'>
            Pytanie {currentQuestionIndex + 1}
          </span>

          <form.Field
            name={`questions[${currentQuestionIndex}].time`}
            children={({ state: { value }, handleChange }) => (
              <Input
                className='md:w-60 md:ml-auto'
                type='number'
                step={1}
                min={1}
                max={65535}
                value={value?.toString() || ''}
                onChange={(e) => handleChange(e.target.value == '' ? undefined : parseInt(e.target.value))}
                placeholder='Czas na pytanie (domyślny)'
              />
            )}
          />
          <form.Field
            name={`questions[${currentQuestionIndex}].type`}
            children={({ state: { value }, handleChange }) => (
              <Select
                value={value}
                onValueChange={(val) => {
                  handleTypeChange(val as QuestionType)
                  handleChange(val as QuestionType)
                }}
              >
                <SelectTrigger title='Zmień rodzaj pytania' className='md:w-45'>
                  <SelectValue>
                    {value === QuestionType.SingleChoice
                      ? 'Jednokrotny wybór'
                      : value === QuestionType.MultipleChoice
                        ? 'Wielokrotny wybór'
                        : 'Tak/Nie'}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={QuestionType.SingleChoice}>Jednokrotny wybór</SelectItem>
                  <SelectItem value={QuestionType.MultipleChoice}>Wielokrotny wybór</SelectItem>
                  <SelectItem value={QuestionType.TrueFalse}>Tak/Nie</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </CardHeader>
        <CardContent className='flex-1 overflow-y-auto p-6 space-y-8'>
          <div className='space-y-2'>
            <Label htmlFor='question-content' className='text-base'>
              Treść pytania
            </Label>
            <form.Field
              name={`questions[${currentQuestionIndex}].content`}
              children={({ state: { value }, handleChange }) => (
                <Textarea
                  id='question-content'
                  placeholder='Wpisz treść pytania...'
                  className='min-h-25 text-lg p-4 resize-none'
                  value={value}
                  onChange={(e) => handleChange(e.target.value)}
                />
              )}
            />
          </div>

          <div className='space-y-4'>
            <p className='text-base font-medium'>Odpowiedzi</p>

            <div className='space-y-3'>
              <form.Subscribe
                selector={(state) => state.values.questions[currentQuestionIndex].answers}
                children={(answers) => (
                  <>
                    {answers.map((_, i) => (
                      <AnswerForm form={form} key={i} currentQuestionIndex={currentQuestionIndex} answerIndex={i} />
                    ))}
                  </>
                )}
              />
            </div>

            <form.Subscribe
              selector={(state) => state.values.questions[currentQuestionIndex].type}
              children={(type) => {
                if (type === QuestionType.TrueFalse) {
                  return null
                } else {
                  return (
                    <Button variant='ghost' size='sm' className='' onClick={handleAddAnswer}>
                      <Plus className='mr-1 h-3 w-3' />
                      Dodaj odpowiedź
                    </Button>
                  )
                }
              }}
            />
          </div>
        </CardContent>
      </Card>
    )
  },
})

import { Button, Input, Checkbox } from '@/components/ui'
import { Trash2 } from 'lucide-react'
import { QuestionType } from '@/types/question-type.type'
import { quizFormOptions, withQuizForm } from '@/hooks/useQuizForm'

export const AnswerForm = withQuizForm({
  ...quizFormOptions,
  props: {
    currentQuestionIndex: 0,
    answerIndex: 0,
  },
  render: function Render({ form, currentQuestionIndex, answerIndex }) {
    const handleSingleChoiceChange = (i: number) => {
      const answers = form.getFieldValue(`questions[${currentQuestionIndex}].answers`)
      const updated = answers.map((a, idx) => ({ ...a, isCorrect: idx === i }))
      form.setFieldValue(`questions[${currentQuestionIndex}].answers`, updated)
    }

    const handleRemoveAnswer = (index: number) => {
      const answerFields = form.getFieldValue(`questions[${currentQuestionIndex}].answers`)
      if (answerFields.length == 1) return

      const updated = answerFields
        .filter((_, i) => i !== index)
        .map((a, idx) => ({
          ...a,
          number: idx + 1,
        }))

      const type = form.getFieldValue(`questions[${currentQuestionIndex}].type`)
      if (type === QuestionType.SingleChoice) {
        const correctAnswersCount = updated.filter((a) => a.isCorrect).length
        if (correctAnswersCount === 0) {
          updated[0].isCorrect = true
        }
      }

      form.setFieldValue(`questions[${currentQuestionIndex}].answers`, updated)
    }

    return (
      <div className='flex items-center gap-3 group'>
        <div className='pt-2'>
          <form.Subscribe
            selector={(state) => state.values.questions[currentQuestionIndex].type}
            children={(type) => {
              if (type == QuestionType.MultipleChoice) {
                return (
                  <form.Field
                    name={`questions[${currentQuestionIndex}].answers[${answerIndex}].isCorrect`}
                    children={({ state: { value }, handleChange }) => (
                      <Checkbox
                        aria-label={`Odpowiedź ${answerIndex + 1} jest poprawna`}
                        checked={value}
                        onCheckedChange={handleChange}
                      />
                    )}
                  />
                )
              } else {
                return (
                  <form.Field
                    name={`questions[${currentQuestionIndex}].answers[${answerIndex}].isCorrect`}
                    children={({ state: { value } }) => (
                      <input
                        className='accent-primary'
                        type='radio'
                        aria-label={`Odpowiedź ${answerIndex + 1} jest poprawna`}
                        name={`correct-${currentQuestionIndex}`}
                        checked={value}
                        onChange={() => {
                          handleSingleChoiceChange(answerIndex)
                        }}
                      />
                    )}
                  />
                )
              }
            }}
          />
        </div>
        <form.Field
          name={`questions[${currentQuestionIndex}].answers[${answerIndex}].content`}
          children={({ state: { value }, handleChange }) => (
            <Input
              value={value}
              aria-label={`Treść odpowiedzi ${answerIndex + 1}`}
              onChange={(e) => handleChange(e.target.value)}
              className={`flex-1 ${form.getFieldValue(`questions[${currentQuestionIndex}].answers[${answerIndex}].isCorrect`) ? 'bg-primary-foreground text-primary' : ''}`}
            />
          )}
        />
        <form.Subscribe
          selector={(state) => state.values.questions[currentQuestionIndex]}
          children={(question) => {
            if (question.type === QuestionType.TrueFalse || question.answers.length === 1) {
              return null
            } else {
              return (
                <Button
                  variant='destructive'
                  size='icon'
                  title={`Usuń odpowiedź ${answerIndex + 1}`}
                  onClick={() => handleRemoveAnswer(answerIndex)}
                  className='md:opacity-0 md:group-hover:opacity-100'
                >
                  <Trash2 className='h-4 w-4' />
                </Button>
              )
            }
          }}
        />
      </div>
    )
  },
})

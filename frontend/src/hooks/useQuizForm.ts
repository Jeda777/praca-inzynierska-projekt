import { QuestionType } from '@/types/question-type.type'
import { createFormHookContexts, createFormHook, formOptions } from '@tanstack/react-form'
import * as z from 'zod'

export const {
  fieldContext: quizFieldContext,
  useFieldContext: useQuizFieldContext,
  formContext: quizFormContext,
  useFormContext: useQuizFormContext,
} = createFormHookContexts()

export const {
  useAppForm: useQuizForm,
  withForm: withQuizForm,
  withFieldGroup: withQuizFieldGroup,
} = createFormHook({
  fieldComponents: {},
  formComponents: {},
  fieldContext: quizFieldContext,
  formContext: quizFormContext,
})

const formSchema = z.object({
  title: z.string().min(3, 'Tytuł jest zbyt krótki').max(255, 'Tytuł jest zbyt długi'),
  description: z.string().max(255, 'Opis jest zbyt długi').optional(),
  isPublic: z.boolean(),
  defaultTimePerQuestion: z.number().min(1, 'Czas musi być co najmniej 1 sekund').max(2147483647, 'Czas jest zbyt duży'),
  questions: z
    .array(
      z.object({
        content: z.string().min(1, 'Treść pytania jest zbyt krótka').max(255, 'Treść pytania jest zbyt długa'),
        number: z.number().min(1, 'Numer pytania musi być co najmniej 1').max(255, 'Numer pytania jest zbyt duży'),
        points: z.number().min(1, 'Punkty muszą być co najmniej 1').max(255, 'Punkty są zbyt duże'),
        time: z.number().min(1, 'Czas musi być co najmniej 1 sekund').max(65535, 'Czas jest zbyt duży').optional().nullable(),
        type: z.enum(QuestionType),
        answers: z
          .array(
            z.object({
              content: z.string().min(1, 'Treść odpowiedzi jest zbyt krótka').max(255, 'Treść odpowiedzi jest zbyt długa'),
              isCorrect: z.boolean(),
              number: z.number().min(1, 'Numer odpowiedzi musi być co najmniej 1').max(255, 'Numer odpowiedzi jest zbyt duży'),
            }),
          )
          .min(2, 'Pytanie musi mieć co najmniej dwie odpowiedzi')
          .max(255, 'Pytanie może mieć maksymalnie 255 odpowiedzi')
          .refine((answers) => answers.some((a) => a.isCorrect), {
            message: 'Pytanie musi mieć co najmniej jedną poprawną odpowiedź',
          }),
      }),
    )
    .min(1, 'Quiz musi zawierać co najmniej jedno pytanie')
    .max(255, 'Quiz może zawierać maksymalnie 255 pytań'),
})

export type QuizFormValues = z.infer<typeof formSchema>

export const quizFormDefault: QuizFormValues = {
  title: 'Nowy quiz',
  defaultTimePerQuestion: 10,
  description: '',
  isPublic: false,
  questions: [
    {
      content: 'Pytanie 1',
      number: 1,
      points: 1,
      type: QuestionType.SingleChoice,
      answers: [
        {
          content: 'Odpowiedź 1',
          isCorrect: true,
          number: 1,
        },
        {
          content: 'Odpowiedź 2',
          isCorrect: false,
          number: 2,
        },
      ],
    },
  ],
}

export const quizFormOptions = formOptions({
  defaultValues: quizFormDefault,
  validators: {
    onChange: formSchema,
    onSubmit: formSchema,
  },
})

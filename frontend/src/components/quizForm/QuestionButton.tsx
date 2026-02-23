import { quizFormOptions, withQuizForm } from '@/hooks/useQuizForm'
import { Button } from '../ui'
import { Trash2 } from 'lucide-react'
import { QuestionType } from '@/types/question-type.type'

export const QuestionButton = withQuizForm({
  ...quizFormOptions,
  props: {
    questionIndex: 0,
    onClick: () => {},
    isActive: false,
    onDelete: () => {},
  },
  render: function Render({ form, questionIndex, onClick, isActive, onDelete }) {
    console.log(isActive)
    return (
      <div
        onClick={onClick}
        className={`p-3 rounded-lg border cursor-pointer transition-all flex items-center gap-2 group focus-within:ring-2 ring-inset ${
          isActive ? 'border border-primary' : ''
        }`}
      >
        <span className='shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-background text-xs font-semibold'>
          {questionIndex + 1}
        </span>
        <div className='overflow-hidden flex-1'>
          <form.Subscribe
            selector={(state) => state.values.questions[questionIndex].content}
            children={(content) => <p className='text-sm font-medium truncate'>{content}</p>}
          />
          <form.Subscribe
            selector={(state) => state.values.questions[questionIndex].type}
            children={(type) => (
              <p className='text-xs text-muted-foreground'>
                {type === QuestionType.SingleChoice
                  ? 'Jednokrotny'
                  : type === QuestionType.MultipleChoice
                    ? 'Wielokrotny'
                    : 'Tak/Nie'}
              </p>
            )}
          />
        </div>
        <Button
          variant='destructive'
          size='icon'
          className='h-6 w-6 opacity-0 group-hover:opacity-100'
          title={`usuń pytanie ${questionIndex + 1}`}
          onClick={(e) => {
            e.stopPropagation()
            onDelete()
          }}
        >
          <Trash2 className='h-3 w-3' />
        </Button>
      </div>
    )
  },
})

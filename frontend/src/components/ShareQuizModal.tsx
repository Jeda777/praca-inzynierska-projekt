import type { QuizShare } from '@/types/quiz-share.interface'
import { Button, Dialog, DialogContent, DialogHeader, DialogTitle, Field, FieldSet, Input, Label } from './ui'
import { useDeleteQuizShare, useShareQuiz } from '@/hooks/useQuizShareService'
import { useForm } from '@tanstack/react-form'
import * as z from 'zod'
import { toast } from 'sonner'
import { Trash2 } from 'lucide-react'

const formSchema = z.object({
  expiresAt: z.iso.datetime().nullable(),
})

type FormValues = z.infer<typeof formSchema>

interface props {
  shares: QuizShare[]
  isOpen: boolean
  onClose: () => void
  quizId: number
}

const ShareQuizModal = ({ shares, isOpen, onClose, quizId }: props) => {
  const { mutate: shareQuiz } = useShareQuiz()
  const { mutate: deleteShare } = useDeleteQuizShare()

  const form = useForm({
    defaultValues: {
      expiresAt: null,
    } as FormValues,
    onSubmit: ({ value, formApi }) => {
      shareQuiz(
        {
          quizId,
          expiresAt: value.expiresAt ? value.expiresAt : undefined,
        },
        {
          onSuccess: () => {
            toast.success('Quiz został udostępniony')
            formApi.reset()
          },
          onError: () => {
            toast.error('Coś poszło nie tak')
          },
        },
      )
    },
    onSubmitInvalid: ({ formApi }) => {
      console.log(formApi.state.errors)
    },
  })

  const handleDeleteShare = (id: string) => {
    deleteShare(id, {
      onSuccess: () => {
        toast.success('Udostępnienie zostało usunięte')
      },
      onError: () => {
        toast.error('Coś poszło nie tak')
      },
    })
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Udostępnij quiz</DialogTitle>
        </DialogHeader>

        <p>Linki udostępniania quizu</p>

        <div className='max-h-80 overflow-y-auto'>
          {shares.map((share) => (
            <div key={share.id} className='flex items-center justify-between p-3 bg-muted rounded-md mb-2'>
              <Button
                variant='link'
                title='Kopiuj link'
                className='text-wrap w-40 break-all wrap-break-word whitespace-break-spaces p-0'
                onClick={() => {
                  navigator.clipboard.writeText(`${window.location.origin}/take/?code=${share.id}`)
                  toast.success('Link skopiowany do schowka')
                }}
              >
                {share.id}
              </Button>
              <span className='text-sm text-muted-foreground'>
                {share.expiresAt ? `Wygasa: ${new Date(share.expiresAt).toLocaleString()}` : 'Bez daty wygaśnięcia'}
              </span>
              <Button size='icon-sm' variant='destructive' title='Usuń udostępnienie' onClick={() => handleDeleteShare(share.id)}>
                <Trash2 />
              </Button>
            </div>
          ))}
          {shares.length === 0 && <p className='text-muted-foreground'>Ten quiz nie został jeszcze udostępniony.</p>}
        </div>

        <FieldSet>
          <Field>
            <Label>Ważny do:</Label>
            <form.Field
              name='expiresAt'
              children={(field) => (
                <Input type='datetime-local' value={field.state.value || ''} onChange={(e) => field.handleChange(e.target.value)} />
              )}
            />
          </Field>
          <Button onClick={form.handleSubmit}>Stwórz</Button>
        </FieldSet>
      </DialogContent>
    </Dialog>
  )
}

export default ShareQuizModal

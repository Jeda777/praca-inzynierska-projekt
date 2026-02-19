import { useGetQuizResults } from '@/hooks/useQuizService'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui'

interface props {
  isOpen: boolean
  onClose: () => void
  quizId: number
  quizName: string
}

const QuizResultsModal = ({ isOpen, onClose, quizId, quizName }: props) => {
  const { data: results, isError } = useGetQuizResults(quizId, isOpen)

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{quizName} - Wyniki</DialogTitle>
        </DialogHeader>
        <div className='max-h-80 overflow-y-auto'>
          {results?.results.map((result) => (
            <div key={result.id} className='flex items-center justify-between p-3 bg-muted rounded-md mb-2'>
              <p>{result.user.username}</p>
              <p>
                {result.points} / {results.maxPoints} pkt
              </p>
            </div>
          ))}
          {results?.results.length === 0 && <p className='text-muted-foreground'>Ten quiz nie ma jeszcze wyników.</p>}
          {isError && (
            <p className='text-muted-foreground'>
              Wystąpił błąd podczas pobierania wyników quizu lub ten quiz nie ma jeszcze wyników.
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default QuizResultsModal

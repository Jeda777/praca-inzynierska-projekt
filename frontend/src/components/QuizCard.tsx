import type { QuizBaseRes } from '@/services/dtos/quiz/quiz-base.res'
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from './ui'
import { ChartColumn, Edit, EllipsisVertical, Eye, EyeOff, PlayCircle, Share2, Trash2, Trophy } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useChangeQuizVisibility, useDeleteQuiz } from '@/hooks/useQuizService'
import { useState } from 'react'
import ShareQuizModal from './ShareQuizModal'
import QuizResultsModal from './QuizResultsModal'

interface props {
  quiz: QuizBaseRes
  currentUserId?: number
}

const QuizCard = ({ quiz, currentUserId }: props) => {
  const isOwner = currentUserId === quiz.ownerId
  const { mutate: mutateDelete } = useDeleteQuiz()
  const { mutate: mutateToggleVisibility } = useChangeQuizVisibility()
  const [isShareOpen, setIsShareOpen] = useState(false)
  const [isResultsOpen, setIsResultsOpen] = useState(false)

  const isEditDisabled = quiz.isPublic || quiz.finishCount > 0

  return (
    <>
      <Card>
        <CardHeader className='pb-2'>
          <div className='flex justify-between items-center'>
            <CardTitle className='text-xl font-bold'>{quiz.title}</CardTitle>
            {isOwner && (
              <DropdownMenu>
                <DropdownMenuTrigger title='Rozwiń opcje edycji quizu'>
                  <EllipsisVertical className='size-4' />
                </DropdownMenuTrigger>
                <DropdownMenuContent className='w-50'>
                  <Tooltip open={isEditDisabled ? undefined : false}>
                    <TooltipTrigger className='cursor-pointer aria-disabled:cursor-default w-full' aria-disabled={isEditDisabled}>
                      <Link to={`/create/${quiz.id}`} aria-disabled={isEditDisabled}>
                        <DropdownMenuItem title='Edytuj quiz'>
                          <Edit className='h-4 w-4 mr-2' /> Edytuj
                        </DropdownMenuItem>
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent>
                      Nie można edytować quizu, który jest publiczny lub został rozwiązany przynajmniej raz.
                    </TooltipContent>
                  </Tooltip>
                  {isEditDisabled && (
                    <DropdownMenuItem onClick={() => mutateToggleVisibility(quiz.id)}>
                      {quiz.isPublic ? <EyeOff /> : <Eye />} Zmień widoczność na {` ${quiz.isPublic ? 'prywatny' : 'publiczny'}`}
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem
                    variant='destructive'
                    title='Usuń quiz'
                    className='cursor-pointer'
                    onClick={() => mutateDelete(quiz.id)}
                  >
                    <Trash2 className='h-4 w-4 mr-2' /> Usuń
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
          <CardDescription className='line-clamp-2 text-muted-foreground'>{quiz.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className='flex items-center gap-4 text-xs text-muted-foreground'>
            {isOwner && (
              <Badge
                variant='outline'
                className={
                  quiz.isPublic ? 'text-green-600 bg-green-50 border-green-200' : 'text-slate-600 bg-slate-50 border-slate-200'
                }
              >
                {quiz.isPublic ? 'Publiczny' : 'Prywatny'}
              </Badge>
            )}
            <div className='flex items-center gap-1'>
              <ChartColumn className='h-3.5 w-3.5' />
              <span>{quiz.finishCount}</span>
            </div>
            <div className='flex items-center gap-1'>
              <span>{quiz.questionsCount ?? 0} pytań</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className='pt-0 w-full flex gap-2'>
          {isOwner ? (
            <>
              <Button variant='outline' title='Wyniki quizu' size='sm' onClick={() => setIsResultsOpen(true)}>
                <Trophy className='h-4 w-4' />
                Wyniki
              </Button>
              <Button variant='outline' title='Udostępnij' size='sm' onClick={() => setIsShareOpen(true)}>
                <Share2 className='h-4 w-4' />
                Udostępnij
              </Button>
            </>
          ) : (
            <>
              <Link to={`/take/?id=${quiz.id}`} className='w-full'>
                <Button variant='outline' title='Rozwiąż quiz' className='w-full'>
                  <PlayCircle className='mr-2 h-4 w-4' />
                  Rozwiąż Quiz
                </Button>
              </Link>
            </>
          )}
        </CardFooter>
      </Card>
      {isOwner && (
        <>
          <ShareQuizModal quizId={quiz.id} shares={quiz.shares || []} isOpen={isShareOpen} onClose={() => setIsShareOpen(false)} />
          <QuizResultsModal quizId={quiz.id} quizName={quiz.title} isOpen={isResultsOpen} onClose={() => setIsResultsOpen(false)} />
        </>
      )}
    </>
  )
}

export default QuizCard

import PaginationController from '@/components/PaginationController'
import QuizCard from '@/components/QuizCard'
import { Card, CardContent, Button, Spinner, Input } from '@/components/ui'
import { useGetQuizzes } from '@/hooks/useQuizService'
import { useUserStore } from '@/stores/user-store'
import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  const { userData } = useUserStore()
  const [quizSearchQuery, setQuizSearchQuery] = useState('')
  const [quizzesPage, setQuizzesPage] = useState(1)
  const { data: quizzes, isLoading: isLoadingQuizzes } = useGetQuizzes({
    limit: 8,
    page: quizzesPage,
    type: 'popular',
    search: quizSearchQuery || undefined,
  })

  return (
    <div className='space-y-8'>
      <h1 className='text-4xl font-extrabold tracking-tight sm:text-5xl'>Najpopularniejsze quizy</h1>

      <Input
        placeholder='Szukaj...'
        className='w-full md:w-80 bg-background -mb-2.5'
        onChange={(e) => setQuizSearchQuery(e.target.value)}
      />

      {isLoadingQuizzes ? (
        <Spinner className='mx-auto size-20 mt-20' />
      ) : (
        <>
          <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 pt-8'>
            {quizzes?.data.map((quiz) => (
              <QuizCard key={quiz.id} quiz={quiz} currentUserId={userData?.id} />
            ))}
            {quizzes?.data.length === 0 && (
              <Card className='text-center py-12'>
                <CardContent>
                  {userData ? (
                    <>
                      <p className='text-muted-foreground'>Nie ma jeszcze żadnego quizu.</p>
                      <Link to='/create' className='mt-4'>
                        <Button variant='outline'>Stwórz pierwszy quiz</Button>
                      </Link>
                    </>
                  ) : (
                    <p className='text-muted-foreground'>Nie ma jeszcze żadnego quizu. Zaloguj się i stwórz swój pierwszy quiz.</p>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
          {quizzes && quizzes.meta.totalPages > 1 && (
            <PaginationController
              page={quizzesPage}
              hasNextPage={quizzes.meta.totalPages > quizzesPage}
              onPageChange={setQuizzesPage}
            />
          )}
        </>
      )}
    </div>
  )
}

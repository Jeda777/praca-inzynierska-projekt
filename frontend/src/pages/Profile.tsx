import {
  Card,
  CardContent,
  Button,
  Input,
  Spinner,
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui'
import { useGetQuizzes } from '@/hooks/useQuizService'
import { useUserStore } from '@/stores/user-store'
import QuizCard from '@/components/QuizCard'
import { Link } from 'react-router-dom'
import { useGetUserResults } from '@/hooks/useUserService'
import { useRef, useState } from 'react'
import PaginationController from '@/components/PaginationController'

export default function Profile() {
  const { userData } = useUserStore()
  const [quizSearchQuery, setQuizSearchQuery] = useState('')
  const [quizResultsQuery, setQuizResultsQuery] = useState('')
  const [quizzesPage, setQuizzesPage] = useState(1)
  const [resultsPage, setResultsPage] = useState(1)
  const { data: quizzes, isLoading: isLoadingQuizzes } = useGetQuizzes({
    limit: 8,
    page: quizzesPage,
    type: 'my',
    search: quizSearchQuery || undefined,
  })
  const { data: userResults, isLoading: isLoadingUserResults } = useGetUserResults(
    { page: resultsPage, limit: 25, search: quizResultsQuery || undefined },
    userData?.id,
  )

  return (
    <div className='space-y-8'>
      <h1 className='text-4xl font-extrabold tracking-tight sm:text-5xl'>Mój profil</h1>
      {/* Profile Header */}
      <Card>
        <CardContent className='flex flex-row md:flex-row items-center gap-6'>
          <div className='h-24 w-24 rounded-full flex items-center justify-center overflow-hidden border-4'>
            <p className='text-4xl font-bold'>{userData?.username.charAt(0)}</p>
          </div>
          <div className='text-center md:text-left space-y-2'>
            <h1 className='text-2xl font-bold'>{userData?.username}</h1>
            <p className='text-muted-foreground'>{userData?.email}</p>
            <div className='flex items-center justify-center md:justify-start gap-4 pt-2'>
              <div className='text-sm'>
                <span className='font-bold'>{quizzes?.meta.totalItems}</span>{' '}
                <span className='text-muted-foreground'>Stworzonych</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className='flex gap-6 items-center'>
        <h2 className='text-3xl font-extrabold tracking-tight sm:text-4xl'>Moje quizy</h2>
        <Input
          placeholder='Szukaj...'
          className='w-80 bg-background -mb-2.5'
          onChange={(e) => setQuizSearchQuery(e.target.value)}
        />
      </div>

      {isLoadingQuizzes ? (
        <Spinner className='mx-auto size-20 mt-20' />
      ) : (
        <>
          <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6'>
            {quizzes?.data.map((quiz) => (
              <QuizCard key={quiz.id} quiz={quiz} currentUserId={userData?.id} />
            ))}
            {quizzes?.data.length === 0 && (
              <Card className='text-center py-12'>
                <CardContent>
                  <p className='text-muted-foreground'>Nie stworzyłeś jeszcze żadnego quizu.</p>
                  <Link to='/create' className='mt-4'>
                    <Button variant='outline'>Stwórz pierwszy quiz</Button>
                  </Link>
                </CardContent>
              </Card>
            )}
          </div>
          {quizzes && quizzes.meta.totalPages > 1 && (
            <PaginationController
              page={quizzes.meta.page}
              hasNextPage={quizzes.meta.page < quizzes.meta.totalPages}
              onPageChange={(page) => {
                setQuizzesPage(page)
              }}
            />
          )}
        </>
      )}

      <div className='flex gap-6 items-center'>
        <h2 className='text-3xl font-extrabold tracking-tight sm:text-4xl'>Moje wyniki</h2>
        <Input
          placeholder='Szukaj...'
          className='w-80 bg-background -mb-2.5'
          onChange={(e) => setQuizResultsQuery(e.target.value)}
        />
      </div>

      {isLoadingUserResults ? (
        <Spinner className='mx-auto size-20 mt-20' />
      ) : (
        <Card className='p-1'>
          <CardContent className='p-0'>
            {userResults?.data && userResults.data.length > 0 && (
              <Table className='bg-background rounded-md'>
                <TableHeader>
                  <TableRow>
                    <TableHead>Quiz</TableHead>
                    <TableHead>Wynik</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {userResults?.data.map((quiz) => (
                    <TableRow key={quiz.id}>
                      <TableCell>{quiz.quizTitle}</TableCell>
                      <TableCell>
                        {quiz.points} / {quiz.maxPoints}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
            {userResults?.data.length === 0 && (
              <p className='text-muted-foreground mx-auto my-3'>Nie masz jeszcze żadnych wyników.</p>
            )}
            {userResults && userResults.meta.totalPages > 1 && (
              <PaginationController
                page={userResults.meta.page}
                hasNextPage={userResults.meta.page < userResults.meta.totalPages}
                onPageChange={(page) => {
                  setResultsPage(page)
                }}
              />
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}

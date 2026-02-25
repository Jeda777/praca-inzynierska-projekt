import { Button, Card, CardContent, CardHeader, CardTitle, Progress, ProgressLabel, ProgressValue, Spinner } from '@/components/ui'
import { useTakeQuestion } from '@/hooks/useQuestionService'
import { useResolveQuiz, useTakeQuiz } from '@/hooks/useQuizService'
import { useGetQuizShare } from '@/hooks/useQuizShareService'
import { useSubmitAnswer } from '@/hooks/useUserAnswerService'
import { useUserStore } from '@/stores/user-store'
import { QuestionType } from '@/types/question-type.type'
import { type Quiz } from '@/types/quiz.interface'
import { Check } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'

const Take = () => {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { userData } = useUserStore()

  const [currentIndex, setCurrentIndex] = useState(0)
  const [isLocked, setIsLocked] = useState(false)
  const [totalTime, setTotalTime] = useState<number | null>(null)
  const [timeLeft, setTimeLeft] = useState<number | null>(null)
  const userAnswers = useRef<{ questionId: number; answerIds: number[] }[]>([])
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([])
  const [quizResult, setQuizResult] = useState<(Quiz & { score: number }) | null>(null)
  const solved = useRef(false)

  const {
    data: quizShare,
    isError: isQuizShareError,
    isLoading: isQuizShareLoading,
  } = useGetQuizShare(params.get('code') || undefined)
  const {
    data: quizData,
    isError: isQuizError,
    isLoading: isQuizLoading,
  } = useTakeQuiz(
    (params.get('id') ? Number(params.get('id')) : undefined) || quizShare?.quizId || undefined,
    params.get('code') || undefined,
  )
  const questionIds = quizData?.questions?.sort((a, b) => a.number - b.number)?.map((q) => q.id) || []
  const {
    data: questionData,
    isLoading: isQuestionLoading,
    isError: isQuestionError,
  } = useTakeQuestion(questionIds[currentIndex], params.get('code') || undefined)
  const { mutateAsync: mutateSubmitAnswer } = useSubmitAnswer()
  const { mutate: mutateResolveQuiz } = useResolveQuiz()

  useEffect(() => {
    if (!params.get('id') && !params.get('code')) {
      navigate('/')
    }
  }, [params])

  useEffect(() => {
    if (isQuizShareError) {
      toast.error('Nie można znaleźć tego quizu. Być może został usunięty lub udostępniony kod jest nieprawidłowy.')
      navigate('/')
    }
  }, [isQuizShareError])

  useEffect(() => {
    if (isQuizError) {
      toast.error('Nie można znaleźć tego quizu. Być może został usunięty.')
      navigate('/')
    }
  }, [isQuizError])

  useEffect(() => {
    if (isQuestionError) {
      toast.error('Nie można znaleźć tego pytania. Być może zostało usunięte.')
      navigate('/')
    }
  }, [isQuestionError])

  useEffect(() => {
    if (!questionData) return

    const time = questionData.time ?? quizData?.defaultTimePerQuestion
    if (!time) return
    setTotalTime(time)
    setTimeLeft(time)
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev === null) return null
        if (prev <= 1) {
          clearInterval(interval)
          handleTimeout()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [questionData])

  const handleAnswer = async () => {
    if (isLocked || !questionData) return

    setIsLocked(true)

    try {
      if (selectedAnswers.length > 0) {
        if (userData) {
          await mutateSubmitAnswer({
            questionId: questionData.id || 0,
            answerIds: selectedAnswers,
          })
        }
        userAnswers.current.push({
          questionId: questionData.id || 0,
          answerIds: selectedAnswers,
        })
        setSelectedAnswers([])
      }

      goToNextQuestion()
    } finally {
      setIsLocked(false)
    }
  }

  const handleTimeout = () => {
    handleAnswer()
  }

  const goToNextQuestion = () => {
    if (!quizData) return
    if (currentIndex + 1 >= questionIds.length) {
      if (solved.current === false) {
        mutateResolveQuiz(
          {
            id: quizData.id,
            code: params.get('code') || undefined,
            data: {
              answers: userAnswers.current,
            },
          },
          {
            onSuccess: (data) => {
              setQuizResult({
                ...data,
              })

              toast.success(`Quiz zakończony! Twój wynik: ${data.score}/${data.maxPoints}`)
            },
            onError: () => {
              toast.error('Wystąpił błąd podczas rozwiązywania quizu. Proszę spróbować ponownie.')
            },
          },
        )
        solved.current = true
      }
    } else {
      setCurrentIndex((prev) => prev + 1)
    }
  }

  const clearState = () => {
    setSelectedAnswers([])
    userAnswers.current = []
    setQuizResult(null)
    setCurrentIndex(0)
    solved.current = false
  }

  useEffect(() => {
    return () => {
      clearState()
    }
  }, [])

  useEffect(() => {
    return () => {
      clearState()
    }
  }, [params])

  return (
    <div>
      {(isQuizLoading || isQuizShareLoading || isQuestionLoading) && <Spinner className='size-20 mx-auto mt-20' />}
      {quizData && (
        <>
          <h1 className='text-2xl font-semibold mb-6'>{quizData.title}</h1>
          {questionData && !quizResult && (
            <>
              {totalTime !== null && timeLeft !== null && (
                <Progress className='mb-6' value={timeLeft} max={totalTime}>
                  <ProgressLabel>Pozostały czas</ProgressLabel>
                  <ProgressValue
                    render={(_) => (
                      <p className='text-muted-foreground ml-auto text-sm tabular-nums'>
                        {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                      </p>
                    )}
                  />
                </Progress>
              )}
              <Card>
                <CardHeader>
                  <CardTitle className='font-medium'>{questionData.content}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className='grid grid-cols-2 gap-2'>
                    {questionData.answers?.map((answer) => (
                      <Button
                        key={answer.id}
                        variant={selectedAnswers.includes(answer.id) ? 'secondary' : 'outline'}
                        className='text-left justify-start text-wrap wrap-break-word whitespace-break-spaces h-auto p-2 items-start'
                        onClick={() => {
                          if (questionData.type == QuestionType.MultipleChoice) {
                            if (selectedAnswers.includes(answer.id)) {
                              setSelectedAnswers((state) => state.filter((id) => id !== answer.id))
                            } else {
                              setSelectedAnswers((state) => [...state, answer.id])
                            }
                          } else {
                            setSelectedAnswers([answer.id])
                          }
                        }}
                        disabled={isLocked}
                      >
                        {answer.content}
                        {selectedAnswers.includes(answer.id) && <Check className='size-4 ml-auto' />}
                      </Button>
                    ))}
                  </div>
                  <Button onClick={handleAnswer} disabled={isLocked} className='mt-4'>
                    Następne
                  </Button>
                </CardContent>
              </Card>
            </>
          )}
          {quizResult && (
            <Card>
              <CardHeader>
                <CardTitle className='font-medium'>
                  Twój wynik: {quizResult.score}/{quizResult.maxPoints} (
                  {((quizResult.score / quizResult.maxPoints) * 100).toFixed(0)}%)
                </CardTitle>
              </CardHeader>
              <CardContent className='gap-6'>
                <Button onClick={() => navigate('/')} className='mt-4'>
                  Powrót do strony głównej
                </Button>

                <div className='flex flex-col gap-3'>
                  {quizResult!.questions!.map((question) => (
                    <Card key={question.id}>
                      <CardHeader>
                        <CardTitle className='font-medium text-base'>
                          Pytanie {question.number}: {question.content}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        {question.type === QuestionType.MultipleChoice && (
                          <p className='text-sm text-muted-foreground mb-2'>
                            {
                              question.answers?.filter(
                                (a) =>
                                  a.isCorrect &&
                                  userAnswers.current.find((ua) => ua.questionId === question.id)?.answerIds.includes(a.id),
                              ).length
                            }
                            /{question.answers?.filter((a) => a.isCorrect).length} odpowiedzi poprawnych
                          </p>
                        )}
                        <div className='flex flex-col gap-1.5'>
                          {question!.answers!.map((answer) => {
                            const isSelected = userAnswers.current
                              .find((ua) => ua.questionId === question.id)
                              ?.answerIds.includes(answer.id)
                            const isCorrect = answer.isCorrect
                            return (
                              <div
                                key={answer.id}
                                className={`p-2 rounded flex justify-between items-center ${isCorrect ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}
                              >
                                {answer.content}
                                {isSelected && <Check className='size-4' />}
                              </div>
                            )
                          })}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  )
}

export default Take

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from '@/components/layouts/MainLayout'
import ProtectedRoute from './components/ProtectedRoute'
import { lazy } from 'react'

const Home = lazy(() => import('@/pages/Home'))
const QuizEditor = lazy(() => import('@/pages/QuizEditor'))
const Profile = lazy(() => import('@/pages/Profile'))
const Take = lazy(() => import('@/pages/Take'))

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path='take' element={<Take />} />

          <Route element={<ProtectedRoute />}>
            <Route path='create/:id?' element={<QuizEditor />} />
            <Route path='profile' element={<Profile />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default Router

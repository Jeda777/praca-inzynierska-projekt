import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui'
import RegisterForm from './RegisterForm'
import LoginForm from './LoginForm'

interface props {
  isOpen: boolean
  onOpenChange: (v: boolean) => void
}

const AuthModal = ({ isOpen, onOpenChange }: props) => {
  const [isLoggingIn, setIsLoggingIn] = useState(true)
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isLoggingIn ? 'Logowanie' : 'Rejestracja'}</DialogTitle>
        </DialogHeader>
        {isLoggingIn ? (
          <LoginForm onRegisterClick={() => setIsLoggingIn(false)} onOpenChange={onOpenChange} />
        ) : (
          <RegisterForm onLoginClick={() => setIsLoggingIn(true)} onOpenChange={onOpenChange} />
        )}
      </DialogContent>
    </Dialog>
  )
}

export default AuthModal

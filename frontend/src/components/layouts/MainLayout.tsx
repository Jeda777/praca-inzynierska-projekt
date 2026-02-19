import { Outlet, Link } from 'react-router-dom'
import {
  Button,
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui'
import { PlusCircle, MessageCircleQuestion, Menu, LogIn, LogOut, User } from 'lucide-react'
import AuthModal from '../auth/AuthModal'
import { useState } from 'react'
import { useUserStore } from '@/stores/user-store'

export default function MainLayout() {
  const { userData, logout } = useUserStore()
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  return (
    <>
      {/* Navigation */}
      <header className='w-full border-b bg-background'>
        <div className='container mx-auto flex h-16 items-center justify-between px-4'>
          <Link to='/' className='flex items-center gap-2'>
            <div className='flex items-center gap-2 text-xl font-bold text-primary'>
              <MessageCircleQuestion className='h-8 w-8' />
              <span>QuizMaster</span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <div className='hidden md:flex items-center gap-6'>
            {userData != null ? (
              <>
                <Link to='/create'>
                  <Button>
                    <PlusCircle className='mr-2' />
                    Utwórz nowy quiz
                  </Button>
                </Link>
                <DropdownMenu>
                  <DropdownMenuTrigger>
                    <div className='h-8 w-8 rounded-full flex items-center justify-center overflow-hidden border border-primary'>
                      <p>{userData.username.charAt(0)}</p>
                    </div>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <Link to='/profile'>
                      <DropdownMenuItem className='cursor-pointer'>
                        <User /> Mój profil
                      </DropdownMenuItem>
                    </Link>
                    <DropdownMenuItem onClick={logout} className='text-destructive cursor-pointer'>
                      <LogOut /> Wyloguj się
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <Button onClick={() => setIsAuthModalOpen(true)}>
                <LogIn className='mr-2' />
                Zaloguj się
              </Button>
            )}
          </div>

          {/* Mobile navigation */}
          <Drawer direction='right'>
            <DrawerTrigger className='md:hidden'>
              <Menu className='size-6' />
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <Link to='/' className='flex items-center gap-2'>
                  <div className='flex items-center gap-2 text-xl font-bold text-primary'>
                    <MessageCircleQuestion className='h-8 w-8' />
                    <DrawerTitle className='text-xl font-bold text-primary'>QuizMaster</DrawerTitle>
                  </div>
                </Link>
              </DrawerHeader>

              <div className='p-4 flex flex-col gap-6'>
                {userData != null ? (
                  <div className='flex flex-col gap-3'>
                    <Link to='/create'>
                      <Button className='w-full'>
                        <PlusCircle className='mr-2' />
                        Utwórz nowy quiz
                      </Button>
                    </Link>
                    <Link to='/profile'>
                      <Button variant='secondary' className='w-full'>
                        <User /> Mój profil
                      </Button>
                    </Link>

                    <Button variant='destructive' className='w-full' onClick={logout}>
                      <LogOut /> Wyloguj się
                    </Button>
                  </div>
                ) : (
                  <Button className='w-full' onClick={() => setIsAuthModalOpen(true)}>
                    <LogIn className='mr-2' />
                    Zaloguj się
                  </Button>
                )}
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </header>

      {/* Main Content */}
      <div className='w-full overflow-auto flex-1 flex min-h-0'>
        <main className='container mx-auto px-4 py-8 md:py-12 flex-1 min-h-0'>
          <Outlet />
        </main>
      </div>

      {/* Footer */}
      <footer className='border-t bg-background py-6'>
        <div className='px-4 text-center text-sm text-muted-foreground'>
          <p>&copy; {new Date().getFullYear()} QuizMaster. Wszystkie prawa zastrzeżone.</p>
        </div>
      </footer>

      <AuthModal isOpen={isAuthModalOpen} onOpenChange={setIsAuthModalOpen} />
    </>
  )
}

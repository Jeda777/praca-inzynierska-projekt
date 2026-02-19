import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Router from './Router'
import { Toaster } from 'sonner'
import { TooltipProvider } from './components/ui'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster richColors />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  )
}

export default App

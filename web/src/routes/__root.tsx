import { Header } from '@/components/Header'
import { createRootRoute, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { Toaster } from 'sonner'

const RootLayout = () => (
  <>
    <Header />
    <div className='w-6xl h-full mx-auto p-4'>
      <Outlet />
    </div>
    <Toaster richColors position="top-right" />
    <TanStackRouterDevtools />
  </>
)

export const Route = createRootRoute({ component: RootLayout })
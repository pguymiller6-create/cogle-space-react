import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ClerkProvider } from '@clerk/react'
import { shadcn } from '@clerk/ui/themes'
import { TooltipProvider } from "@/components/ui/tooltip"
import App from './App.jsx'
import './index.css'

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!PUBLISHABLE_KEY) {
  throw new Error('Missing VITE_CLERK_PUBLISHABLE_KEY in .env')
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ClerkProvider
      publishableKey={PUBLISHABLE_KEY}
      afterSignOutUrl="/"
      appearance={{
        theme: shadcn,
        variables: {
          spacing: '0.75rem',
          fontSize: '0.8125rem',
        },
        options: {
          socialButtonsVariant: 'iconButton',
        },
        elements: {
          card: 'py-5 gap-3',
          header: 'gap-1',
          badge: 'hidden',
          lastAuthenticationStrategyBadge: 'hidden',
          footerAction: 'py-2',
          avatarBox: 'bg-background',
          avatarImage: 'bg-background',
        },
      }}
>
  <TooltipProvider delayDuration={200}>
    <App />
  </TooltipProvider>
    </ClerkProvider>
  </StrictMode>,
)
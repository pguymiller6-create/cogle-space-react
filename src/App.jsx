import { Show, SignInButton, SignUpButton, UserButton, useUser } from '@clerk/react'
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'

function App() {
  const { user } = useUser()

  return (
    <div className="min-h-svh p-8 font-sans">
      <header className="flex items-center justify-between -mt-4 -mb-2.5">
        <img src="/Cogle.svg" alt="Cogle Logo" className="h-10" />
          <div className="flex items-center gap-2">
          <Button className="hidden md:block" variant="outline" style={{ marginRight: '0.5rem' }}>About</Button>
          <Button className="hidden md:block" variant="outline" style={{ marginRight: '0.5rem' }}>Donations</Button>
          <Button className="hidden md:block" variant="outline" style={{ marginRight: '0.5rem' }}>Dashboard</Button>
          <Show when="signed-out">
            <SignInButton mode="modal">
              <Button variant="outline" style={{ marginRight: '0.5rem' }}>Sign In</Button>
            </SignInButton>
            <SignUpButton mode="modal">
              <Button>Get Started</Button>
            </SignUpButton>
          </Show>
          <Show when="signed-in">
            <Tooltip>
              <TooltipTrigger
                render={
                  <span
                    className="inline-flex"
                    onPointerEnter={(e) => {
                      const clear = (root) => {
                        root.querySelectorAll('[title]').forEach((n) => n.removeAttribute('title'))
                        root.querySelectorAll('*').forEach((n) => n.shadowRoot && clear(n.shadowRoot))
                      }
                      clear(e.currentTarget)
                    }}
                  />
                }
              >
                <UserButton
                appearance={{
                  elements: {
                    userButtonTrigger: "before:hidden hover:before:hidden focus:shadow-none",
                  },
                }} />
              </TooltipTrigger>
              <TooltipContent>
                <p>{user?.username || user?.primaryEmailAddress?.emailAddress}</p>
              </TooltipContent>
            </Tooltip>
          </Show>
        </div>
      </header>
      <hr className="-mx-8 my-6 border-t border-border" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  )
}

export default App
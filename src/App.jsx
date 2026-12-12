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
import Donate from './pages/Donate'
import Dashboard from './pages/Dashboard'
import Pagenotfound from './pages/Pagenotfound'
import Library from './pages/Library'

function App() {
  const { user } = useUser()

  return (
    <div className="min-h-svh p-8 font-sans">
      <header className="flex items-center justify-between -mt-4 -mb-2.5">
        <Link to="/">
          <img src="/Cogle.svg" alt="Cogle Logo" className="h-10" />
        </Link>
          <div className="flex items-center gap-2">
            <Link to="/Library">
              <Button className="hidden md:block" variant="outline" style={{ marginRight: '0.5rem' }}>Library</Button>
            </Link>
            <Link to="/Donate">
              <Button className="hidden md:block" variant="outline" style={{ marginRight: '0.5rem' }}>Donations</Button>
            </Link>
            <Link to="/Dashboard">
              <Button className="hidden md:block" variant="outline" style={{ marginRight: '0.5rem' }}>Dashboard</Button>
            </Link>
            <div className="hidden md:block h-5 w-[1px] bg-border mx-1" aria-hidden="true" />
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
        <Route path="/About" element={<About />} />
        <Route path="/Donate" element={<Donate />} />
        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="/Library" element={<Library />} />
        <Route path="*" element={<Pagenotfound />} />
      </Routes>
    </div>
  )
}

export default App
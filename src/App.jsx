import { Show, SignInButton, UserButton, useUser } from '@clerk/react'
import { Button } from "@/components/ui/button"
import './App.css'

function App() {
  const { user } = useUser()

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <img src="/Cogle.svg" alt="Cogle Logo" style={{ height: '40px' }} />

        <div>
          <Show when="signed-out">
            <SignInButton mode="modal">
              <Button style={{ padding: '0.5rem 1rem', cursor: 'pointer', backgroundColor: '#E59A54', color: 'white', border: 'none', borderRadius: '4px' }}>
                Sign In
              </Button>
            </SignInButton>
          </Show>

          <Show when="signed-in">
            <UserButton />
          </Show>
        </div>
      </header>

      <main style={{ marginTop: '1rem' }}>
        <Show when="signed-out">
          <p>Welcome! Sign in to access the Cogle library.</p>
        </Show>

        <Show when="signed-in">
          <p>Welcome back, {user?.username || user?.primaryEmailAddress?.emailAddress}!</p>
        </Show>
      </main>
    </div>
  )
}

export default App
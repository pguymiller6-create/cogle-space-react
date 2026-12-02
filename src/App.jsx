import { Show, SignInButton, UserButton, useUser } from '@clerk/react'
import './App.css'

function App() {
  const { user } = useUser()

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Cogle Space</h1>

        <div>
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}>
                Sign In
              </button>
            </SignInButton>
          </Show>

          <Show when="signed-in">
            <UserButton />
          </Show>
        </div>
      </header>

      <main style={{ marginTop: '2rem' }}>
        <Show when="signed-out">
          <p>Welcome! Sign in to access your Cogle Space dashboard.</p>
        </Show>

        <Show when="signed-in">
          <p>Welcome back, {user?.firstName || user?.primaryEmailAddress?.emailAddress}!</p>
        </Show>
      </main>
    </div>
  )
}

export default App
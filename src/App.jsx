import { SignedIn, SignedOut, SignInButton, UserButton, useUser } from '@clerk/clerk-react'
import './App.css'

function App() {
  const { user } = useUser()

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Cogle Space</h1>

        <div>
          <SignedOut>
            <SignInButton mode="modal">
              <button style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}>
                Sign In
              </button>
            </SignInButton>
          </SignedOut>

          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>
      </header>

      <main style={{ marginTop: '2rem' }}>
        <SignedOut>
          <p>Welcome! Sign in to access your Cogle Space dashboard.</p>
        </SignedOut>

        <SignedIn>
          <p>Welcome back, {user?.firstName || user?.primaryEmailAddress?.emailAddress}!</p>
        </SignedIn>
      </main>
    </div>
  )
}

export default App
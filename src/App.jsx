import { Show, SignInButton, UserButton, useUser } from '@clerk/react'
import { Button } from "@/components/ui/button"

function App() {
  const { user } = useUser()

  return (
    <div className="min-h-svh p-8 font-sans">
      <header className="flex items-center justify-between">
        <img src="/Cogle.svg" alt="Cogle Logo" className="h-10" />

        <div>
          <Show when="signed-out">
            <SignInButton mode="modal">
              <Button>Sign In</Button>
            </SignInButton>
          </Show>

          <Show when="signed-in">
            <UserButton />
          </Show>
        </div>
      </header>

      <main className="mt-6">
        <Show when="signed-out">
          <p className="text-muted-foreground">
            Welcome! Sign in to access the Cogle library.
          </p>
        </Show>

        <Show when="signed-in">
          <p>
            Welcome back, {user?.username || user?.primaryEmailAddress?.emailAddress}!
          </p>
        </Show>
      </main>
    </div>
  )
}

export default App
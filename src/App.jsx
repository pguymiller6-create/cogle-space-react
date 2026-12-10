import { Show, SignInButton, UserButton, useUser } from '@clerk/react'
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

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
import { Show, SignInButton, UserButton, useUser } from '@clerk/react'
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Card, CardContent } from './components/ui/card'

function App() {
  const { user } = useUser()

  return (
    <div className="min-h-svh p-8 font-sans">
      <header className="flex items-center justify-between">
        <img src="/Cogle.svg" alt="Cogle Logo" className="h-10" />

        <div>
          <Button variant="outline" style={{ marginRight: '0.5rem' }}>About</Button>
          <Button variant="outline" style={{ marginRight: '0.5rem' }}>Donations</Button>
          <Button variant="outline" style={{ marginRight: '0.5rem' }}>Dashboard</Button>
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
      <h1 className="text-foreground" style={{ fontSize: '2rem', margin: '1rem 0' }}>Your frontend made easy.</h1>
      <main className="mt-6">
        <Show when="signed-out">
        </Show>
        <div style={{ display: 'flex', flexWrap: 'wrap balance', gap: '1rem', justifyContent: 'space-between' }}>
          <Card style={{ marginTop: '1rem', padding: '1rem', width: '31%' }}>
            <CardContent>
              <h2>Heading: Card 1</h2>
              <p>Lorem ipsum dolor sit amet consectetur adipiscing elit quisque faucibus ex sapien vitae pellentesque sem placerat in id cursus mi pretium tellus duis.</p>
            </CardContent>
          </Card>
                    <Card style={{ marginTop: '1rem', padding: '1rem', width: '31%' }}>
            <CardContent>
              <h2>Heading: Card 2</h2>
              <p>Lorem ipsum dolor sit amet consectetur adipiscing elit quisque faucibus ex sapien vitae pellentesque sem placerat in id cursus mi pretium tellus duis.</p>
            </CardContent>
          </Card>
                    <Card style={{ marginTop: '1rem', padding: '1rem', width: '31%' }}>
            <CardContent>
              <h2>Heading: Card 3</h2>
              <p>Lorem ipsum dolor sit amet consectetur adipiscing elit quisque faucibus ex sapien vitae pellentesque sem placerat in id cursus mi pretium tellus duis.</p>
            </CardContent>
          </Card>
        </div>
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
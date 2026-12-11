import { Show, SignInButton, SignUpButton, UserButton, useUser } from '@clerk/react'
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
      <header className="flex items-center justify-between -mt-4 -mb-2.5">
        <img src="/Cogle.svg" alt="Cogle Logo" className="h-10" />
          <div className="flex items-center gap-2">
          <Button className="hidden md:block" variant="default" style={{ marginRight: '0.5rem', backgroundColor: '#4faedf', border: '1px solid #4faedf' }}>About</Button>
          <Button className="hidden md:block" variant="default" style={{ marginRight: '0.5rem', backgroundColor: '#4faedf', border: '1px solid #4faedf' }}>Donations</Button>
          <Button className="hidden md:block" variant="default" style={{ marginRight: '0.5rem', backgroundColor: '#4faedf', border: '1px solid #4faedf' }}>Dashboard</Button>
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
      <h1 className="text-foreground" style={{ fontSize: '2.3rem', margin: '1rem 0', marginTop: '9rem' }}>
        <strong>
          <span className="md:hidden">Front-end Web <br /> Development made easy</span>
          <span className="hidden md:inline">Your Front-end Web <br /> Development made easy.</span>
        </strong>
      </h1>
      <p className="text-muted-foreground" style={{ fontSize: '1.25rem', marginBottom: '1.25rem', marginTop: '-1.25rem' }}>Cogle is a library of pre-built, customizable components for your next project.</p>
      <Button variant="default">Get Started</Button>
      <Button variant="outline" style={{ marginLeft: '0.5rem' }}>Learn More</Button>
      <main className="mt-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="mt-4 p-4">
            <CardContent>
              <h2 style={{ fontSize: '1.25rem', margin: '0 0 0.5rem 0' }}>Heading: Card 1</h2>
              <p className="text-muted-foreground">
                Lorem ipsum dolor sit amet consectetur adipiscing elit quisque faucibus ex sapien vitae pellentesque sem placerat in id cursus mi pretium tellus duis.
              </p>
              <Button variant="default" style={{ marginTop: '0.5rem' }}>Learn More</Button>
            </CardContent>
          </Card>
                    <Card  className="mt-4 p-4">
            <CardContent>
              <h2 style={{ fontSize: '1.25rem', margin: '0 0 0.5rem 0' }}>Heading: Card 2</h2>
              <p className="text-muted-foreground">
                Lorem ipsum dolor sit amet consectetur adipiscing elit quisque faucibus ex sapien vitae pellentesque sem placerat in id cursus mi pretium tellus duis.
              </p>
              <Button variant="default" style={{ marginTop: '0.5rem' }}>Learn More</Button>
            </CardContent>
          </Card>
                    <Card  className="mt-4 p-4">
            <CardContent>
              <h2 style={{ fontSize: '1.25rem', margin: '0 0 0.5rem 0' }}>Heading: Card 3</h2>
              <p className="text-muted-foreground">
                Lorem ipsum dolor sit amet consectetur adipiscing elit quisque faucibus ex sapien vitae pellentesque sem placerat in id cursus mi pretium tellus duis.
              </p>
              <Button variant="default" style={{ marginTop: '0.5rem' }}>Learn More</Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

export default App
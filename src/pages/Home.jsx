import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Show, SignUpButton } from '@clerk/react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      <h1 className="text-foreground" style={{ fontSize: '2.3rem', margin: '1rem 0', marginTop: '9rem' }}>
        <strong>
          <span className="md:hidden">Front-end Web <br /> Development made easy</span>
          <span className="hidden md:inline">Your Front-end Web <br /> Development made easy.</span>
        </strong>
      </h1>
      <p className="text-muted-foreground" style={{ fontSize: '1.25rem', marginBottom: '1.25rem', marginTop: '-1.25rem' }}>
        Cogle is a library of pre-built, customizable components for your next project.
      </p>
      <Show when="signed-out">
        <SignUpButton mode="modal">
          <Button variant="default">Get Started</Button>
        </SignUpButton>
      </Show>
      <Show when="signed-in">
        <Button>Explore the library</Button>
      </Show>
      <Link to="/About">
        <Button variant="outline" style={{ marginLeft: '0.5rem' }}>Learn More</Button>
      </Link>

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
          <Card className="mt-4 p-4">
            <CardContent>
              <h2 style={{ fontSize: '1.25rem', margin: '0 0 0.5rem 0' }}>Heading: Card 2</h2>
              <p className="text-muted-foreground">
                Lorem ipsum dolor sit amet consectetur adipiscing elit quisque faucibus ex sapien vitae pellentesque sem placerat in id cursus mi pretium tellus duis.
              </p>
              <Button variant="default" style={{ marginTop: '0.5rem' }}>Learn More</Button>
            </CardContent>
          </Card>
          <Card className="mt-4 p-4">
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
    </>
  )
}
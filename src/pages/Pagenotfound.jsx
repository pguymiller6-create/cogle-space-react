import { Link } from 'react-router-dom'
import { Button } from "@/components/ui/button"

export default function Pagenotfound() {
  return (
    <div className="mt-12">
      <h1 className="text-3xl font-bold">Error 404</h1>
      <p className="text-muted-foreground mt-2">
        The page you are looking for does not exist.
      </p>
      <Button variant="default" style={{ marginTop: '1rem' }}>
        <Link to="/">Go back home</Link>
      </Button>
    </div>
  )
}

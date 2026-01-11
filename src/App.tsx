import { Outlet } from 'react-router'
import { Container, Header } from './ui/index'

function App() {
  return (
    <div className="app">
      <Header />
      <Container>
        <Outlet />
      </Container>
    </div>
  )
}

export default App

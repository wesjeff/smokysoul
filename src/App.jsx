import './App.css'
import Navbar  from './components/Navbar/Navbar.jsx'
import Hero   from './components/Hero/Hero.jsx'
import About  from './components/About/About.jsx'
import Menu   from './components/Menu/Menu.jsx'
import Events from './components/Events/Events.jsx'
import Footer from './components/Footer/Footer.jsx'

function App() {
  return (
    <>
      <Navbar  />
      <Hero    />
      <About   />
      <Menu    />
      <Events  />
      <Footer  />
    </>
  )
}

export default App
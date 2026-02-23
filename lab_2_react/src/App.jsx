import Header from './components/Header'
import About from './components/About'
import Skills from './components/Skills'
import Contacts from './components/Contacts'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <About />
        <Skills />
        <Contacts />
      </main>
      <Footer />
    </>
  )
}

export default App
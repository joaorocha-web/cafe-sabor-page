import './App.css'
import Header from './Header.jsx'
import Hero from './Hero.jsx'
import ScrollSections from './ScrollSections.jsx'

const whatsApp = "https://wa.me/32991263739";
function App() {
  
  return (
    <>
      <Header whatsApp={whatsApp}/>
      <main>
        
        <Hero whatsApp={whatsApp}/>
        <ScrollSections whatsApp={whatsApp}/>
      </main>
    </>
  )
}

export default App

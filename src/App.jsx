import Navbar from './components/Navbar'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import ActionWeek from './components/ActionWeek'
import ForCompanies from './components/ForCompanies'
import Addresses from './components/Addresses'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <ActionWeek />
        <ForCompanies />
        <Addresses />
      </main>
      <Footer />
    </div>
  )
}

export default App

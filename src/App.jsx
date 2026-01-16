import Navbar from './components/Navbar'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import ForCompanies from './components/ForCompanies'
import ForUsers from './components/ForUsers'
import ParticipatingCompanies from './components/ParticipatingCompanies'
import ImpactCounter from './components/ImpactCounter'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <ForCompanies />
        <ForUsers />
        <ParticipatingCompanies />
        <ImpactCounter />
      </main>
      <Footer />
    </div>
  )
}

export default App

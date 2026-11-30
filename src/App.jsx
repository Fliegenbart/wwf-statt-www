import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Potential from './components/Potential'
import HowItWorks from './components/HowItWorks'
import ActionPage from './components/ActionPage'
import Matching from './components/Matching'
import Reach from './components/Reach'
import Total from './components/Total'
import Tech from './components/Tech'
import Trust from './components/Trust'
import Pilot from './components/Pilot'
import Closing from './components/Closing'
import Footer from './components/Footer'

function App() {
  return (
    // Wer im System "Bewegung reduzieren" eingestellt hat, bekommt keine Animationen.
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen">
        <Navbar />
        <main>
          <Hero />
          <Potential />
          <HowItWorks />
          <ActionPage />
          <Matching />
          <Reach />
          <Total />
          <Tech />
          <Trust />
          <Pilot />
          <Closing />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App

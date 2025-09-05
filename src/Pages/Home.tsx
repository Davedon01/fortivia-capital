import React from 'react'
import HeroSectionA from '../Components/HeroSectionA'
import CryptoTicker from '../Components/CryptoTicker'
import AboutSection from '../Components/AboutSection'
import TradeConfidence from '../Components/TradeConfidence'
import CryptoTable from '../Components/CryptoTable'
import SimpleSteps from '../Components/SimpleSteps'
import VideoPresentation from '../Components/VideoPresentation'
import StrategySection from '../Components/StrategySection'
// import NavBar from '../Components/NavBar'

function Home() {
  return (
    <div>
        {/* Navbar  */}
        {/* <NavBar /> */}
        {/* Hero Section A */}
        <section>
            <HeroSectionA />
            <CryptoTicker />
            <AboutSection />
            <TradeConfidence />
            <CryptoTable />
            <SimpleSteps />
            <VideoPresentation />
            <StrategySection />
        </section>
    </div>
  )
}

export default Home
import Footer from "./pages/Footer"
import ExploreMore from "./components/ExploreMore"
import Header from "./components/Header"
import InfoCards from "./components/InfoCards"
import ShowBanner from "./components/ShowBanner"
import DownloadApp from "./pages/DownloadApp"
import FAQSection from "./pages/FAQSection"
import FlightRoutes from "./pages/FlitesRoutes"
import OffersSection from "./pages/OfferSection"

function App() {
  return (
    <div className="bg-gray-300">
      <div
        className="w-full h-screen bg-[url('https://imgak.mmtcdn.com/pwa_v3/pwa_commons_assets/desktop/bg6.jpg')] bg-center bg-cover bg-no-repeat"
      >
        <Header />
      </div>
      <div className="h-screen w-full relative py-20">
        <ExploreMore />
        <ShowBanner />
      </div>
      <div className="w-full">
        <OffersSection />
        <InfoCards/>
        <DownloadApp/>
        <FlightRoutes/>
        <FAQSection/>
        <Footer/>
      </div>
    </div>
  )
}

export default App

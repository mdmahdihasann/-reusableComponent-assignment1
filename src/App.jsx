import { CompaniesLogo } from "./components/Section-Components/CompaniesLogo";
import { FAQ } from "./components/Section-Components/FAQ";
import { Footer } from "./components/Section-Components/Footer";
import { Header } from "./components/Section-Components/Header";
import { HeroSection } from "./components/Section-Components/HeroSection";
import { Pricing } from "./components/Section-Components/Pricing";
import { ServiceOne } from "./components/Section-Components/ServiceOne";
import { ServiceTwo } from "./components/Section-Components/ServiceTwo";
import { Testimonial } from "./components/Section-Components/Testimonial";
import Trial from "./components/Section-Components/Trial";

export default function App(){
  return(
    <>
      <body class="bg-gray-100 min-h-screen flex flex-col">
        <Header/>
        <HeroSection/>
        <CompaniesLogo/>
        <ServiceOne/>
        <ServiceTwo/>
        <Testimonial/>
        <Pricing/>
        <FAQ/>
        <Trial/>
        <Footer/>
      </body>
    </>
  )
}
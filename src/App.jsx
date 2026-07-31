import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Services from "./sections/Services";
import Menu from "./sections/Menu";
import Chef from "./sections/Chef";
import Gallery from "./sections/Gallery";
import Booking from "./sections/Booking";
import Contact from "./sections/Contact";
import WhyChooseUs from "./sections/WhyChooseUs";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
       <Services />
         <Menu />
          <Chef />
           <Gallery />
            <Booking />
             <Contact />
             <WhyChooseUs />
             <Footer />
             <WhatsAppButton />
             <ScrollToTop />



    
    </>
  );
}

export default App;
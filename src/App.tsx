import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Notebooks from "./components/Notebooks";
import Location from "./components/Location";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="wrap">
      <Header />
      <Hero />
      <Services />
      <Notebooks />
      <Location />
      <Footer />
    </div>
  );
}

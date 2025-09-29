import Header from "./components/Header";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import AllFeatures from "./sections/AllFeatures";
import TwoCards from "./sections/TwoCards";
import Companies from "./sections/Companies";
import Subscribe from "./sections/Subscribe";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />

      <main className="pt-20 scroll-smooth">
        <section id="home">
          <Hero />
        </section>

        <section id="services">
          <Services />
        </section>

        <section id="features">
          <AllFeatures />
        </section>

        <section id="cards">
          <TwoCards />
        </section>

        <section id="companies">
          <Companies />
        </section>

        <section id="subscribe">
          <Subscribe />
        </section>

        <Footer />
      </main>
    </>
  );
}

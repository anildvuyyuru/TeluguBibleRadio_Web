import { useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Welcome from "./components/Welcome";
import Programs from "./components/Programs";
import AboutFounder from "./components/AboutFounder";
import AboutUs from "./components/AboutUs";
import Footer from "./components/Footer";

function App() {
  const [hash, setHash] = useState(window.location.hash);
  const isAboutUs = hash === "#about-us";

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (isAboutUs) {
      window.scrollTo(0, 0);
    } else if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [hash, isAboutUs]);

  return (
    <>
      <Header />
      <main>
        {isAboutUs ? (
          <AboutUs />
        ) : (
          <>
            <Hero />
            <Welcome />
            <Programs />
            <AboutFounder />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}

export default App;

import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Directions from "./components/Directions.jsx";
import Companies from "./components/Companies.jsx";
import Production from "./components/Production.jsx";
import Brands from "./components/Brands.jsx";
import News from "./components/News.jsx";
import CTA from "./components/CTA.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Header />
      <Hero />
      <Directions />
      <Companies />
      <Production />
      <Brands />
      <News />
      <CTA />
      <Footer />
    </>
  );
}

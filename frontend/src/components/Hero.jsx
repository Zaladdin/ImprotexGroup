import { useTranslation } from "react-i18next";
import { BRANDS } from "../data.js";

export default function Hero() {
  const { t } = useTranslation();
  const label = t("partners_label");
  const strip = [...Array(2)].flatMap(() => [label, ...BRANDS]);

  return (
    <section className="hero" style={{ paddingBottom: 0 }}>
      <div className="wrap">
        <div className="mono hero-kick"><span>{t("hero_kick")}</span></div>
        <h1>
          <span>{t("hero_h1a")}</span>
          <br />
          <span className="accent">{t("hero_h1b")}</span>
        </h1>
        <p className="hero-lead">{t("hero_lead")}</p>
        <div className="hero-cta">
          <a className="btn btn-primary" href="#directions">
            {t("hero_cta1")} <span className="arw">→</span>
          </a>
          <a className="btn btn-ghost" href="#companies">{t("hero_cta2")}</a>
        </div>
        <div className="hero-stats">
          <div className="stat"><div className="num">1991</div><div className="mono lbl">{t("stat1")}</div></div>
          <div className="stat"><div className="num">5</div><div className="mono lbl">{t("stat2")}</div></div>
          <div className="stat"><div className="num">8</div><div className="mono lbl">{t("stat3")}</div></div>
          <div className="stat"><div className="num">15+</div><div className="mono lbl">{t("stat4")}</div></div>
        </div>
      </div>
      <div className="ticker" style={{ marginTop: 70 }}>
        <div className="ticker-track">
          {strip.map((item, i) => (
            <span key={i}>{item === label ? <b>{label}</b> : item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

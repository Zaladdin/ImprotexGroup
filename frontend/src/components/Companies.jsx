import { useTranslation } from "react-i18next";
import { COMPANIES } from "../data.js";

export default function Companies() {
  const { t } = useTranslation();
  return (
    <section className="on-light" id="companies">
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <div className="mono eyebrow">{t("co_eyebrow")}</div>
            <h2>{t("co_title")}</h2>
          </div>
          <p>{t("co_sub")}</p>
        </div>
        <div className="co-grid reveal">
          {COMPANIES.map((c) => (
            <div className="co" key={c.name}>
              <div className="co-top">
                <span className="co-name">{c.name}</span>
                <span className="co-year">{c.year}</span>
              </div>
              <div className="co-brands">{t(c.blurb)}</div>
              <a className="co-link" href={c.url} target={c.url.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                {t("visit")} <span className="arw">↗</span>
              </a>
            </div>
          ))}
          <div className="co soon">
            <div className="co-top">
              <span className="co-name">{t("co6n")}</span>
              <span className="co-year">—</span>
            </div>
            <div className="co-brands">{t("co6")}</div>
            <span className="co-link">{t("co6l")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

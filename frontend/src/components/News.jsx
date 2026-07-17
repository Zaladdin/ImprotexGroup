import { useTranslation } from "react-i18next";
import { NEWS } from "../data.js";

export default function News() {
  const { t } = useTranslation();
  return (
    <section className="on-light" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <div className="mono eyebrow">{t("nw_eyebrow")}</div>
            <h2>{t("nw_title")}</h2>
          </div>
        </div>
        <div className="news-grid reveal">
          {NEWS.map((n) => (
            <a className="news" href="#" key={n.title}>
              <div className="date">{n.date}</div>
              <h4>{t(n.title)}</h4>
              <div className="cat">{t(n.cat)}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

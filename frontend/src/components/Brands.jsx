import { useTranslation } from "react-i18next";
import { BRANDS } from "../data.js";

export default function Brands() {
  const { t } = useTranslation();
  return (
    <section className="on-light">
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <div className="mono eyebrow">{t("br_eyebrow")}</div>
            <h2>{t("br_title")}</h2>
          </div>
          <p>{t("br_sub")}</p>
        </div>
        <div className="brands-wall reveal">
          {BRANDS.map((b) => (
            <div className="brand-cell" key={b}>{b}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

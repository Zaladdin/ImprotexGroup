import { useTranslation } from "react-i18next";
import { DIRECTIONS } from "../data.js";

export default function Directions() {
  const { t } = useTranslation();
  return (
    <section className="on-dark" id="directions">
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <div className="mono eyebrow">{t("dir_eyebrow")}</div>
            <h2>{t("dir_title")}</h2>
          </div>
          <p>{t("dir_sub")}</p>
        </div>
        <div className="register reveal">
          {DIRECTIONS.map((d) => (
            <a className="reg-row" href={d.href} key={d.num}>
              <div className="reg-num">{d.num}</div>
              <div>
                <div className="reg-name">{t(d.key + "n")}</div>
                <div className="reg-desc">{t(d.key + "d")}</div>
              </div>
              <div className="reg-arw">→</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

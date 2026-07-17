import { useTranslation } from "react-i18next";

export default function Production() {
  const { t } = useTranslation();
  return (
    <section className="prod" id="production">
      <div className="wrap grid2">
        <div className="reveal">
          <div className="mono" style={{ color: "var(--amber)" }}>{t("prod_eyebrow")}</div>
          <h2>{t("prod_title_a")} <span className="accent">{t("prod_title_b")}</span></h2>
          <p>{t("prod_lead")}</p>
          <div className="facts">
            <div className="fact"><span className="k">2013</span><span className="v">{t("pf1")}</span></div>
            <div className="fact"><span className="k">Hardox</span><span className="v">{t("pf2")}</span></div>
            <div className="fact"><span className="k">ADEX</span><span className="v">{t("pf3")}</span></div>
          </div>
        </div>
        <aside className="prod-aside reveal">
          <div className="mono tag">{t("rev_tag")}</div>
          <h3>{t("rev_title")}</h3>
          <p>{t("rev_text")}</p>
          <div className="revival">
            <span className="chip">Revival-T</span>
            <span className="chip">Revival-P</span>
          </div>
        </aside>
      </div>
    </section>
  );
}

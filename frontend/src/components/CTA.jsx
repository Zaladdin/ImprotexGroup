import { useTranslation } from "react-i18next";

export default function CTA() {
  const { t } = useTranslation();
  return (
    <section className="cta-band" id="contact" style={{ padding: "64px 0" }}>
      <div className="wrap">
        <h2>{t("cta_title")}</h2>
        <a className="btn btn-dark" href="#">
          {t("cta_btn")} <span className="arw">→</span>
        </a>
      </div>
    </section>
  );
}

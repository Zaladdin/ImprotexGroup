import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer>
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <a className="brand" href="#"><span className="b1">IMPROTEX</span><span className="b2">Group</span></a>
            <p>{t("foot_about")}</p>
          </div>
          <div className="foot-col">
            <h5>{t("foot_c1")}</h5>
            <a href="https://www.improtexmotors.com/" target="_blank" rel="noopener noreferrer">Improtex Motors</a>
            <a href="https://itb.az/" target="_blank" rel="noopener noreferrer">Trucks &amp; Buses</a>
            <a href="https://www.improtex-industries.az/" target="_blank" rel="noopener noreferrer">Industries</a>
            <a href="https://imagro.az/" target="_blank" rel="noopener noreferrer">Imagro</a>
          </div>
          <div className="foot-col">
            <h5>{t("foot_c2")}</h5>
            <a href="#">{t("nav_about")}</a>
            <a href="#directions">{t("nav_activity")}</a>
            <a href="#production">{t("nav_production")}</a>
            <a href="#">{t("nav_career")}</a>
          </div>
          <div className="foot-col">
            <h5>{t("foot_c3")}</h5>
            <p>+994 12 526 02 00</p>
            <p>*0200</p>
            <a href="mailto:info@improtex.az">info@improtex.az</a>
          </div>
        </div>
        <div className="foot-bottom">
          <p>{t("foot_rights")}</p>
          <p className="mono">Made in Azerbaijan</p>
        </div>
      </div>
    </footer>
  );
}

import { Fragment } from "react";
import { useTranslation } from "react-i18next";
import logo from "../assets/logo.png";

const NAV = [
  ["nav_about", "#"],
  ["nav_activity", "#directions"],
  ["nav_companies", "#companies"],
  ["nav_production", "#production"],
  ["nav_career", "#"],
  ["nav_contact", "#contact"]
];
const LANGS = ["az", "en", "ru"];

export default function Header() {
  const { t, i18n } = useTranslation();
  return (
    <header>
      <div className="wrap nav">
        <a className="brand" href="#" aria-label="Improtex Group">
          <img className="brand-logo" src={logo} alt="Improtex Group" />
        </a>
        <nav className="nav-links" aria-label="Menu">
          {NAV.map(([key, href]) => (
            <a key={key} href={href}>{t(key)}</a>
          ))}
        </nav>
        <div className="lang" role="group" aria-label="Language">
          {LANGS.map((l, i) => (
            <Fragment key={l}>
              <button
                aria-pressed={i18n.language === l}
                onClick={() => i18n.changeLanguage(l)}
              >
                {l.toUpperCase()}
              </button>
              {i < LANGS.length - 1 && <span>/</span>}
            </Fragment>
          ))}
        </div>
        <button className="burger" aria-label="Menu"><i></i><i></i><i></i></button>
      </div>
    </header>
  );
}

import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "../styles/navbar.css";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [status, setStatus] = useState(false);
  const { t, i18n } = useTranslation();
  const nextLanguage = i18n.resolvedLanguage === "bg" ? "en" : "bg";

  const toogle = () => {
    setStatus(!status);
  };

  const navigate = useNavigate();
  const location = useLocation();

  const navigation = (id) => {
    if (location.pathname === "/")
      return document.getElementById(id).scrollIntoView();

    navigate("/", { state: { scrollTo: id } });
  };

  const changeLanguage = () => {
    i18n.changeLanguage(nextLanguage);
  };

  return (
    <nav className="navbar">
      <span className="name" onClick={() => navigation("hero")}>
        <img src="/logo.svg" alt="Venelin Hristov" width={32} height={32} />
      </span>

      <ul className={`links ${status ? "open" : "closed"}`}>
        <li className="li-element">
          <span onClick={() => navigation("about")}>{t("navbar.about")}</span>
        </li>
        <li className="li-element">
          <span onClick={() => navigation("services")}>{t("navbar.services")}</span>
        </li>
        <li className="li-element">
          <span onClick={() => navigation("feedback")}>{t("navbar.feedback")}</span>
        </li>
        <li className="li-element">
          <span onClick={() => navigation("contact")}>{t("navbar.contact")}</span>
        </li>
      </ul>

      <div className="nav-actions">
        <button
          type="button"
          className="language-button"
          onClick={changeLanguage}
          aria-label={nextLanguage === "bg" ? "Switch to Bulgarian" : "Switch to English"}
        >
          {nextLanguage === "bg" ? "BG" : "EN"}
        </button>

        <button className="nav-btn" aria-label={t("navbar.toggleMenu")} onClick={toogle}>
          {status ? <X /> : <Menu />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

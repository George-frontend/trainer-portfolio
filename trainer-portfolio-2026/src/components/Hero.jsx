import "../styles/hero.css";
import { Award } from "lucide-react";
import { useTranslation } from "react-i18next";

const Hero = () => {
  const { t } = useTranslation();
  return (
    <section id="hero" className="hero">
      <p className="primary-p">
        <Award size={14} /> {t("hero.badge")}
      </p>

      <h1 className="hero-h1">
        {t("hero.titleBefore")}
        <span className="h1-span">{t("hero.titleHighlight")}</span>
      </h1>

      <p className="secondary-p">
        {t("hero.description")}
      </p>

      <div className="actions">
        <a href="#contact" className="primary-btn">
          {t("hero.bookNow")}
        </a>
        <a href="#services" className="secondary-btn">
          {t("hero.viewServices")}
        </a>
      </div>

      <hr className="line" />

      <div className="elements">
        <div className="children-elements">
          <span>30+</span>
          <p>{t("hero.clientsCoached")}</p>
        </div>

        <div className="children-elements">
          <span>83%</span>
          <p>{t("hero.successRate")}</p>
        </div>

        <div className="children-elements">
          <span>12+</span>
          <p>{t("hero.monthsExperience")}</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;

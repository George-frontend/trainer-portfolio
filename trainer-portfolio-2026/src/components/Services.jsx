import "../styles/services.css";
import { Link } from "react-router-dom";
import { Minus, Dumbbell, Monitor, Utensils, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";

const Services = () => {
  const { t } = useTranslation();
  return (
    <section id="services" className="services">
      <div className="desktop-services">
        <div className="mobile-services">
          <span className="primary-span">
            <Minus /> {t("services.label")} <Minus />
          </span>

          <h2 className="services-h2">{t("services.title")}</h2>

          <p>
            {t("services.description")}
          </p>
        </div>

        <div className="cards-services">
          <article className="card">
            <span className="icon">
              <Dumbbell size={16} />
            </span>

            <span className="card-span">{t("services.inPersonLabel")}</span>

            <h3 className="card-title">{t("services.inPersonTitle")}</h3>

            <p className="card-p">
              {t("services.inPersonDescription")}
            </p>

            <Link to="/programs/one-on-one-coaching" className="card-link">
              {t("services.viewMore")} <ChevronRight size={14} />
            </Link>
          </article>

          <article className="card">
            <span className="icon">
              <Monitor size={16} />
            </span>

            <span className="card-span">{t("services.onlineLabel")}</span>

            <h3 className="card-title">{t("services.onlineTitle")}</h3>

            <p className="card-p">
              {t("services.onlineDescription")}
            </p>

            <Link to="/programs/remote-coaching" className="card-link">
              {t("services.viewMore")} <ChevronRight size={14} />
            </Link>
          </article>

          <article className="card">
            <span className="icon">
              <Utensils size={16} />
            </span>

            <span className="card-span">{t("services.nutritionLabel")}</span>

            <h3 className="card-title">{t("services.nutritionTitle")}</h3>

            <p className="card-p">
              {t("services.nutritionDescription")}
            </p>

            <Link to="/programs/nutrition-guidance" className="card-link">
              {t("services.viewMore")} <ChevronRight size={14} />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Services;

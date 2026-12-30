import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Utensils,
  Target,
  Award,
  Check,
  Clock,
  BarChart2,
  Calendar,
  Droplet,
} from "lucide-react";
import "../styles/program-pages.css";
import { useTranslation } from "react-i18next";

const NutritionGuidance = () => {
  const { t } = useTranslation();
  return (
    <>
      <section className="program-hero">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} /> {t("programCommon.backToHome")}
        </Link>

        <span className="program-icon">
          <Utensils />
        </span>

        <span className="program-label">{t("nutrition.label")}</span>

        <h1 className="program-h1">{t("nutrition.title")}</h1>

        <p className="program-description">
          {t("nutrition.description")}
        </p>
      </section>

      <section className="program-features">
        <span className="primary-span">{t("programCommon.whatYouGet")}</span>

        <h2 className="features-h2">{t("programCommon.everythingIncluded")}</h2>

        <div className="features-grid">
          <article className="feature-card">
            <span className="feature-icon">
              <Target />
            </span>

            <h3 className="feature-title">{t("nutrition.features.strategyTitle")}</h3>

            <p className="feature-p">
              {t("nutrition.features.strategyDescription")}
            </p>
          </article>

          <article className="feature-card">
            <span className="feature-icon">
              <Award />
            </span>

            <h3 className="feature-title">{t("nutrition.features.methodsTitle")}</h3>

            <p className="feature-p">
              {t("nutrition.features.methodsDescription")}
            </p>
          </article>

          <article className="feature-card">
            <span className="feature-icon">
              <Check />
            </span>

            <h3 className="feature-title">{t("nutrition.features.deprivationTitle")}</h3>

            <p className="feature-p">
              {t("nutrition.features.deprivationDescription")}
            </p>
          </article>

          <article className="feature-card">
            <span className="feature-icon">
              <Clock />
            </span>

            <h3 className="feature-title">{t("nutrition.features.stressTitle")}</h3>

            <p className="feature-p">
              {t("nutrition.features.stressDescription")}
            </p>
          </article>

          <article className="feature-card">
            <span className="feature-icon">
              <BarChart2 />
            </span>

            <h3 className="feature-title">{t("nutrition.features.trackingTitle")}</h3>

            <p className="feature-p">
              {t("nutrition.features.trackingDescription")}
            </p>
          </article>

          <article className="feature-card">
            <span className="feature-icon">
              <Calendar />
            </span>

            <h3 className="feature-title">{t("nutrition.features.adjustmentsTitle")}</h3>

            <p className="feature-p">
              {t("nutrition.features.adjustmentsDescription")}
            </p>
          </article>

          <article className="feature-card">
            <span className="feature-icon">
              <Droplet />
            </span>

            <h3 className="feature-title">{t("nutrition.features.bloodTestsTitle")}</h3>

            <p className="feature-p">
              {t("nutrition.features.bloodTestsDescription")}
            </p>
          </article>
        </div>
      </section>

      <section className="program-offers">
        <div className="special-offers">
          <h3 className="offers-title">
            <Award size={16} /> {t("programCommon.specialOffers")}
          </h3>

          <div className="offers-grid">
            <div className="offer-card">
              <span className="offer-badge">-10%</span>

              <span className="offer-name">{t("programCommon.threeMonthPrepay")}</span>

              <p className="offer-description">
                {t("nutrition.offers.threeMonthDescription")}
              </p>
            </div>

            <div className="offer-card">
              <span className="offer-badge">-15%</span>

              <span className="offer-name">{t("programCommon.sixMonthPrepay")}</span>

              <p className="offer-description">
                {t("nutrition.offers.sixMonthDescription")}
              </p>
            </div>

            <div className="offer-card">
              <span className="offer-badge free">{t("programCommon.free")}</span>

              <span className="offer-name">{t("programCommon.firstSessionFree")}</span>

              <p className="offer-description">
                {t("nutrition.offers.firstSessionDescription")}
              </p>
            </div>
          </div>
        </div>

        <Link to="/" state={{ scrollTo: "contact" }} className="primary-btn">
          {t("programCommon.bookFreeSession")}
        </Link>
      </section>
    </>
  );
};

export default NutritionGuidance;

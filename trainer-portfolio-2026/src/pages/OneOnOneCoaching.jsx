import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Dumbbell,
  Award,
  Calendar,
  Target,
  BarChart2,
} from "lucide-react";
import "../styles/program-pages.css";
import { useTranslation } from "react-i18next";

const OneOnOneCoaching = () => {
  const { t } = useTranslation();
  return (
    <>
      <section className="program-hero">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} /> {t("programCommon.backToHome")}
        </Link>

        <div className="hero-badges">
          <span className="program-icon">
            <Dumbbell />
          </span>

          <span className="free-session-badge">
            <Award size={14} /> {t("programCommon.firstSessionFree")}
          </span>
        </div>

        <span className="program-label">{t("oneOnOne.label")}</span>

        <h1 className="program-h1">{t("oneOnOne.title")}</h1>

        <p className="program-description">
          {t("oneOnOne.description")}
        </p>
      </section>

      <section className="program-features">
        <span className="primary-span">{t("programCommon.whatYouGet")}</span>

        <h2 className="features-h2">{t("programCommon.everythingIncluded")}</h2>

        <div className="features-grid">
          <article className="feature-card">
            <span className="feature-icon">
              <Award />
            </span>

            <h3 className="feature-title">{t("oneOnOne.features.firstSessionTitle")}</h3>

            <p className="feature-p">
              {t("oneOnOne.features.firstSessionDescription")}
            </p>
          </article>

          <article className="feature-card">
            <span className="feature-icon">
              <Calendar />
            </span>

            <h3 className="feature-title">{t("oneOnOne.features.flexibleTitle")}</h3>

            <p className="feature-p">
              {t("oneOnOne.features.flexibleDescription")}
            </p>
          </article>

          <article className="feature-card">
            <span className="feature-icon">
              <Target />
            </span>

            <h3 className="feature-title">{t("oneOnOne.features.individualTitle")}</h3>

            <p className="feature-p">
              {t("oneOnOne.features.individualDescription")}
            </p>
          </article>

          <article className="feature-card">
            <span className="feature-icon">
              <BarChart2 />
            </span>

            <h3 className="feature-title">{t("oneOnOne.features.progressTitle")}</h3>

            <p className="feature-p">
              {t("oneOnOne.features.progressDescription")}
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
                {t("oneOnOne.offers.threeMonthDescription")}
              </p>
            </div>

            <div className="offer-card">
              <span className="offer-badge">-15%</span>

              <span className="offer-name">{t("programCommon.sixMonthPrepay")}</span>

              <p className="offer-description">
                {t("oneOnOne.offers.sixMonthDescription")}
              </p>
            </div>

            <div className="offer-card">
              <span className="offer-badge free">{t("programCommon.free")}</span>

              <span className="offer-name">{t("programCommon.firstSessionFree")}</span>

              <p className="offer-description">
                {t("oneOnOne.offers.firstSessionDescription")}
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

export default OneOnOneCoaching;

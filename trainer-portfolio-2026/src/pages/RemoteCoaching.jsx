import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Monitor,
  Target,
  Users,
  BarChart2,
  Calendar,
  Award,
} from "lucide-react";
import "../styles/program-pages.css";
import { useTranslation } from "react-i18next";

const RemoteCoaching = () => {
  const { t } = useTranslation();
  return (
    <>
      <section className="program-hero">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} /> {t("programCommon.backToHome")}
        </Link>

        <span className="program-icon">
          <Monitor />
        </span>

        <span className="program-label">{t("remote.label")}</span>

        <h1 className="program-h1">{t("remote.title")}</h1>

        <p className="program-description">
          {t("remote.description")}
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

            <h3 className="feature-title">{t("remote.features.individualTitle")}</h3>

            <p className="feature-p">
              {t("remote.features.individualDescription")}
            </p>
          </article>

          <article className="feature-card">
            <span className="feature-icon">
              <Calendar />
            </span>

            <h3 className="feature-title">{t("remote.features.anywhereTitle")}</h3>

            <p className="feature-p">
              {t("remote.features.anywhereDescription")}
            </p>
          </article>

          <article className="feature-card">
            <span className="feature-icon">
              <Users />
            </span>

            <h3 className="feature-title">{t("remote.features.communicationTitle")}</h3>

            <p className="feature-p">
              {t("remote.features.communicationDescription")}
            </p>
          </article>

          <article className="feature-card">
            <span className="feature-icon">
              <BarChart2 />
            </span>

            <h3 className="feature-title">{t("remote.features.trackingTitle")}</h3>

            <p className="feature-p">
              {t("remote.features.trackingDescription")}
            </p>
          </article>

          <article className="feature-card">
            <span className="feature-icon">
              <Monitor />
            </span>

            <h3 className="feature-title">{t("remote.features.videoTitle")}</h3>

            <p className="feature-p">
              {t("remote.features.videoDescription")}
            </p>
          </article>
        </div>

        <div className="requirements-card">
          <span className="feature-icon">
            <Target />
          </span>

          <div className="requirements-content">
            <h3 className="requirements-title">{t("remote.features.requirementsTitle")}</h3>

            <span className="requirement-item">
              {" "}
              {t("remote.features.videoRequirement")}
            </span>

            <span className="requirement-item">
              {" "}
              {t("remote.features.weightsRequirement")}
            </span>
          </div>
        </div>
      </section>

      <hr className="program-line" />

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
                {t("remote.offers.threeMonthDescription")}
              </p>
            </div>

            <div className="offer-card">
              <span className="offer-badge">-15%</span>

              <span className="offer-name">{t("programCommon.sixMonthPrepay")}</span>

              <p className="offer-description">
                {t("remote.offers.sixMonthDescription")}
              </p>
            </div>

            <div className="offer-card">
              <span className="offer-badge free">{t("programCommon.free")}</span>

              <span className="offer-name">{t("programCommon.firstSessionFree")}</span>

              <p className="offer-description">
                {t("remote.offers.firstSessionDescription")}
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

export default RemoteCoaching;

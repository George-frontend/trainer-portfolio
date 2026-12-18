import "../styles/about.css";
import poster from "../assets/images/about-poster.jpg";
import video from "../assets/videos/about.mp4";
import { Minus } from "lucide-react";
import { useTranslation } from "react-i18next";

const About = () => {
  const { t } = useTranslation();
  return (
    <section id="about" className="about">
      <div className="video">
        <video
          src={video}
          poster={poster}
          controls
          playsInline
          preload="metadata"
          aria-label={t("about.videoLabel")}
        />
      </div>

      <div className="desktop-about">
        <div className="mobile-about">
          <span className="primary-span">
            <Minus /> {t("about.label")}
          </span>

          <h2 className="about-h2">{t("about.title")}</h2>

          <p>
            {t("about.description1")}
          </p>

          <p>
            {t("about.description2")}
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;

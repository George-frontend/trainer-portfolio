import { Phone } from "lucide-react";
import "../styles/contact.css";
import { useTranslation } from "react-i18next";

const Contact = () => {
  const { t } = useTranslation();
  return (
    <section id="contact" className="contact">
      <h2 className="contact-h2">{t("contact.title")}</h2>

      <p className="contact-p">
        {t("contact.description")}
      </p>

      <a href="tel:+359877742858" className="phone">
        <Phone size={12} /> +359 87 7742 858
      </a>
    </section>
  );
};

export default Contact;

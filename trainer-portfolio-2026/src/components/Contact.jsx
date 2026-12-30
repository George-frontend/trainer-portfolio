import "../styles/contact.css";
import { useTranslation } from "react-i18next";
import { PopupButton } from "react-calendly";

const Contact = () => {
  const { t } = useTranslation();
  return (
    <section id="contact" className="contact">
      <h2 className="contact-h2">{t("contact.title")}</h2>

      <p className="contact-p">
        {t("contact.description")}
      </p>

      <PopupButton
        className="pop-up-button"
        url="https://calendly.com/venelinhristov06/meet-with-me"
        rootElement={document.getElementById("root")}
        text="Book Now"
      />
    </section>
  );
};

export default Contact;

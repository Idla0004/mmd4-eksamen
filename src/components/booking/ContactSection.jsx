import ContactForm from "../contact/ContactForm";

const ContactSection = ({ title }) => {
  return (
    <section className="contact-form-section">
      <h2>
        Contact me to book your in-person reading
      </h2>
      <div className="contact-wrapper">
        <ContactForm title={" "} />
      </div>
    </section>
  );
};

export default ContactSection;

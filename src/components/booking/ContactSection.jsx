import ContactForm from "../contact/ContactForm";

const ContactSection = ({ title }) => {
  return (
    <section className="contact-form-section">
      <h2>
        Contact me to book your in-person reading
      </h2>
      <div className="contact-wrapper">
        <ContactForm
          title={
            "If you are looking to get a reading face to face, fill out the fields below so we can get in touch. Let me know in your message what you are looking to get out of the reading."
          }
        />
      </div>
    </section>
  );
};

export default ContactSection;

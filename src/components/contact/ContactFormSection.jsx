import ContactForm from "./ContactForm";
import MoonMailForm from "./MoonMailForm";

const ContactFormSection = () => {
  return (
    <section className="contact-section">
      <div className="contact-wrapper">
        <div className="contact-info">
          <h1>Contact</h1>
          <h3>
            Do you want to get in touch with me or
            book me for work?
          </h3>
          <p>
            Please fill out the form below! Don't
            forget to write a message about what
            your inquiry is about.
          </p>
          <p>Thank you in advance..</p>
        </div>
        <ContactForm
          title={"Get in touch with Mariia"}
        ></ContactForm>
        <MoonMailForm></MoonMailForm>
      </div>
    </section>
  );
};

export default ContactFormSection;

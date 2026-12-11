import ContactForm from "./ContactForm";
import MoonMailForm from "./MoonMailForm";

const ContactFormSection = () => {
  return (
    <section className="contact-section">
      <div className="contact-wrapper">
        <h1>Contact</h1>
        <ContactForm
          title={"Get in touch with Mariia"}
        ></ContactForm>
        <MoonMailForm></MoonMailForm>
      </div>
    </section>
  );
};

export default ContactFormSection;

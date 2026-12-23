import React from "react";
import styles from "./ContactSection.module.css";
import Section from "~/src/components/ui/Section/Section";

const ContactSection: React.FC = () => {
  return (
    <Section>
      <div className={styles.section}>
        <div>
          <h2>Get in Touch</h2>
          <h3>
            Email:{" "}
            <a href="mailto:ankushkalra2@gmail.com">ankushkalra2@gmail.com</a>
          </h3>
          <p>
            If you have any inquiries or just want to say hi, please use the
            contact form!
          </p>
        </div>
        <div className={styles.projects}>
          <form>
            <input type="text" placeholder="Name" />
            <input type="text" placeholder="Message" />
            <input type="submit" value="Send" />
          </form>
        </div>
      </div>
    </Section>
  );
};

export default ContactSection;

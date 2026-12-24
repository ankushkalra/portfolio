import React, { useActionState } from "react";
import styles from "./ContactSection.module.css";
import Section from "~/src/components/ui/Section/Section";
import Input from "../ui/Input/Input";
import Button from "../ui/Button/Button";
import SplitSection from "~/src/components/ui/SplitSection/SplitSection";

const ContactSection: React.FC = () => {
  const [data, action, isPending] = useActionState(saveUser, undefined);
  return (
    <Section>
      <SplitSection title="Get in Touch">
        <div className={styles.projects}>
          <h2>
            Email:{" "}
            <a
              className={styles["email-link"]}
              href="mailto:ankushkalra2@gmail.com"
            >
              ankushkalra2@gmail.com
            </a>
          </h2>
          <form className={styles["contact-form"]} action={action}>
            <h2>
              If you have any inquiries or just want to say hi, please use the
              contact form!
            </h2>
            <Input label="Name" name="name" type="text" defaultValue="" />
            <Input label="Message" name="message" type="text" defaultValue="" />
            <Button type="submit">Send</Button>
            {isPending && <span>Loading...</span>}
            {data?.error && <span style={{ color: "red" }}>{data?.error}</span>}
            {data?.message && (
              <span style={{ color: "green" }}>{data?.message}</span>
            )}
          </form>
        </div>
      </SplitSection>
    </Section>
  );
};

async function saveUser(previousState: unknown, formData: FormData) {
  const name = formData.get("name");
  const message = formData.get("message");

  if (name === "" || message === "") {
    return { error: "please fill both field to submit" };
  }

  return {
    message: "Thanks for your message. I will get back to you shortly.",
  };
}
export default ContactSection;

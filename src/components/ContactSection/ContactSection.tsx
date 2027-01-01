import React, { useActionState } from "react";
import styles from "./ContactSection.module.css";
import Section from "~/src/components/ui/Section/Section";
import Input from "../ui/Input/Input";
import Button from "../ui/Button/Button";
import SplitSection from "~/src/components/ui/SplitSection/SplitSection";
import { useSubmitContactForm } from "~/src/api/contactFormApi";

interface ContactFormState {
  status: "idle" | "success" | "error";
  statusMessage: string;
  name: string;
  email: string;
  message: string;
}

const initialState: ContactFormState = {
  status: "idle",
  statusMessage: "",
  name: "",
  email: "",
  message: "",
};

const ContactSection: React.FC = () => {
  const { mutateAsync } = useSubmitContactForm();

  async function handleContactAction(
    _prevState: ContactFormState,
    formData: FormData
  ): Promise<ContactFormState> {
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !message || !email) {
      return {
        status: "error",
        statusMessage: "Please fill all the required field to submit",
        name,
        email,
        message,
      };
    }

    try {
      await mutateAsync({ name, email, message });
      return {
        status: "success",
        statusMessage:
          "Thanks for your message. I will get back to you shortly.",
        name: "",
        email: "",
        message: "",
      };
    } catch (err) {
      return {
        status: "error",
        statusMessage:
          err instanceof Error ? err.message : "Something went wrong.",
        name,
        email,
        message,
      };
    }
  }

  const [data, action, isPending] = useActionState(
    handleContactAction,
    initialState
  );
  return (
    <Section>
      <SplitSection title="Get in Touch">
        <div className={styles.projects}>
          <h2 className={styles.heading}>
            Email:{" "}
            <a
              className={styles["email-link"]}
              href="mailto:ankushkalra2@gmail.com"
            >
              ankushkalra2@gmail.com
            </a>
          </h2>
          <form className={styles["contact-form"]} action={action}>
            <h2 className={styles.heading}>
              If you have any inquiries or just want to say hi, please use the
              contact form!
            </h2>
            <Input
              label="Name *"
              name="name"
              type="text"
              autoComplete="name"
              defaultValue={data.name}
            />
            <Input
              label="Email *"
              name="email"
              type="text"
              autoComplete="email"
              defaultValue={data.email}
            />
            <Input
              label="Message *"
              name="message"
              type="textarea"
              defaultValue={data.message}
            />
            <Button type="submit">Send</Button>
            {isPending && <span>Loading...</span>}
            {data?.status === "error" && (
              <span className={styles.error}>{data?.statusMessage}</span>
            )}
            {data?.status === "success" && (
              <span className={styles.success}>{data?.statusMessage}</span>
            )}
          </form>
        </div>
      </SplitSection>
    </Section>
  );
};

export default ContactSection;

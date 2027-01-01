import { useMutation } from "@tanstack/react-query";
import { getContactFormsApiBaseUrl } from "../config/api";
import { ApiContactForm, ContactForm } from "../types/contact-form";

const CONTACT_FORMS_API_BASE_URL = getContactFormsApiBaseUrl();

const mapContactFormFromApi = (
  apiContactForm: ApiContactForm
): ContactForm => ({
  id: apiContactForm.id,
  name: apiContactForm.name,
  email: apiContactForm.email,
  message: apiContactForm.message,
  createdAt: apiContactForm.created_at,
});

export const submitContactForm = async (
  data: ContactForm
): Promise<ContactForm> => {
  const response = await fetch(CONTACT_FORMS_API_BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    // TODO: log error
    throw new Error(
      `Failed to submit contact form: ${response.status} ${response.statusText}`
    );
  }

  const result: ApiContactForm = await response.json();
  return mapContactFormFromApi(result);
};

export const useSubmitContactForm = () => {
  return useMutation({
    mutationFn: submitContactForm,
  });
};

// import { useQuery } from "@tanstack/react-query";
import { getContactFormsApiBaseUrl } from "../config/api";
import { ApiContactForm, ContactForm } from "../types/contact-form";

const CONTACT_FORMS_API_BASE_URL = getContactFormsApiBaseUrl();
// const CONTACT_FORMS_QUERY_KEY = ["notes"];

const mapContactFormFromApi = (
  apiContactForm: ApiContactForm
): ContactForm => ({
  id: apiContactForm.id,
  name: apiContactForm.name,
  message: apiContactForm.message,
  createdAt: apiContactForm.created_at,
});

export const submitContactForm = async (
  data: ContactForm
): Promise<ContactForm> => {
  const res = await fetch(CONTACT_FORMS_API_BASE_URL, {
    method: "POST",
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    // TODO: log error
    throw new Error(
      `Failed to submit contact form: ${res.status} ${res.statusText}`
    );
  }

  const result: ApiContactForm = await res.json();
  return mapContactFormFromApi(result);
};

// export const useFetchContactForms = () => {
//   return useQuery({
//     queryKey: CONTACT_FORMS_QUERY_KEY,
//     queryFn: fetchContactForms,
//     refetchOnMount: true,
//     refetchOnWindowFocus: true,
//     staleTime: 1000 * 60 * 5, // cache for 5 minutes
//   });
// };

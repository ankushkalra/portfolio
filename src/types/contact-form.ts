export type ContactForm = {
  id?: string;
  name: string;
  email: string;
  message: string;
  createdAt?: string;
};

export type ApiContactForm = {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
};

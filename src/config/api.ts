export const getApiBaseUrl = () => {
  return process.env.API_BASE_URL ?? "http://localhost:8000";
};

export const getNotesApiBaseUrl = () => {
  return getApiBaseUrl() + "/notes";
};

export const getContactFormsApiBaseUrl = () => {
  return getApiBaseUrl() + "/contact-forms";
};

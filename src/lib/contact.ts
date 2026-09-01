export type ContactFormValues = {
  name: string;
  email: string;
  collaboration: string;
  projectUrl: string;
  message: string;
  botcheck: string;
};

export type ContactErrors = Partial<Record<keyof ContactFormValues, string>>;

export const validateContactForm = (values: ContactFormValues): ContactErrors => {
  const errors: ContactErrors = {};
  if (!values.name.trim()) errors.name = "Add your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Use a valid email.";
  if (!values.collaboration.trim()) errors.collaboration = "Tell me what kind of collaboration this is.";
  if (!values.message.trim()) errors.message = "Add a short message.";
  if (values.projectUrl && !/^https?:\/\//i.test(values.projectUrl.trim())) {
    errors.projectUrl = "Use a full URL, including https://.";
  }
  if (values.botcheck) errors.botcheck = "Thanks.";
  return errors;
};

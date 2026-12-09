import { useState } from "react";
import type { ContactFormValues } from "@/lib/contact";
import { validateContactForm } from "@/lib/contact";
import { identifyLead, trackRegistrationComplete } from "@/lib/tracking";

const WEB3FORMS_ACCESS_KEY = "b42c34a3-58d0-4fb7-be5b-8e95e5b4b672";
const initialForm: ContactFormValues = { name: "", email: "", collaboration: "", projectUrl: "", message: "", botcheck: "" };

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const update = (name: keyof ContactFormValues, value: string) => { setForm((current) => ({ ...current, [name]: value })); setErrors((current) => ({ ...current, [name]: "" })); };
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateContactForm(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setState("sending");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, signal: controller.signal, body: JSON.stringify({ access_key: WEB3FORMS_ACCESS_KEY, name: form.name.trim(), email: form.email.trim(), service: form.collaboration, project_url: form.projectUrl.trim(), message: form.message.trim(), botcheck: form.botcheck, subject: `Technical collaboration from ${form.name.trim()}` }) });
      const data = await response.json().catch(() => ({ success: false }));
      if (!response.ok || !data.success) throw new Error("Submission failed");
      identifyLead(form.email.trim());
      trackRegistrationComplete();
      setState("success");
    } catch { setState("error"); } finally { window.clearTimeout(timeout); }
  };
  if (state === "success") return <div className="form-success" role="status"><p className="annotation">ship note received</p><h2>Thanks. I’ll read it closely.</h2><p>Your message is on its way. Nothing else follows this form.</p><button className="text-button" type="button" onClick={() => { setForm(initialForm); setState("idle"); }}>Send another note</button></div>;
  const inputClass = (field: string) => `form-input ${errors[field] ? "has-error" : ""}`;
  return <form className="contact-form" onSubmit={submit} noValidate>
    <div className="honeypot" aria-hidden="true"><label htmlFor="botcheck">Leave this empty</label><input id="botcheck" name="botcheck" value={form.botcheck} onChange={(event) => update("botcheck", event.target.value)} tabIndex={-1} autoComplete="off" /></div>
    <div className="form-field"><label htmlFor="name">Name</label><input className={inputClass("name")} id="name" name="name" value={form.name} onChange={(event) => update("name", event.target.value)} autoComplete="name" required />{errors.name && <span className="form-error">{errors.name}</span>}</div>
    <div className="form-field"><label htmlFor="email">Email</label><input className={inputClass("email")} id="email" name="email" type="email" value={form.email} onChange={(event) => update("email", event.target.value)} autoComplete="email" required />{errors.email && <span className="form-error">{errors.email}</span>}</div>
    <div className="form-field"><label htmlFor="collaboration">What kind of collaboration?</label><select className={`form-input ${errors.collaboration ? "has-error" : ""}`} id="collaboration" name="collaboration" value={form.collaboration} onChange={(event) => update("collaboration", event.target.value)} required><option value="">Choose one</option><option>AI / agentic infrastructure</option><option>Developer tooling or SDKs</option><option>Technical research or education</option><option>AI × Web3 / fintech</option><option>Something else</option></select>{errors.collaboration && <span className="form-error">{errors.collaboration}</span>}</div>
    <div className="form-field"><label htmlFor="projectUrl">Project URL <span>(optional)</span></label><input className={inputClass("projectUrl")} id="projectUrl" name="projectUrl" type="url" value={form.projectUrl} onChange={(event) => update("projectUrl", event.target.value)} placeholder="https://" />{errors.projectUrl && <span className="form-error">{errors.projectUrl}</span>}</div>
    <div className="form-field"><label htmlFor="message">Message</label><textarea className={inputClass("message")} id="message" name="message" rows={6} value={form.message} onChange={(event) => update("message", event.target.value)} placeholder="What are you building, and where is the friction?" required />{errors.message && <span className="form-error">{errors.message}</span>}</div>
    {state === "error" && <p className="form-error form-error-global" role="alert">The form could not send this time. Try again or use Telegram.</p>}
    {errors.botcheck && <span className="sr-only">{errors.botcheck}</span>}
    <button className="button button-primary form-submit" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send ship note"}</button>
    <p className="form-note">By sending, you agree to be contacted about this request. Nothing else follows this form.</p>
  </form>;
}

import { describe, expect, it } from "vitest";
import { validateContactForm, type ContactFormValues } from "@/lib/contact";

const valid: ContactFormValues = {
  name: "Endy",
  email: "hello@example.com",
  collaboration: "Developer tooling",
  projectUrl: "",
  message: "I would like to compare notes on an agentic system.",
  botcheck: "",
};

describe("contact form validation", () => {
  it("accepts a complete technical collaboration request", () => {
    expect(validateContactForm(valid)).toEqual({});
  });

  it("returns field errors and ignores honeypot submissions", () => {
    expect(validateContactForm({ ...valid, name: "", email: "bad", message: "", botcheck: "1" })).toEqual({
      name: "Add your name.",
      email: "Use a valid email.",
      message: "Add a short message.",
      botcheck: "Thanks.",
    });
  });

  it("requires a collaboration context", () => {
    expect(validateContactForm({ ...valid, collaboration: "" }).collaboration).toBe("Tell me what kind of collaboration this is.");
  });
});

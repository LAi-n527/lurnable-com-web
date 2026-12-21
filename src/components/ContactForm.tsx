"use client";
import { useEffect, useState } from "react";

const TYPES = [
  { value: "student_parent", label: "Student or Parent" },
  { value: "school_college", label: "School or College" },
  { value: "aspiring_advisor", label: "Aspiring Advisor" },
  { value: "other", label: "Something Else" },
];
const PROGRAMMES: Record<string, string> = { advisory: "Advisory", ucp: "UCP", uep: "UEP", polymaths: "Polymaths" };

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [programme, setProgramme] = useState<string>("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("programme")?.toLowerCase() ?? "";
    if (PROGRAMMES[p]) setProgramme(PROGRAMMES[p]);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const data = {
      fullName: String(f.get("fullName") ?? "").trim(),
      email: String(f.get("email") ?? "").trim(),
      phone: String(f.get("phone") ?? "").trim(),
      enquiryType: String(f.get("enquiryType") ?? ""),
      message: String(f.get("message") ?? "").trim(),
    };
    const errs: Record<string, string> = {};
    if (data.fullName.length < 2) errs.fullName = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = "Please enter a valid email address.";
    if (!data.enquiryType) errs.enquiryType = "Please choose one.";
    if (data.message.length < 10) errs.message = "Please tell us a little more (at least 10 characters).";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    if (programme) data.message = `Programme: ${programme}\n\n${data.message}`;
    setState("sending");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, phone: data.phone || undefined }) });
      setState(r.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="contact-done" role="status">
        <h3>Message Received</h3>
        <p>Thank you for reaching out. We'll get back to you within one working day, or WhatsApp us for a faster reply.</p>
      </div>
    );
  }

  const err = (k: string) => errors[k] ? <span className="field-err" id={`${k}-err`}>{errors[k]}</span> : null;
  return (
    <form className="form" onSubmit={submit} noValidate>
      {programme && <p className="form-note">Enquiring About <b>{programme}</b></p>}
      <div className="form-row">
        <label>Full Name<input name="fullName" autoComplete="name" required aria-invalid={!!errors.fullName} aria-describedby="fullName-err" />{err("fullName")}</label>
        <label>Email Address<input name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby="email-err" />{err("email")}</label>
      </div>
      <div className="form-row">
        <label><span>Phone or WhatsApp <i>(Optional)</i></span><input name="phone" type="tel" autoComplete="tel" /></label>
        <label>I Am a…
          <select name="enquiryType" required defaultValue={programme ? "student_parent" : ""} key={programme} aria-invalid={!!errors.enquiryType} aria-describedby="enquiryType-err">
            <option value="" disabled>Select One</option>
            {TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>{err("enquiryType")}
        </label>
      </div>
      <label>Message<textarea name="message" rows={5} required aria-invalid={!!errors.message} aria-describedby="message-err" />{err("message")}</label>
      {state === "error" && <p className="field-err" role="alert">Something went wrong. Please try again or reach us on WhatsApp.</p>}
      <p className="form-note">We use these details only to reply to you. See our <a href="/privacy">Privacy Policy</a>.</p>
      <button type="submit" className="btn btn-ink" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send Message"}</button>
    </form>
  );
}

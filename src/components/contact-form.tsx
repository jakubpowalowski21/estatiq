"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CircleCheck } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Wpisz imię.").max(100, "Imię może mieć do 100 znaków."),
  email: z.string().trim().max(200).pipe(z.email("Wpisz poprawny adres e-mail.")),
  subject: z.string().trim().min(3, "Wpisz temat wiadomości.").max(140, "Temat może mieć do 140 znaków."),
  message: z.string().trim().min(10, "Wpisz co najmniej 10 znaków.").max(2000, "Wiadomość może mieć do 2000 znaków."),
  consent: z.boolean().refine(Boolean, "Potwierdź zapoznanie się z informacją o wersji demo."),
});

type ContactValues = z.infer<typeof contactSchema>;
const successMessage = "To formularz demonstracyjny. Wiadomość nie została wysłana.";

export function ContactForm({ subject = "", buttonLabel = "Wyślij wiadomość" }: { subject?: string; buttonLabel?: string }) {
  const id = useId();
  const [submitted, setSubmitted] = useState(false);
  const { handleSubmit, register, formState: { errors } } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject, message: "", consent: false },
  });

  function field(name: "name" | "email" | "subject" | "message", label: string, type = "text", autoComplete?: string) {
    const fieldProps = {
      id: id + name,
      "aria-invalid": !!errors[name],
      "aria-describedby": errors[name] ? id + name + "-error" : undefined,
      ...register(name),
    };
    return <div className={"contact-field contact-" + name}>
      <label htmlFor={fieldProps.id}>{label}</label>
      {name === "message" ? <textarea {...fieldProps} rows={5} maxLength={2000} /> : <input {...fieldProps} type={type} autoComplete={autoComplete} maxLength={name === "email" ? 200 : name === "subject" ? 140 : 100} />}
      {errors[name] && <span id={id + name + "-error"} role="alert" className="field-error">{errors[name]?.message}</span>}
    </div>;
  }

  return (
    <form className="contact-form" noValidate onChange={() => { if (submitted) setSubmitted(false); }} onSubmit={handleSubmit(() => setSubmitted(true))}>
      <div className="contact-fields">{field("name", "Imię", "text", "given-name")}{field("email", "E-mail", "email", "email")}{field("subject", "Temat")}{field("message", "Wiadomość")}</div>
      <div className="consent-field">
        <label><input type="checkbox" aria-invalid={!!errors.consent} aria-describedby={errors.consent ? id + "consent-error" : undefined} {...register("consent")} /> <span>Potwierdzam, że zapoznałam/em się z <Link href="/polityka-prywatnosci" target="_blank" rel="noopener">informacją o wersji demo</Link>.</span></label>
        {errors.consent && <span id={id + "consent-error"} className="field-error" role="alert">{errors.consent.message}</span>}
      </div>
      <button className="btn btn-primary" type="submit">{buttonLabel} <ArrowUpRight size={18} /></button>
      {submitted && <p className="form-success" role="status"><CircleCheck size={21} />{successMessage}</p>}
    </form>
  );
}

"use client";

import Link from "next/link";
import { LoaderCircle } from "lucide-react";
import { FormEvent, useState } from "react";
import { trackAnalyticsEvent } from "@/lib/analytics";
import { formatPhone, phonePattern } from "@/lib/phone";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [consent, setConsent] = useState(false);
  const [nameError, setNameError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [consentError, setConsentError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validName = name.trim().length >= 2;
    const validPhone = phonePattern.test(phone);
    setNameError(validName ? "" : "Укажите имя — не менее двух символов.");
    setPhoneError(validPhone ? "" : "Введите номер в формате +7 (999) 999-99-99.");
    setConsentError(consent ? "" : "Подтвердите согласие на обработку персональных данных.");
    setSubmitError("");
    if (!validName || !validPhone || !consent) return;

    const endpoint = process.env.NEXT_PUBLIC_LEAD_ENDPOINT;
    if (!endpoint) {
      setSubmitError("Приём заявок через сайт пока не подключён. Пожалуйста, позвоните нам по номеру выше.");
      return;
    }

    setIsSubmitting(true);
    trackAnalyticsEvent("lead_submit");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), phone, comment: comment.trim(), source: "contacts_page" }),
      });
      if (!response.ok) throw new Error("Lead endpoint rejected the request");
      setSubmitted(true);
      trackAnalyticsEvent("lead_success");
    } catch {
      setSubmitError("Не удалось отправить заявку. Пожалуйста, попробуйте ещё раз или позвоните нам по номеру выше.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) return <p role="status" className="contacts-form__status">Спасибо! Мы получили заявку и скоро свяжемся с вами.</p>;

  return <form onSubmit={submit} noValidate className="contacts-form">
    <div className="contacts-form__field">
      <label htmlFor="contacts-name">Имя</label>
      <input id="contacts-name" name="name" value={name} onChange={(event) => setName(event.target.value)} aria-invalid={Boolean(nameError)} aria-describedby={nameError ? "contacts-name-error" : undefined} autoComplete="name" placeholder="Как к вам обращаться" />
      {nameError && <p id="contacts-name-error" role="alert" className="contacts-form__error">{nameError}</p>}
    </div>
    <div className="contacts-form__field">
      <label htmlFor="contacts-phone">Номер телефона</label>
      <input id="contacts-phone" name="phone" value={phone} onChange={(event) => setPhone(formatPhone(event.target.value))} aria-invalid={Boolean(phoneError)} aria-describedby={phoneError ? "contacts-phone-error" : undefined} inputMode="tel" autoComplete="tel" placeholder="+7 (999) 999-99-99" />
      {phoneError && <p id="contacts-phone-error" role="alert" className="contacts-form__error">{phoneError}</p>}
    </div>
    <div className="contacts-form__field">
      <label htmlFor="contacts-comment">Комментарий <span>необязательно</span></label>
      <textarea id="contacts-comment" name="comment" value={comment} onChange={(event) => setComment(event.target.value)} rows={3} placeholder="Коротко расскажите о будущем доме" />
    </div>
    <label className="contacts-form__consent"><input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} aria-invalid={Boolean(consentError)} aria-describedby={consentError ? "contacts-consent-error" : undefined} /><span>Я соглашаюсь на обработку персональных данных в соответствии с <Link href="/consent/">согласием</Link> и <Link href="/privacy/">политикой конфиденциальности</Link>.</span></label>
    {consentError && <p id="contacts-consent-error" role="alert" className="contacts-form__error">{consentError}</p>}
    {submitError && <p role="alert" className="contacts-form__submit-error">{submitError}</p>}
    <button type="submit" disabled={isSubmitting} className="contacts-form__submit">{isSubmitting && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />}{isSubmitting ? "Отправляем…" : "Обсудить строительство"}</button>
  </form>;
}
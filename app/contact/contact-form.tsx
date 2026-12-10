"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

type ContactFormProps = {
  recipient: string;
};

export function ContactForm({ recipient }: ContactFormProps) {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = [
      `Name: ${name.trim()}`,
      `Email: ${senderEmail.trim()}`,
      "",
      message.trim(),
    ].join("\n");
    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-row">
        <label>
          <span>Your name</span>
          <input name="name" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Jane Doe" required maxLength={100} />
        </label>
        <label>
          <span>Email address</span>
          <input name="email" type="email" autoComplete="email" value={senderEmail} onChange={(event) => setSenderEmail(event.target.value)} placeholder="you@example.com" required maxLength={254} />
        </label>
      </div>
      <label>
        <span>Subject</span>
        <input name="subject" value={subject} onChange={(event) => setSubject(event.target.value)} placeholder="What would you like to discuss?" required maxLength={160} />
      </label>
      <label>
        <span>Message</span>
        <textarea name="message" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Share a few details about your project, idea or opportunity..." rows={6} required maxLength={5000} />
      </label>
      <button className="button button-primary contact-submit" type="submit">Prepare message <ArrowUpRight size={17} /></button>
    </form>
  );
}

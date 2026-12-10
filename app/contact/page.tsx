import type { Metadata } from "next";
import { ArrowUpRight, Github, Mail, Phone, MessageCircle } from "lucide-react";
import { ContactForm } from "./contact-form";
import "./contact.css";

export const metadata: Metadata = {
  title: "Get in touch",
  description: "Contact Asimwe Manyusi Alphonce about software projects, product engineering and collaboration.",
};

const email = "manyusialphonce2002@gmail.com";
const phone = "+255629114986";
const whatsapp = "255629114986";

export default function ContactPage() {
  return (
    <div className="page-shell section-shell contact-page">
      <div className="page-intro">
        <p className="eyebrow">GET IN TOUCH</p>
        <h1>Let’s talk about<br /><em>what you’re building.</em></h1>
        <p>Have a project, an opportunity or an idea worth exploring? Send a message or reach me through whichever channel works best for you.</p>
      </div>
      <div className="contact-layout">
        <section className="contact-form-card" aria-labelledby="contact-form-title">
          <div className="contact-card-heading">
            <div><p className="eyebrow">SEND A MESSAGE</p><h2 id="contact-form-title">Tell me a little about it.</h2></div>
            <span className="contact-card-mark"><MessageCircle size={21} /></span>
          </div>
          <ContactForm recipient={email} />
          <p className="contact-form-note">Your email app will open with the message ready to send. Nothing is submitted or stored on this website.</p>
        </section>
        <aside className="contact-options" aria-label="Other contact methods">
          <p className="eyebrow">PREFER ANOTHER WAY?</p>
          <a className="contact-option" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer"><span className="contact-option-icon"><MessageCircle size={19} /></span><span className="contact-option-copy"><strong>WhatsApp</strong><small>Chat directly</small><b>+255 629 114 986</b></span><ArrowUpRight size={17} /></a>
          <a className="contact-option" href={`tel:${phone}`}><span className="contact-option-icon"><Phone size={19} /></span><span className="contact-option-copy"><strong>Phone</strong><small>Call me</small><b>+255 629 114 986</b></span><ArrowUpRight size={17} /></a>
          <a className="contact-option" href={`mailto:${email}`}><span className="contact-option-icon"><Mail size={19} /></span><span className="contact-option-copy"><strong>Email</strong><small>Send an email</small><b>{email}</b></span><ArrowUpRight size={17} /></a>
          <a className="contact-option" href="https://github.com/manyusialphonce" target="_blank" rel="noreferrer"><span className="contact-option-icon"><Github size={19} /></span><span className="contact-option-copy"><strong>GitHub</strong><small>Explore my work</small><b>manyusialphonce</b></span><ArrowUpRight size={17} /></a>
          <p className="contact-note">Based in Tanzania · Open to remote collaboration</p>
        </aside>
      </div>
    </div>
  );
}

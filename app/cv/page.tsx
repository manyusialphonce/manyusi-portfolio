import type { Metadata } from "next";
import { FileText, Mail } from "lucide-react";
import Link from "next/link";
export const metadata: Metadata = { title: "Curriculum Vitae", description: "Curriculum vitae information for Asimwe Manyusi Alphonce." };
export default function CvPage() {
  return <div className="page-shell section-shell"><div className="page-intro"><p className="eyebrow">CURRICULUM VITAE</p><h1>Experience in<br /><em>context.</em></h1><p>A concise record of professional experience, education and selected work belongs here.</p></div><div className="writing-empty"><span className="writing-icon"><FileText size={24} strokeWidth={1.4} /></span><h2>CV document pending.</h2><p>I have not published a downloadable CV on this site yet. This avoids presenting an incomplete or outdated document as current.</p><Link className="text-link" href="/contact/"><Mail size={16} /> Request a conversation</Link></div></div>;
}
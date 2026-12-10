import Link from "next/link";
import { ArrowLeft } from "lucide-react";
export default function NotFound() {
  return <div className="page-shell section-shell not-found"><p className="eyebrow">404 · PAGE NOT FOUND</p><h1>This page took<br /><em>a different route.</em></h1><p>The page may have moved or may no longer exist.</p><Link className="button button-primary" href="/"><ArrowLeft size={16} /> Back to home</Link></div>;
}
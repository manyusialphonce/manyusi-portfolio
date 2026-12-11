import Link from "next/link";
import { ArrowUpRight, Facebook, Github, Instagram, Linkedin, Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <p className="eyebrow">HAVE A GOOD IDEA?</p>
          <h2>Let’s build something<br /><span>that matters.</span></h2>
        </div>
        <Link className="footer-cta" href="/contact/">
          Start a conversation <ArrowUpRight size={18} />
        </Link>
      </div>
      <div className="footer-bottom">
        <div>
          <Link className="footer-signature" href="/">Asimwe Manyusi Alphonce<span>© {new Date().getFullYear()}</span></Link>
          <div className="footer-quick-links"><Link href="/cv/">CV</Link><Link href="/work/">Work</Link><Link href="/contact/">Contact</Link></div>
        </div>
        <div className="footer-socials">
          <a href="https://www.instagram.com/manyusiasimwe96?hvrq=dXNnZm9iZDBsNnlz" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram"><Instagram size={17} /></a>
          <a href="https://www.facebook.com/share/1K5ABCTqj4/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook"><Facebook size={17} /></a>
          <a href="https://www.linkedin.com/in/manyusi-alphonce-20948b341?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn"><Linkedin size={17} /></a>
          <a href="https://github.com/manyusialphonce" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub"><Github size={17} /></a>
          <a href="mailto:manyusialphonce2002@gmail.com" aria-label="Email" title="Email"><Mail size={17} /></a>
        </div>
        <p className="footer-location">Based in Tanzania · Building for the world</p>
      </div>
    </footer>
  );
}
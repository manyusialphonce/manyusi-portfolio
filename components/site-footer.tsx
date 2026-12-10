import Link from "next/link";
import { ArrowUpRight, Github, Mail } from "lucide-react";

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
          <a href="https://github.com/manyusialphonce" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
          <a href="mailto:manyusialphonce2002@gmail.com" aria-label="Email"><Mail size={17} /></a>
        </div>
        <p className="footer-location">Based in Tanzania · Building for the world</p>
      </div>
    </footer>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <a href="#top">dacoda.ai</a>
          <p>The AI that finishes the thought.</p>
        </div>
        <div className="footer__cols">
          <div>
            <p className="eyebrow">Product</p>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#manifesto">Manifesto</a>
          </div>
          <div>
            <p className="eyebrow">Company</p>
            <a href="#testimonials">Customers</a>
            <a href="#newsletter">Newsletter</a>
            <a href="#contact">Contact</a>
          </div>
          <div>
            <p className="eyebrow">Connect</p>
            <a href="mailto:hello@dacoda.ai">hello@dacoda.ai</a>
            <a href="https://x.com" target="_blank" rel="noreferrer">
              X / Twitter
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
      <div className="container footer__base">
        <p>© {new Date().getFullYear()} dacoda.ai. All rights reserved.</p>
        <p>Compose. Decide. Ship.</p>
      </div>
    </footer>
  );
}

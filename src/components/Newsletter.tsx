import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Reveal } from "./Reveal";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) {
      setStatus("Enter an email to join the list.");
      return;
    }
    setStatus("You're on the list. We'll send the next coda.");
    setEmail("");
  };

  return (
    <section className="newsletter" id="newsletter">
      <div className="container">
        <Reveal>
          <div className="newsletter__panel">
            <div>
              <p className="eyebrow">Newsletter</p>
              <h2>Get the weekly coda.</h2>
              <p>
                Short field notes on decision craft, AI taste, and shipping with
                fewer drafts. No fluff. One sharp idea.
              </p>
            </div>
            <form className="newsletter__form" onSubmit={onSubmit} noValidate>
              <div className="field">
                <label htmlFor="newsletter-email">Work email</label>
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>
              <motion.button
                className="btn btn--signal"
                type="submit"
                whileTap={{ scale: 0.98 }}
              >
                Join the list
                <span className="btn__arrow" aria-hidden>
                  →
                </span>
              </motion.button>
              <p className="form-note" role="status">
                {status}
              </p>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

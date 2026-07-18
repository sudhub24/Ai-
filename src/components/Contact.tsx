import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Reveal } from "./Reveal";

type ContactState = {
  name: string;
  email: string;
  company: string;
  message: string;
};

const initial: ContactState = {
  name: "",
  email: "",
  company: "",
  message: "",
};

export function Contact() {
  const [form, setForm] = useState<ContactState>(initial);
  const [status, setStatus] = useState("");

  const update =
    (key: keyof ContactState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [key]: event.target.value }));
    };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("Name, email, and message are required.");
      return;
    }
    setStatus("Message received. We'll reply within one business day.");
    setForm(initial);
  };

  return (
    <section className="contact" id="contact">
      <div className="container contact__grid">
        <Reveal>
          <div className="section-head">
            <p className="eyebrow">Contact</p>
            <h2>Tell us what you're trying to finish.</h2>
            <p>
              Enterprise, partnership, or a stubborn product problem — send the
              unfinished sentence. We'll help write the coda.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <form className="contact__form" onSubmit={onSubmit} noValidate>
            <div className="contact__row">
              <div className="field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={update("name")}
                />
              </div>
              <div className="field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={update("email")}
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="contact-company">Company</label>
              <input
                id="contact-company"
                name="company"
                autoComplete="organization"
                value={form.company}
                onChange={update("company")}
              />
            </div>
            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={update("message")}
                placeholder="What should be decided, drafted, or shipped?"
              />
            </div>
            <motion.button
              className="btn btn--signal"
              type="submit"
              whileTap={{ scale: 0.98 }}
            >
              Send message
              <span className="btn__arrow" aria-hidden>
                →
              </span>
            </motion.button>
            <p className="form-note" role="status">
              {status}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

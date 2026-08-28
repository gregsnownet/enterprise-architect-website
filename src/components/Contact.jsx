import React, { useState } from 'react';
import { CONTACT, SITE } from '../content/site';

const EMPTY = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);

  const change = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  /* No backend and no tracking: the form composes a mailto: and hands off to
     the visitor's own mail client. Native HTML5 validation only. */
  const submit = (e) => {
    e.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    const subject = form.subject || `Message from ${SITE.domain}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="section">
      <div className="wrap section__inner section__inner--medium-top contact">
        <form className="contact__form" onSubmit={submit}>
          <label className="field">
            <span className="field__label">Name</span>
            <input name="name" value={form.name} onChange={change} required />
          </label>
          <label className="field">
            <span className="field__label">Email</span>
            <input name="email" type="email" value={form.email} onChange={change} required />
          </label>
          <label className="field">
            <span className="field__label">Subject</span>
            <input name="subject" value={form.subject} onChange={change} />
          </label>
          <label className="field">
            <span className="field__label">Message</span>
            <textarea name="message" rows="5" value={form.message} onChange={change} required />
          </label>
          <button type="submit" className="btn btn--submit">
            Send message
          </button>
        </form>

        <div>
          <p className="contact__intro">{CONTACT.intro}</p>
          <dl className="routes">
            {CONTACT.routes.map((route) => (
              <div className="route" key={route.label}>
                <dt className="route__label">{route.label}</dt>
                <dd className="route__value">
                  <a
                    href={route.href}
                    {...(route.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    {...(route.download ? { download: true } : {})}
                  >
                    {route.text}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

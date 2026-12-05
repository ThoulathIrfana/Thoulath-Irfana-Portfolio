import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaLaptopCode,
} from "react-icons/fa";

import { useState } from "react";

function Contact() {
  const [status, setStatus] = useState("");

  const submitForm = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const subject = String(form.get("subject") || "").trim();
    const message = String(form.get("message") || "").trim();

    if (!name || !email || !subject || !message) {
      setStatus("Please complete every field.");
      return;
    }

    const mailto = `mailto:thoulathirfana@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
    setStatus("Your email application will open with the message ready.");
    window.location.href = mailto;
  };

  return (
    <section
      id="contact"
      className="py-24"
    >
      <div className="section-shell max-w-5xl text-center">
        <div className="section-heading">
          <span className="section-kicker">Let’s connect</span>
          <h2>Contact Me</h2>
          <p>I’m open to internships, collaborations, and new opportunities.</p>
        </div>

        <div className="mb-8 text-sm font-semibold text-[#b8b2d0]">
          Coding and professional profiles
        </div>

        <form onSubmit={submitForm} className="surface-card mx-auto mb-12 max-w-3xl rounded-2xl p-6 text-left md:p-8">
          <div className="grid gap-5 md:grid-cols-2">
            <label className="text-sm font-semibold text-slate-300">
              Name
              <input name="name" type="text" autoComplete="name" required className="mt-2 min-h-12 w-full rounded-xl border border-slate-700 bg-slate-950/60 px-4 text-slate-100 outline-none focus:border-cyan-400" />
            </label>
            <label className="text-sm font-semibold text-slate-300">
              Email
              <input name="email" type="email" autoComplete="email" required className="mt-2 min-h-12 w-full rounded-xl border border-slate-700 bg-slate-950/60 px-4 text-slate-100 outline-none focus:border-cyan-400" />
            </label>
          </div>
          <label className="mt-5 block text-sm font-semibold text-slate-300">
            Subject
            <input name="subject" type="text" required className="mt-2 min-h-12 w-full rounded-xl border border-slate-700 bg-slate-950/60 px-4 text-slate-100 outline-none focus:border-cyan-400" />
          </label>
          <label className="mt-5 block text-sm font-semibold text-slate-300">
            Message
            <textarea name="message" rows="5" required className="mt-2 w-full resize-y rounded-xl border border-slate-700 bg-slate-950/60 px-4 py-3 text-slate-100 outline-none focus:border-cyan-400" />
          </label>
          <button type="submit" className="primary-cta mt-6 w-full sm:w-auto">Send message</button>
          {status && <p className="mt-4 text-sm text-cyan-300" role="status">{status}</p>}
        </form>

        <div className="grid md:grid-cols-2 gap-6">

          <a
            href="mailto:thoulathirfana@gmail.com"
            className="surface-card p-6 rounded-2xl transition hover:border-cyan-400/40"
          >
            <FaEnvelope className="text-cyan-400 text-3xl mx-auto mb-3" />

            <h3 className="text-white font-semibold">
              Email
            </h3>

            <p className="text-slate-400 mt-2">
              thoulathirfana@gmail.com
            </p>
          </a>

          <a
            href="https://www.linkedin.com/in/thoulath-irfana-m-5a3966327"
            target="_blank"
            rel="noreferrer"
            className="surface-card p-6 rounded-2xl transition hover:border-cyan-400/40"
          >
            <FaLinkedin className="text-cyan-400 text-3xl mx-auto mb-3" />

            <h3 className="text-white font-semibold">
              LinkedIn
            </h3>

            <p className="text-slate-400 mt-2">
              Connect with me
            </p>
          </a>

          <a
            href="https://github.com/ThoulathIrfana"
            target="_blank"
            rel="noreferrer"
            className="surface-card p-6 rounded-2xl transition hover:border-cyan-400/40"
          >
            <FaGithub className="text-cyan-400 text-3xl mx-auto mb-3" />

            <h3 className="text-white font-semibold">
              GitHub
            </h3>

            <p className="text-slate-400 mt-2">
              View My Projects
            </p>
          </a>

          <a
            href="https://leetcode.com/u/THOULATH_IRFANA_M/"
            target="_blank"
            rel="noreferrer"
            className="surface-card p-6 rounded-2xl transition hover:border-cyan-400/40"
          >
            <FaLaptopCode className="text-cyan-400 text-3xl mx-auto mb-3" />

            <h3 className="text-white font-semibold">
              LeetCode
            </h3>

            <p className="text-slate-400 mt-2">
              Coding Profile
            </p>
          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;
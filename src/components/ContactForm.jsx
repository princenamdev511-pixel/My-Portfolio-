import { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { profile } from "../data/site";

const field = "w-full rounded-xl border border-(--color-line) bg-(--color-canvas) px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent)";

export function ContactForm() {
  const [opened, setOpened] = useState(false);
  const configured = profile.email && !profile.email.includes("YOUR_EMAIL");

  function handleSubmit(e) {
    e.preventDefault();
    if (!configured) {
      window.alert("The portfolio email address is not configured yet.");
      return;
    }
    const data = new FormData(e.currentTarget);
    const name = data.get("name");
    const email = data.get("email");
    const subject = data.get("subject");
    const message = data.get("message");
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 rounded-3xl border border-(--color-line) bg-(--color-canvas-alt) p-8 sm:p-10">
      {opened && <div className="flex items-start gap-3 rounded-xl bg-(--color-canvas) p-4 text-sm text-(--color-ink-soft)"><CheckCircle2 className="shrink-0 text-(--color-accent)" size={20} /><span>Your email app should open with the message prepared. Please press Send in your email app to deliver it.</span></div>}
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label htmlFor="c-name" className="mb-2 block text-sm font-medium">Name</label><input id="c-name" name="name" required type="text" className={field} /></div>
        <div><label htmlFor="c-email" className="mb-2 block text-sm font-medium">Your email</label><input id="c-email" name="email" required type="email" className={field} /></div>
      </div>
      <div><label htmlFor="c-subject" className="mb-2 block text-sm font-medium">Subject</label><input id="c-subject" name="subject" required type="text" placeholder="Internship, project collaboration..." className={field} /></div>
      <div><label htmlFor="c-message" className="mb-2 block text-sm font-medium">Message</label><textarea id="c-message" name="message" required rows={5} placeholder="Write your message..." className={field} /></div>
      <MagneticButton type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-(--color-ink) px-8 py-3.5 text-sm font-medium text-(--color-canvas) transition-colors hover:bg-(--color-accent) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent) focus-visible:ring-offset-2"><Mail size={16} /> Open email to send</MagneticButton>
      <p className="text-xs leading-relaxed text-(--color-ink-soft)"></p>
    </form>
  );
}

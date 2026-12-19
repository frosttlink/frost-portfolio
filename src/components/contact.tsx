import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { useI18n } from "./language-context";

export function Contact() {
  const { t } = useI18n();
  const email = "lleonh.alves@gmail.com";

  const emailSubject = encodeURIComponent(t.contact.subject);
  const emailBody = encodeURIComponent(t.contact.emailBody);

  const whatsappMessage = encodeURIComponent(t.contact.whatsappMessage);

  return (
    <section
      id="contato"
      className="scroll-mt-24 rounded-xl border border-zinc-800 bg-zinc-900/20 p-6 sm:p-8"
    >
      <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <div className="flex flex-col gap-4">
          <p className="text-sm font-medium uppercase tracking-widest text-zinc-500">
            {t.contact.label}
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-100">
            {t.contact.title}
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-zinc-400">
            {t.contact.body}
          </p>

          <div className="mt-2 flex flex-col gap-3">
            <a
              href={`mailto:${email}?subject=${emailSubject}&body=${emailBody}`}
              className="flex items-center gap-3 text-sm text-zinc-400 transition hover:text-zinc-100"
            >
              <Mail size={18} />
              {email}
            </a>
            <a
              href="https://github.com/frosttlink"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-sm text-zinc-400 transition hover:text-zinc-100"
            >
              <Github size={18} />
              github.com/frosttlink
            </a>
            <a
              href="https://www.linkedin.com/in/lleoalves/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-sm text-zinc-400 transition hover:text-zinc-100"
            >
              <Linkedin size={18} />
              linkedin.com/in/lleoalves
            </a>
          </div>
        </div>

        <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-6">
          <p className="text-sm font-medium text-zinc-100">
            {t.contact.preferTitle}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            {t.contact.preferBody}
          </p>

          <a
            href={`https://wa.me/5511972966240?text=${whatsappMessage}`}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-zinc-100 px-4 py-3 text-sm font-medium text-zinc-950 transition hover:bg-white"
          >
            <MessageCircle size={16} />
            {t.contact.whatsapp}
          </a>

          <a
            href={`https://mail.google.com/mail/?view=cm&to=${email}&su=${emailSubject}&body=${emailBody}`}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md border border-zinc-700 px-4 py-3 text-sm text-zinc-200 transition hover:bg-zinc-900"
          >
            <Mail size={16} />
            {t.contact.email}
          </a>
        </div>
      </div>
    </section>
  );
}

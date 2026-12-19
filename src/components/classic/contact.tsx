import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { useI18n } from "../language-context";

export function Contact() {
  const { t } = useI18n();
  const email = "lleonh.alves@gmail.com";

  const emailSubject = encodeURIComponent(t.contact.subject);
  const emailBody = encodeURIComponent(t.contact.emailBody);

  const whatsappMessage = encodeURIComponent(t.contact.whatsappMessage);

  return (
    <section
      id="contato"
      className="mt-16 grid scroll-mt-24 gap-8 md:grid-cols-2"
    >
      <div className="flex flex-col gap-4">
        <h2 className="text-sm font-medium uppercase tracking-widest text-zinc-500">
          {t.classic.contact}
        </h2>

        <p className="leading-relaxed text-zinc-400">{t.classic.contactBody}</p>

        <div className="mt-2 flex flex-col gap-3">
          <a
            href="https://github.com/frosttlink"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 text-zinc-400 transition hover:text-zinc-100"
          >
            <Github size={18} />
            <span>github.com/frosttlink</span>
          </a>

          <a
            href="https://www.linkedin.com/in/lleoalves/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 text-zinc-400 transition hover:text-zinc-100"
          >
            <Linkedin size={18} />
            <span>linkedin.com/in/lleoalves</span>
          </a>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-lg border border-zinc-800 bg-zinc-900/40 p-6">
        <div className="space-y-2">
          <p className="font-medium text-zinc-200">{t.classic.contactTitle}</p>
          <p className="text-sm text-zinc-400">
            {t.classic.contactAvailability}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <a
            href={`https://mail.google.com/mail/?view=cm&to=${email}&su=${emailSubject}&body=${emailBody}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-zinc-700 px-4 py-2 text-sm text-zinc-100 transition hover:bg-zinc-800"
          >
            <Mail size={16} />
            Email
          </a>

          <a
            href={`https://wa.me/5511972966240?text=${whatsappMessage}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-zinc-700 px-4 py-2 text-sm text-zinc-100 transition hover:bg-zinc-800"
          >
            <MessageCircle size={16} />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

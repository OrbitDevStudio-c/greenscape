"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { Modal } from "@/components/ui/modal";

const documents = {
  privacy: {
    title: "Privacy notice",
    body: [
      "This is a demonstration website. The enquiry form does not store anything on a server: it opens WhatsApp or your email app with your message pre-filled, and you choose whether to send it.",
      "If you contact us, we use your name, phone number, email and message only to reply to your enquiry and to prepare a quote or site visit.",
      "We do not sell or share your details with third parties. Ask us at any time to delete the details you have sent us.",
      "Final privacy wording will be reviewed and confirmed by the business before launch.",
    ],
  },
  terms: {
    title: "Terms of use",
    body: [
      "Content on this website, including plant information, guides and concept projects, is general guidance and may change without notice.",
      "Projects marked as concepts, sample testimonials and illustrative figures are examples, not records of completed work.",
      "Prices, availability and timelines are confirmed only in a written quote after a consultation or site visit.",
      "Final terms will be reviewed and confirmed by the business before launch.",
    ],
  },
} as const;

type DocKey = keyof typeof documents;

/** Privacy and terms open in place: the site is a single page. */
export function LegalLinks() {
  const [open, setOpen] = useState<DocKey | null>(null);
  const doc = open ? documents[open] : null;

  return (
    <>
      <ul className="flex gap-6 lg:justify-end">
        {(Object.keys(documents) as DocKey[]).map((key) => (
          <li key={key}>
            <button type="button" onClick={() => setOpen(key)} className="transition-colors hover:text-lime">
              {key === "privacy" ? "Privacy" : "Terms"}
            </button>
          </li>
        ))}
      </ul>
      <Modal open={doc !== null} onClose={() => setOpen(null)} label={doc?.title ?? "Legal"} size="md">
        {doc ? (
          <div className="p-6 sm:p-10">
            <p className="label-caps text-leaf-ink">{siteConfig.legalName}</p>
            <h2 className="mt-3 text-display-md">{doc.title}</h2>
            <div className="mt-6 space-y-4 text-[0.9375rem] leading-relaxed text-ink/75">
              {doc.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        ) : null}
      </Modal>
    </>
  );
}

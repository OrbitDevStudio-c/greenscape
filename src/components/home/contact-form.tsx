"use client";

import { useEffect, useState, type BaseSyntheticEvent } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, MessageCircle } from "lucide-react";
import { solutions } from "@/data/solutions";
import { siteConfig } from "@/config/site";
import { ENQUIRE_EVENT } from "@/lib/hash";
import { cn, whatsappUrl } from "@/lib/utils";

const OTHER = "Something else";
const interests = [...solutions.map((s) => s.title), OTHER];

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s()-]{6,}$/, "Please enter a valid phone number."),
  email: z.union([z.literal(""), z.email("Please enter a valid email address.")]),
  interest: z.string().min(1, "Please choose what you are interested in."),
  location: z.string().trim().max(120).optional(),
  budget: z.string().optional(),
  message: z.string().trim().min(10, "Please tell us a little more (at least 10 characters).").max(1500),
});

type FormValues = z.infer<typeof schema>;

const field =
  "mt-2 block w-full rounded-chip border border-line-strong bg-white px-4 py-3 text-[0.9375rem] text-ink transition-colors placeholder:text-ink/35 focus:border-leaf-ink focus:outline-none focus:ring-2 focus:ring-leaf/30 aria-[invalid=true]:border-red-700";

function compose(v: FormValues) {
  return [
    "Hello GREENSCAPE,",
    "",
    `Name: ${v.name}`,
    `Phone: ${v.phone}`,
    v.email ? `Email: ${v.email}` : null,
    `Interested in: ${v.interest}`,
    v.location ? `Location: ${v.location}` : null,
    v.budget ? `Budget: ${v.budget}` : null,
    "",
    v.message,
  ]
    .filter((l) => l !== null)
    .join("\n");
}

/**
 * Enquiry form. There is no server: submitting opens WhatsApp or the
 * visitor's email app with the message pre-filled, and they choose to send it.
 */
export function ContactForm() {
  const [opened, setOpened] = useState<null | "whatsapp" | "email">(null);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", phone: "", email: "", interest: "", location: "", budget: "", message: "" },
  });

  // "Enquire about this" buttons elsewhere on the page pre-select the interest.
  useEffect(() => {
    const onEnquire = (e: Event) => {
      const topic = (e as CustomEvent<string>).detail;
      if (interests.includes(topic)) setValue("interest", topic, { shouldValidate: true });
      else {
        setValue("interest", OTHER);
        setValue("message", `I'm interested in: ${topic}. `);
      }
    };
    window.addEventListener(ENQUIRE_EVENT, onEnquire);
    return () => window.removeEventListener(ENQUIRE_EVENT, onEnquire);
  }, [setValue]);

  const onSubmit = (v: FormValues, e?: BaseSyntheticEvent) => {
    // Which button submitted the form decides the channel.
    const submitter = (e?.nativeEvent as SubmitEvent | undefined)?.submitter;
    const channel = submitter?.dataset.channel === "email" ? "email" : "whatsapp";
    const text = compose(v);
    if (channel === "whatsapp") {
      window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
    } else {
      const subject = `Enquiry: ${v.interest}`;
      window.location.assign(
        `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`,
      );
    }
    setOpened(channel);
  };

  const err = (name: keyof FormValues) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-1.5 text-sm text-red-700">
        {errors[name]?.message}
      </p>
    ) : null;
  const a11y = (name: keyof FormValues) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
      <label className="block text-sm font-medium">
        Your name *
        <input {...register("name")} {...a11y("name")} autoComplete="name" className={field} />
        {err("name")}
      </label>
      <label className="block text-sm font-medium">
        Phone *
        <input {...register("phone")} {...a11y("phone")} type="tel" autoComplete="tel" inputMode="tel" className={field} />
        {err("phone")}
      </label>
      <label className="block text-sm font-medium">
        Email <span className="font-normal text-ink/50">(optional)</span>
        <input {...register("email")} {...a11y("email")} type="email" autoComplete="email" className={field} />
        {err("email")}
      </label>
      <label className="block text-sm font-medium">
        Interested in *
        <select {...register("interest")} {...a11y("interest")} className={cn(field, "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22><path d=%22M1 1l5 5 5-5%22 fill=%22none%22 stroke=%22%23092a1c%22 stroke-width=%221.5%22/></svg>')] bg-[position:right_1rem_center] bg-no-repeat pr-10")}>
          <option value="">Choose a service…</option>
          {interests.map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
        {err("interest")}
      </label>
      <label className="block text-sm font-medium">
        Location <span className="font-normal text-ink/50">(optional)</span>
        <input {...register("location")} autoComplete="address-level2" placeholder="City or area" className={field} />
      </label>
      <label className="block text-sm font-medium">
        Budget <span className="font-normal text-ink/50">(optional)</span>
        <select {...register("budget")} className={field}>
          <option value="">Prefer not to say</option>
          <option>Just a few plants</option>
          <option>Small garden or balcony</option>
          <option>Full landscape project</option>
          <option>Commercial or bulk supply</option>
        </select>
      </label>
      <label className="block text-sm font-medium sm:col-span-2">
        Message *
        <textarea {...register("message")} {...a11y("message")} rows={5} placeholder="Tell us about your space, plants or idea." className={cn(field, "resize-y")} />
        {err("message")}
      </label>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
        <button
          type="submit"
          data-channel="whatsapp"
          className="group inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-ink px-7 font-display font-medium text-beige transition-colors hover:bg-forest"
        >
          <MessageCircle className="size-5 text-lime" aria-hidden="true" />
          Send on WhatsApp
        </button>
        <button
          type="submit"
          data-channel="email"
          className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full border border-line-strong px-7 font-display font-medium transition-colors hover:bg-ink hover:text-beige"
        >
          <Mail className="size-5" aria-hidden="true" />
          Send by email
        </button>
      </div>
      <p className="text-sm text-ink/55 sm:col-span-2" aria-live="polite">
        {opened
          ? `Your message is ready in ${opened === "whatsapp" ? "WhatsApp" : "your email app"}. Please press send there to deliver it.`
          : "Nothing is stored on this website. Your message opens in WhatsApp or your email app, ready for you to send."}
      </p>
    </form>
  );
}

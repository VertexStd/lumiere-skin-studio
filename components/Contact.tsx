"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import {
  Mail,
  Phone,
  Clock,
  MapPin,
  User,
  CalendarDays,
  Sparkles,
  MessageSquare,
  CheckCircle2,
  PhoneCall,
} from "lucide-react";
import Reveal from "./Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type FormValues = {
  name: string;
  phone: string;
  email: string;
  treatment: string;
  date: string;
  message: string;
};

const treatmentOptions = [
  "HydraFacial",
  "Microneedling",
  "Anti-Aging Facial",
  "Chemical Peel",
  "Skin consultation",
];

export default function Contact() {
  const { register, handleSubmit, control, reset } = useForm<FormValues>({
    defaultValues: { treatment: treatmentOptions[0] },
  });
  const [sent, setSent] = useState(false);

  function onSubmit(data: FormValues) {
    // Wire this up to Resend, EmailJS, or your booking API of choice.
    console.log(data);
    setSent(true);
    reset({ treatment: treatmentOptions[0] });
    setTimeout(() => setSent(false), 2500);
  }

  return (
    <section id="contact" className="page-x py-24 md:py-32">
      <div className="mx-auto grid w-full max-w-wrap grid-cols-1 gap-16 md:grid-cols-2">
        <Reveal>
          <span className="eyebrow">Book your visit</span>
          <h2 className="mt-3.5 font-display text-[28px] text-[color:var(--text)] sm:text-[36px]">
            Let&rsquo;s talk about your skin.
          </h2>
          <p className="mt-4 text-[15px] text-bodytext">
            We usually confirm appointments within one business day.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="relative mt-8 overflow-hidden rounded-sm border border-line bg-[color:var(--surface)] p-6 shadow-[var(--card-shadow)] transition-shadow focus-within:shadow-[var(--card-shadow-hover)] sm:p-8"
          >
            <span className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-gold via-goldSoft to-gold" />

            <div className="mb-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field icon={<User size={15} />} label="Name" htmlFor="name">
                <Input id="name" {...register("name", { required: true })} placeholder="Your full name" className="pl-11" />
              </Field>
              <Field icon={<Phone size={15} />} label="Phone" htmlFor="phone">
                <Input id="phone" {...register("phone", { required: true })} placeholder="+39 000 000 0000" className="pl-11" />
              </Field>
            </div>

            <div className="mb-5">
              <Field icon={<Mail size={15} />} label="Email" htmlFor="email">
                <Input
                  id="email"
                  {...register("email", { required: true })}
                  type="email"
                  placeholder="you@email.com"
                  className="pl-11"
                />
              </Field>
            </div>

            <div className="mb-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label>Preferred treatment</Label>
                <Controller
                  control={control}
                  name="treatment"
                  render={({ field }) => (
                    <div className="relative">
                      <Sparkles size={15} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gold" />
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="pl-11 shadow-[var(--card-shadow)]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {treatmentOptions.map((opt) => (
                            <SelectItem key={opt} value={opt}>
                              {opt}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                />
              </div>
              <Field icon={<CalendarDays size={15} />} label="Preferred date" htmlFor="date">
                <Input id="date" {...register("date")} type="date" className="pl-11" />
              </Field>
            </div>

            <div className="mb-6 flex flex-col gap-2">
              <Label htmlFor="message">Message</Label>
              <div className="relative">
                <MessageSquare size={15} className="pointer-events-none absolute left-4 top-4 text-gold" />
                <Textarea
                  id="message"
                  {...register("message")}
                  rows={4}
                  placeholder="Tell us about your skin concerns"
                  className="pl-11 shadow-[var(--card-shadow)]"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 border-t border-line pt-6">
              <Button type="submit" size="default" className="shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)]">
                {sent ? (
                  <span className="flex items-center gap-2">
                    <CheckCircle2 size={16} /> Request sent
                  </span>
                ) : (
                  "Book appointment"
                )}
              </Button>
              <Button asChild variant="outline">
                <a href="tel:+39XXXXXXXXX" className="flex items-center gap-2">
                  <PhoneCall size={15} /> Call now
                </a>
              </Button>
            </div>
          </form>
        </Reveal>

        <Reveal>
          <div className="rounded-sm border border-line bg-[color:var(--surface)] p-10 shadow-[var(--card-shadow)] transition-shadow hover:shadow-[var(--card-shadow-hover)]">
            <InfoRow icon={<Mail size={16} />} title="Email" text="info@lumiereskinstudio.com" />
            <InfoRow icon={<Phone size={16} />} title="Phone" text="+39 XXX XXX XXXX" />
            <InfoRow icon={<Clock size={16} />} title="Hours" text="Mon\u2013Sat, 9:00\u201319:00 \u00b7 Sun closed" />
            <InfoRow icon={<MapPin size={16} />} title="Studio address" text="Via della Bellezza 14, Milan, Italy" last />
          </div>
          <div className="mt-5 overflow-hidden rounded-sm border border-line shadow-[var(--card-shadow)] transition-shadow hover:shadow-[var(--card-shadow-hover)]">
            <div className="aspect-video w-full">
              <iframe
                title="Studio location"
                src="https://www.google.com/maps?q=Mayfair,+London,+UK&output=embed"
                className="h-full w-full grayscale-[0.15] contrast-[1.02]"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <p className="mt-2.5 text-[11.5px] text-bodytext/70">
            Placeholder pin in London &mdash; swap in your studio&rsquo;s address once confirmed.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  icon,
  label,
  htmlFor,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      <div className="relative">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gold">{icon}</span>
        {children}
      </div>
    </div>
  );
}

function InfoRow({
  icon,
  title,
  text,
  last,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  last?: boolean;
}) {
  return (
    <div className={`flex gap-4 py-4 ${last ? "" : "border-b border-line"}`}>
      <div className="flex h-9.5 w-9.5 flex-none items-center justify-center rounded-full bg-gold/15 text-gold">
        {icon}
      </div>
      <div>
        <h4 className="text-[14.5px] text-[color:var(--text)]">{title}</h4>
        <p className="mt-1 text-[13.5px] leading-relaxed text-bodytext">{text}</p>
      </div>
    </div>
  );
}

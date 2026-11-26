"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, BadgeCheck, Bug, CalendarClock, Check, ChevronDown, ClipboardCheck, Phone, Scale, ShieldCheck, Star, UserCog } from "lucide-react";
import { Button } from "@/components/accueil-v2/ui/button";
import { VisaLogo } from "@/components/brand/PassiBand";
import { contact } from "@/lib/accueil-v2/securitrust-content";
import { SecuriTrustHeader } from "@/components/accueil-v2/securitrust-header";
import { ContactCaptcha } from "@/components/accueil-v2/contact-captcha";
import { contactSchemaEn, sendContactEn } from "@/lib/accueil-v2/securitrust-contact-en";
import logo from "@/assets/accueil-v2/logo-securitrust-original.png";
import abeille from "@/assets/accueil-v2/abeille.png";
import axa from "@/assets/accueil-v2/axa-white-wordmark-cropped.png";
import cegedim from "@/assets/accueil-v2/cegedim.png";
import thales from "@/assets/accueil-v2/thales-cropped.png";
import natixis from "@/assets/accueil-v2/natixis.png";
import munich from "@/assets/accueil-v2/munich-re.png";
import malakoff from "@/assets/accueil-v2/malakoff.png";
import bollore from "@/assets/accueil-v2/bollore.png";
import kallista from "@/assets/accueil-v2/kallista-energy.png";

// Accueil en anglais (/en). Même gabarit que l’accueil français ; les pages pas encore
// traduites sont signalées « (FR) ». Les avis clients sont traduits du français.
const phoneIntl = "+33 1 86 04 44 31";
const team = [
  { name: "Jad J.", role: "President & founder", initials: "JJ", description: "Cybersecurity strategy, outsourced CISO services and support for executive teams." },
  { name: "Brice G.", role: "Senior consultant · Governance, risk & compliance", initials: "BG", description: "Risk management and NIS2, DORA and ISO 27001 support." },
  { name: "Camelia M.", role: "Cybersecurity consultant", initials: "CM", description: "Cybersecurity and compliance engagements alongside your teams." },
];

const site = "https://www.securitrust.fr";
const needs = [
  { icon: BadgeCheck, label: "I need to get certified", sub: "ISO 27001 · TISAX · HDS (FR)", path: "/iso27001" },
  { icon: Scale, label: "Do NIS2 / DORA apply to us?", sub: "Obligations and action plan (FR)", path: "/nis2" },
  { icon: Bug, label: "I want to test my security", sub: "Web, mobile, AD and Microsoft 365 pentests (FR)", path: "/pentest" },
  { icon: ClipboardCheck, label: "I have a security questionnaire to complete", sub: "Insurer, customer, principal contractor (FR)", path: "/audit-cybersecurite" },
  { icon: UserCog, label: "I need a CISO", sub: "Fractional security leadership", path: "/en/outsourced-ciso" },
];
const clients = [{ name: "Abeille Assurances", asset: abeille }, { name: "AXA", asset: axa }, { name: "Cegedim", asset: cegedim }, { name: "Thales", asset: thales }, { name: "Natixis", asset: natixis }, { name: "Munich Re", asset: munich }, { name: "Malakoff Médéric", asset: malakoff }, { name: "Bolloré Logistics", asset: bollore }, { name: "Kallista Energy", asset: kallista }];
const cases = [
  { client: "CFDP", title: "Structuring DORA and ISO 27001 compliance", sector: "Insurance", path: "/cas-clients/cfdp-conformite-dora-iso-27001" },
  { client: "Cegedim Activ", title: "Assessing compliance through internal audits", sector: "Healthcare & IT", path: "/cas-clients/cegedim-activ-audits-internes-iso-27001-dora" },
  { client: "Abeille Assurances", title: "Steering security with an outsourced CISO", sector: "Insurance", path: "/cas-clients/abeille-assurances-rssi-externalise" },
];
const reviews = [
  { name: "Saida", company: "CEO, Élite Aéroport", quote: "Their cybersecurity expertise has been a real asset for our organisation, particularly in obtaining our SOC 2 Type II certification." },
  { name: "Isabelle P.", company: "", quote: "Their commitment, speed and understanding of the problem were exemplary. We were able to recover all our data with no impact on our accounts." },
  { name: "Noella I.", company: "Afluens Group", quote: "Securitrust has been supporting us successfully for 9 years, with their expertise as an outsourced CISO and in penetration testing. We highly recommend their services." },
];
const steps = [
  { title: "Scope", description: "Understand your business, your sensitive data and your obligations." },
  { title: "Audit", description: "Identify the actual vulnerabilities, risks and gaps." },
  { title: "Remediate", description: "Build a clear, prioritised and realistic roadmap." },
  { title: "Steer", description: "Track actions, indicators and regulatory changes." },
];
const faq = [
  { question: "NIS2: does it apply to my company?", answer: "It depends in particular on your sector, the size of your organisation and the applicable texts. An assessment identifies your obligations and prioritises the actions. NIS2 is not a certification.", path: "/nis2", link: "Explore NIS2 (FR)" },
  { question: "How do we prepare for ISO 27001 certification?", answer: "Our support starts with scoping and a gap analysis, followed by the implementation of an information security management system. Certification is issued by an independent certification body.", path: "/iso27001", link: "ISO 27001 support (FR)" },
  { question: "What do we receive after a penetration test?", answer: "An actionable report setting out the vulnerabilities identified and remediation recommendations. The scope of the test is defined with you before the engagement.", path: "/pentest", link: "Penetration testing (FR)" },
  { question: "Can you help us with a security questionnaire?", answer: "Yes. SecuriTrust helps organisations assess and document their security level for their customers, insurers and principal contractors.", path: "/audit-cybersecurite", link: "Cybersecurity audit (FR)" },
  { question: "How long does an engagement last?", answer: "The timeline depends on your scope, your maturity and the resources available. It is set when we scope your needs, with no guaranteed standard duration.", path: "/en#contact", link: "Scope my needs" },
];

export function SecuriTrustHomeEn() {
  const [selected, setSelected] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [captchaActive, setCaptchaActive] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaReset, setCaptchaReset] = useState(0);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    setSent(false);
    const result = contactSchemaEn.safeParse({ name, email, phone, need: selected, consent, website });
    if (!result.success) { setError(result.error.issues[0]?.message ?? "Please check the form fields."); return; }
    setError(""); setSending(true);
    try {
      const response = await sendContactEn(result.data, window.location.origin, captchaToken);
      const tracking = window as Window & { stTrack?: (event: string, params: Record<string, unknown>) => void };
      tracking.stTrack?.("generate_lead", { form_id: "accueil_en_rappel", lead_service: selected, lead_id: response.leadId });
      setSent(true); setName(""); setEmail(""); setPhone(""); setSelected(""); setConsent(false);
    } catch (failure) { setError(failure instanceof Error ? failure.message : "Sending failed. Please try again or call us."); }
    finally { setSending(false); setCaptchaReset(value => value + 1); }
  }
  return <div className="securitrust-page min-h-screen">
    <SecuriTrustHeader lang="en" />

    <section className="cyber-hero border-b border-border">
      <div className="hero-content mx-auto max-w-6xl px-5 md:px-6">
        <div className="hero-copy">
          <p className="mb-5 flex items-center gap-2 text-base font-medium text-accent"><ShieldCheck className="size-4" /> SecuriTrust · Since 2016</p>
          <h1 className="text-4xl font-semibold leading-tight md:text-5xl"><span className="text-accent">Cybersecurity</span> consultancy in Paris</h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">ISO 27001 certification, NIS2 and DORA obligations, penetration testing: start from your challenge and we will build the next steps with you.</p>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-base text-muted-foreground"><span className="flex items-center gap-2"><Check className="size-4 text-success" /> Senior consultants</span><span className="flex items-center gap-2"><Check className="size-4 text-success" /> PASSI-qualified by ANSSI</span></div>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3"><VisaLogo height={48} /><p className="max-w-xs text-base leading-snug text-muted-foreground">PASSI-qualified penetration testing and configuration audits</p></div>
          <figure className="mt-8 max-w-lg border-l-2 border-accent pl-5">
            <div aria-label="5 out of 5 stars" className="flex gap-1 text-primary">{Array.from({ length: 5 }, (_, index) => <Star key={index} className="size-4 fill-current" />)}</div>
            <blockquote className="mt-3 text-lg leading-relaxed">“Securitrust has been supporting us successfully for 9 years.”</blockquote>
            <figcaption className="mt-3 text-base text-muted-foreground">Noella I. · Afluens Group (translated from French)</figcaption>
          </figure>
          <a href={contact.phoneHref} className="mt-8 inline-flex items-center gap-2 text-base text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground"><Phone className="size-4" /> Incident in progress? {phoneIntl}</a>
        </div>
        <form id="contact" noValidate onFocus={() => setCaptchaActive(true)} onSubmit={submit} className="hero-form rounded-lg border border-border bg-card p-5 md:p-7">
          <h2 className="text-xl font-semibold">Request a call back from an expert</h2>
          <p className="mt-2 text-base text-muted-foreground">A confidential first conversation, with no commitment.</p>
          <fieldset className="mt-5"><legend className="mb-3 text-base font-medium">Your priority</legend><div className="grid grid-cols-2 gap-2">{needs.map((need, index) => <Button key={need.label} type="button" variant="outline" aria-pressed={selected === need.label} onClick={() => { setSelected(need.label); setSent(false); }} className={`h-auto min-h-12 justify-start whitespace-normal px-3 py-3 text-left text-base leading-snug ${index === 4 ? "col-span-2" : ""} ${selected === need.label ? "border-primary bg-primary/10 text-foreground" : "bg-background text-muted-foreground"}`}><need.icon className="size-4 shrink-0" />{need.label}</Button>)}</div></fieldset>
          <div className="mt-4 grid gap-3"><label className="grid gap-1.5 text-base">Full name<input required autoComplete="name" maxLength={100} name="name" value={name} onChange={event => setName(event.target.value)} className="h-11 rounded-md border border-input bg-background px-3 outline-none focus:ring-2 focus:ring-ring" /></label><label className="grid gap-1.5 text-base">Business email<input required type="email" autoComplete="email" maxLength={255} name="email" value={email} onChange={event => setEmail(event.target.value)} className="h-11 rounded-md border border-input bg-background px-3 outline-none focus:ring-2 focus:ring-ring" /></label></div>
          <label className="mt-3 grid gap-1.5 text-base">Phone (optional, otherwise we reply by email)<input type="tel" autoComplete="tel" name="phone" maxLength={30} value={phone} onChange={event => setPhone(event.target.value)} className="h-11 rounded-md border border-input bg-background px-3 outline-none focus:ring-2 focus:ring-ring" /></label>
          <div hidden aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" value={website} onChange={event => setWebsite(event.target.value)} /></label></div>
          <label className="mt-4 flex items-start gap-2 text-base leading-relaxed text-muted-foreground"><input type="checkbox" required checked={consent} onChange={event => setConsent(event.target.checked)} className="mt-1 size-4 shrink-0 accent-primary" /><span>I agree that SecuriTrust may use my contact details to respond to my request. <a className="underline underline-offset-2 hover:text-foreground" href={`${site}/politique-de-confidentialite`}>Privacy policy (FR)</a>.</span></label>
          <ContactCaptcha active={captchaActive} reset={captchaReset} onToken={setCaptchaToken} />
          <Button type="submit" aria-busy={sending} className="mt-5 h-12 w-full text-base">{sending ? "Sending…" : "Call me back within 2 hours"} <ArrowRight /></Button>
          {error && <p role="alert" className="mt-3 rounded-md border border-destructive/50 bg-destructive/10 p-3 text-base text-foreground">{error}</p>}
          {sent && <p role="status" className="mt-3 text-base text-success">Your request has been received by SecuriTrust.</p>}
          <Button asChild variant="ghost" className="mt-2 h-auto min-h-11 w-full whitespace-normal text-base"><a href={contact.calendar} target="_blank" rel="noopener noreferrer"><CalendarClock /> Book 30 minutes in our calendar</a></Button>
        </form>
      </div>
      <a href="#besoins" className="hero-scroll" aria-label="Explore our services"><ChevronDown className="size-5" /></a>
    </section>
    <section className="border-b border-border bg-card/50"><div className="mx-auto grid max-w-6xl grid-cols-2 gap-7 px-5 py-7 md:grid-cols-4 md:px-6">{[{ value: "Since 2016", label: "by your side" }, { value: "+100", label: "companies secured" }, { value: "+100", label: "ISO 27001 engagements" }, { value: "Senior", label: "an expert leads your engagement" }].map(stat => <div key={stat.label}><div className="font-display text-2xl font-semibold">{stat.value}</div><p className="mt-1 text-base leading-relaxed text-muted-foreground">{stat.label}</p></div>)}</div></section>
    <section aria-label="Client references" className="mx-auto max-w-6xl px-5 py-9 md:px-6"><p className="text-base text-muted-foreground">They trust us</p><div className="mt-6 flex flex-wrap justify-center gap-y-7">{clients.map((client, index) => <div key={client.name} className={`flex h-16 basis-1/2 items-center justify-center px-3 sm:basis-1/3 ${index < 5 ? "lg:basis-1/5" : "lg:basis-1/4"}`}><img src={client.asset.src} alt={client.name} loading="lazy" className="h-10 w-auto max-w-full object-contain opacity-90" /></div>)}</div></section>

    <section id="besoins" className="mx-auto max-w-6xl px-5 py-14 md:px-6 md:py-16"><p className="section-eyebrow">Your challenges</p><h2 className="mt-3 text-3xl font-semibold">What do you need?</h2><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{needs.map(need => <a key={need.label} href={`${site}${need.path}`} className="group flex flex-col rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/60"><need.icon className="size-7 text-accent" /><h3 className="mt-4 font-semibold leading-snug">{need.label}</h3><p className="mt-3 text-base leading-relaxed text-muted-foreground">{need.sub}</p><ArrowRight className="mt-6 size-4 text-primary" /></a>)}</div><div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-y border-border py-5 text-base text-accent"><span className="font-semibold text-foreground">Other services (FR)</span>{[["DORA", "/dora"], ["TISAX", "/tisax"], ["HDS", "/hds"], ["GDPR", "/rgpd"], ["Microsoft 365 audit", "/audit-o365"]].map(([label, path]) => <a key={path} className="underline underline-offset-4" href={`${site}${path}`}>{label}</a>)}</div></section>

    <section id="cas" className="border-y border-border bg-section py-14 md:py-16"><div className="mx-auto max-w-6xl px-5 md:px-6"><p className="section-eyebrow">Case studies</p><h2 className="mt-3 text-3xl font-semibold">Real challenges, real engagements</h2><div className="mt-8 grid gap-5 md:grid-cols-3">{cases.map(item => <a href={`${site}${item.path}`} key={item.client} className="group flex flex-col rounded-lg border border-border bg-background p-6 transition-colors hover:border-accent"><p className="text-base text-muted-foreground">{item.sector}</p><h3 className="mt-4 text-xl font-semibold leading-snug">{item.title}</h3><p className="mt-4 font-medium text-accent">{item.client}</p><span className="mt-6 flex items-center gap-2 text-base text-primary">Read the case study (FR) <ArrowRight className="size-4" /></span></a>)}</div></div></section>

    <section id="avis" className="mx-auto max-w-6xl px-5 py-14 md:px-6 md:py-16"><div className="flex flex-wrap items-end justify-between gap-5"><div><p className="section-eyebrow">What our clients say</p><h2 className="mt-3 text-3xl font-semibold">Their experience with SecuriTrust</h2></div><span className="flex items-center gap-2 text-base text-muted-foreground"><Star className="size-4 fill-current text-primary" /> Google reviews of SecuriTrust, translated from French</span></div><a href="https://www.google.com/maps/search/?api=1&query=SecuriTrust%2011%20rue%20Saint-Didier%2075116%20Paris" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-base text-primary">See all reviews <ArrowRight className="size-4" /></a><div className="mt-8 grid gap-7 md:grid-cols-3">{reviews.map(review => <figure key={review.name} className="border-t border-border pt-5"><div aria-label="5 out of 5 stars" className="flex gap-1 text-primary">{Array.from({ length: 5 }, (_, index) => <Star key={index} className="size-4 fill-current" />)}</div><blockquote className="mt-4 text-base leading-relaxed">{"«\u00a0"}{review.quote.replace(/\s+(\S+)$/, "\u00a0$1")}{"\u00a0»"}</blockquote><figcaption className="mt-5 text-base"><span className="font-semibold">{review.name}</span>{review.company && <span className="mt-1 block text-muted-foreground">{review.company}</span>}</figcaption></figure>)}</div></section>

    <section id="equipe" className="border-y border-border bg-section py-14 md:py-16"><div className="mx-auto max-w-6xl px-5 md:px-6"><p className="section-eyebrow">The team</p><h2 className="mt-3 text-3xl font-semibold">The people behind your security</h2><div className="mt-8 grid gap-5 md:grid-cols-3">{team.map(person => <article key={person.name} className="rounded-lg border border-border bg-background p-6"><div className="flex items-center gap-4"><div aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-md bg-secondary font-display text-lg text-accent">{person.initials}</div><h3 className="text-lg font-semibold">{person.name}</h3></div><p className="mt-4 text-base font-medium text-accent">{person.role}</p><p className="mt-3 text-base leading-relaxed text-muted-foreground">{person.description}</p></article>)}</div><a href={`${site}/equipe`} className="mt-6 inline-flex items-center gap-2 text-base text-primary">Meet our team (FR) <ArrowRight className="size-4" /></a></div></section>

    <section id="methode" className="mx-auto max-w-6xl px-5 py-14 md:px-6 md:py-16"><p className="section-eyebrow">Our method</p><h2 className="mt-3 text-3xl font-semibold">From your needs to an action plan</h2><div className="mt-9 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{steps.map((step, index) => <div key={step.title} className="border-t border-border pt-5"><span className="font-display text-base text-primary">0{index + 1}</span><h3 className="mt-4 text-lg font-semibold">{step.title}</h3><p className="mt-2 text-base leading-relaxed text-muted-foreground">{step.description}</p></div>)}</div><p className="mt-7 text-base text-muted-foreground">A timeline agreed with you, based on your scope and priorities.</p></section>

    <section id="faq" className="faq-section border-y border-border bg-paper py-14 md:py-16"><div className="mx-auto max-w-6xl px-5 md:px-6"><p className="section-eyebrow">Frequently asked questions</p><h2 className="mt-3 text-3xl font-semibold">Before our first conversation</h2><div className="mt-8 max-w-3xl">{faq.map(item => <details key={item.question} open={item === faq[0]} className="group border-b border-border py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium"><span>{item.question}</span><ChevronDown className="size-5 shrink-0 text-accent transition-transform group-open:rotate-180" /></summary><p className="mt-4 text-base leading-relaxed text-muted-foreground">{item.answer}</p><a href={`${site}${item.path}`} className="mt-4 inline-flex items-center gap-2 text-base text-primary">{item.link}<ArrowRight className="size-4" /></a></details>)}</div></div></section>

    <section className="mx-auto max-w-6xl px-5 py-14 md:px-6 md:py-16"><h2 className="max-w-2xl text-3xl font-semibold leading-snug">Your next step: a conversation with an expert.</h2><div className="mt-7 flex flex-wrap items-center gap-5"><Button asChild className="h-12 text-base"><a href="#contact">Call me back within 2 hours <ArrowRight /></a></Button><a href={contact.calendar} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-base text-muted-foreground hover:text-foreground"><CalendarClock className="size-4" /> Book a slot</a></div></section>
    <footer className="border-t border-border bg-card py-10"><div className="mx-auto max-w-6xl px-5 md:px-6"><div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]"><div><img src={logo.src} alt="SecuriTrust" loading="lazy" className="h-9 w-28 sm:w-36 object-contain object-left" /><p className="mt-4 text-base leading-relaxed text-muted-foreground">Cybersecurity consultancy in Paris since 2016.</p><address className="mt-4 grid gap-2 text-base not-italic text-muted-foreground"><span>11 rue Saint-Didier · 75116 Paris, France</span><a href={contact.phoneHref}>{phoneIntl}</a><a href={`mailto:${contact.email}`} className="break-all">{contact.email}</a></address></div>{[{ title: "Services", links: [["ISO 27001 (FR)", "/iso27001"], ["NIS2 (FR)", "/nis2"], ["DORA (FR)", "/dora"], ["Pentest (FR)", "/pentest"], ["Outsourced CISO", "/en/outsourced-ciso"]] }, { title: "The firm", links: [["Team (FR)", "/equipe"], ["Certifications (FR)", "/certifications"], ["Case studies (FR)", "/cas-clients"], ["Articles (FR)", "/articles"], ["Contact", "/en#contact"]] }, { title: "Legal (FR)", links: [["Legal notice", "/mentions-legales"], ["Privacy", "/politique-de-confidentialite"], ["Cookies", "/politique-de-cookies"], ["Terms of sale", "/cgv"]] }].map(column => <div key={column.title}><h3 className="text-base font-semibold">{column.title}</h3><div className="mt-4 grid gap-3 text-base text-muted-foreground">{column.links.map(([label, path]) => <a key={path} className="hover:text-foreground" href={`${site}${path}`}>{label}</a>)}</div></div>)}</div><p className="mt-9 border-t border-border pt-5 text-base text-muted-foreground">© 2016–2026 SecuriTrust. All rights reserved.</p></div></footer>
  </div>;
}

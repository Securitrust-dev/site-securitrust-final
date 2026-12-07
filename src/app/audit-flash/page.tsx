'use client';

import { Navbar } from '@/components/sections/navbar';
import { PromoBanner } from '@/components/sections/promo-banner';
import { Footer } from '@/components/sections/footer';
import { Zap, CheckCircle, Clock, Target, TrendingUp, ArrowRight, Box, Cpu } from 'lucide-react';
import { AUDIT_FLASH_FAQ } from './faq';

const DEROULE = [
  { titre: 'Échange de cadrage', texte: 'Nous fixons ensemble le périmètre à évaluer et les accès nécessaires.' },
  { titre: 'Scan et exposition externe', texte: 'Scan de vulnérabilités automatisé et évaluation de ce que votre organisation expose sur Internet.' },
  { titre: 'Revue des configurations', texte: 'Revue rapide des configurations critiques et vérification des bonnes pratiques essentielles.' },
  { titre: 'Tests ciblés', texte: 'Tests ciblés sur les points sensibles repérés lors des étapes précédentes.' },
  { titre: 'Rapport synthétique', texte: 'Rapport de 15 à 20 pages : top 10 des vulnérabilités critiques, plan d’action prioritaire (quick wins) et score de maturité cyber.' },
  { titre: 'Restitution en visio', texte: 'Présentation des résultats et des priorités, pour décider rapidement de la suite.' },
];

const PUBLICS = [
  { titre: 'PME', texte: 'Pour obtenir une première vision claire de votre niveau de sécurité, sans engager d’emblée un audit complet.' },
  { titre: 'ETI', texte: 'Pour évaluer rapidement une entité, un site ou un périmètre précis avant d’arbitrer vos investissements cybersécurité.' },
  { titre: 'Directions techniques et RSSI', texte: 'Pour objectiver les risques critiques, prioriser les corrections et appuyer une décision auprès de la direction.' },
];

export default function AuditFlashPage() {
  return (
    <div className="relative min-h-screen antialiased text-slate-300 selection:bg-cyan-500 selection:text-black">
      <div className="fixed inset-0 scanlines pointer-events-none h-screen w-screen"></div>

      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute w-full h-full bg-void opacity-60"></div>
        <div className="stars opacity-20"></div>
      </div>

      <div className="absolute top-1/4 left-10 opacity-20 animate-float hidden md:block" style={{ animationDelay: '0s' }}>
        <Box className="w-24 h-24 text-cyan-500" />
      </div>
      <div className="absolute bottom-1/3 right-20 opacity-20 animate-float hidden md:block" style={{ animationDelay: '2s' }}>
        <Cpu className="w-16 h-16 text-cyan-500" />
      </div>

      <div className="relative z-10">
        <PromoBanner />
        <Navbar />
        
        <section className="relative pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-cyan-400 tracking-[0.2em] text-xs uppercase mb-4">
                Cybersécurité Opérationnelle
              </h2>
              <h1 className="brand-h1">
                Diagnostic flash cybersécurité
              </h1>
              <p className="text-lg md:text-xl text-slate-400 font-light tracking-wide border-l-2 border-cyan-500 pl-6 text-left mb-6">
                Le <strong>diagnostic flash</strong> (ou audit flash) est une <strong>évaluation rapide</strong> et ciblée de votre sécurité informatique, conçue pour identifier rapidement les <strong>vulnérabilités critiques</strong> et les points d&apos;amélioration prioritaires.
              </p>
              <p className="text-lg md:text-xl text-slate-400 font-light tracking-wide border-l-2 border-cyan-500 pl-6 text-left">
                Idéal pour obtenir une <strong>vision claire</strong> de votre niveau de sécurité en quelques jours, ce diagnostic, mené en <strong>3 à 5 jours selon le périmètre</strong>, permet de prendre des <strong>décisions rapides</strong> et d&apos;orienter vos investissements cybersécurité.
              </p>
            </div>
          </div>
        </section>

        <section className="relative z-10 border-y border-white/5 bg-black/40">
          <div className="max-w-7xl mx-auto px-6 py-6 flex items-center gap-10 overflow-hidden">
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-[0.6rem] uppercase tracking-[0.3em] text-cyan-400">
                Avantages
              </span>
              <div className="h-px w-12 bg-gradient-to-r from-cyan-500/60 to-transparent"></div>
            </div>
            <div className="relative w-full overflow-hidden">
              <div className="flex gap-10 items-center whitespace-nowrap animate-marquee text-slate-300/80 text-sm md:text-base">
                <div className="flex items-center gap-2 uppercase tracking-[0.25em] text-xs md:text-[0.7rem]">
                  <Zap className="w-5 h-5 text-cyan-400" />
                  <span>Rapidité</span>
                </div>
                <div className="flex items-center gap-2 uppercase tracking-[0.25em] text-xs md:text-[0.7rem]">
                  <Target className="w-5 h-5 text-cyan-400" />
                  <span>Ciblé</span>
                </div>
                <div className="flex items-center gap-2 uppercase tracking-[0.25em] text-xs md:text-[0.7rem]">
                  <TrendingUp className="w-5 h-5 text-cyan-400" />
                  <span>Actionnable</span>
                </div>
                <div className="flex items-center gap-2 uppercase tracking-[0.25em] text-xs md:text-[0.7rem]">
                  <Clock className="w-5 h-5 text-cyan-400" />
                  <span>Efficace</span>
                </div>
                <div className="flex items-center gap-2 uppercase tracking-[0.25em] text-xs md:text-[0.7rem]">
                  <Zap className="w-5 h-5 text-cyan-400" />
                  <span>Rapidité</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pt-24 relative z-10">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-light text-white tracking-tight mb-6">
              Qu&apos;est-ce qu&apos;un diagnostic flash cybersécurité ?
            </h2>
            <div className="space-y-4 text-slate-300 leading-relaxed">
              <p>
                Un diagnostic flash est une photographie rapide de votre sécurité informatique. En quelques jours, nos
                consultants combinent des outils automatisés et une analyse humaine pour repérer les vulnérabilités
                critiques, vérifier les configurations qui comptent le plus et dire clairement par quoi commencer.
              </p>
              <p>
                Il ne remplace ni un <a href="/audit-cybersecurite" className="text-cyan-400 hover:underline">audit de cybersécurité complet</a>,
                ni un <a href="/pentest" className="text-cyan-400 hover:underline">test d&apos;intrusion</a> : il sert à décider vite et à
                orienter la suite. Il est particulièrement utile quand une décision doit être prise rapidement (achat,
                due diligence, incident récent) ou pour préparer un audit plus approfondi.
              </p>
            </div>

            <h2 className="text-3xl md:text-4xl font-light text-white tracking-tight mt-16 mb-8">
              Pour qui ?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PUBLICS.map((p) => (
                <div key={p.titre} className="glass-panel p-6 rounded-xl border border-white/5">
                  <h3 className="text-lg font-medium text-white mb-3">{p.titre}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{p.texte}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-32 relative z-10">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-end justify-between mb-16 border-b border-white/10 pb-4">
              <h3 className="text-4xl font-light text-white tracking-tight">
                Pourquoi choisir le diagnostic flash ?
              </h3>
              <span className="text-cyan-500 font-mono text-xs">01 // BÉNÉFICES</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="tilt-card group relative z-10 p-1">
                <div className="glass-panel h-full p-8 rounded-xl relative overflow-hidden border-cyan-500/30 shadow-[0_0_15px_rgba(128,172,225,0.1)]">
                  <div className="absolute -right-4 -top-4 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all"></div>
                  <div className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-full border border-cyan-500/30 bg-black/50 text-cyan-400 shadow-[0_0_10px_rgba(128,172,225,0.4)] group-hover:scale-110 transition-transform duration-300">
                    <Clock className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-medium text-white mb-4">Résultats rapides</h4>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Obtenez un diagnostic en 3 à 5 jours selon le périmètre pour prendre des décisions éclairées rapidement
                  </p>
                </div>
              </div>

              <div className="tilt-card group relative z-10 p-1">
                <div className="glass-panel h-full p-8 rounded-xl relative overflow-hidden">
                  <div className="absolute -right-4 -top-4 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all"></div>
                  <div className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-full border border-white/10 bg-black/50 text-cyan-400 group-hover:scale-110 transition-transform duration-300">
                    <Target className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-medium text-white mb-4">Focus prioritaire</h4>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Concentration sur les vulnérabilités critiques et les quick wins
                  </p>
                </div>
              </div>

              <div className="tilt-card group relative z-10 p-1">
                <div className="glass-panel h-full p-8 rounded-xl relative overflow-hidden">
                  <div className="absolute -right-4 -top-4 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all"></div>
                  <div className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-full border border-white/10 bg-black/50 text-cyan-400 group-hover:scale-110 transition-transform duration-300">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-medium text-white mb-4">ROI immédiat</h4>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Investissement limité pour un impact maximal sur votre posture de sécurité
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-32 relative z-10">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-end justify-between mb-16 border-b border-white/10 pb-4">
              <h3 className="text-4xl font-light text-white tracking-tight">
                Contenu du diagnostic
              </h3>
              <span className="text-cyan-500 font-mono text-xs">02 // CONTENU</span>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="glass-panel p-8 rounded-xl border border-white/5">
                <h3 className="text-2xl font-bold text-cyan-400 mb-6">Analyses effectuées</h3>
                <ul className="space-y-4 text-slate-300">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span>Scan de vulnérabilités automatisé</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span>Revue rapide des configurations critiques</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span>Évaluation de l&apos;exposition externe</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span>Vérification des bonnes pratiques essentielles</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span>Tests ciblés sur points sensibles</span>
                  </li>
                </ul>
              </div>

              <div className="glass-panel p-8 rounded-xl border border-white/5">
                <h3 className="text-2xl font-bold text-cyan-400 mb-6">Livrables express</h3>
                <ul className="space-y-4 text-slate-300">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span>Rapport synthétique (15-20 pages)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span>Top 10 des vulnérabilités critiques</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span>Plan d&apos;action prioritaire (Quick Wins)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span>Score de maturité cyber</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span>Présentation des résultats en visio</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 relative z-10">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex items-end justify-between mb-12 border-b border-white/10 pb-4">
              <h2 className="text-4xl font-light text-white tracking-tight">
                Déroulé du diagnostic flash
              </h2>
              <span className="text-cyan-500 font-mono text-xs">03 // DÉROULÉ</span>
            </div>
            <ol className="space-y-6">
              {DEROULE.map((e, i) => (
                <li key={e.titre} className="flex gap-5">
                  <span className="shrink-0 w-10 h-10 rounded-full border border-cyan-500/40 text-cyan-400 font-mono flex items-center justify-center">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-medium text-white">{e.titre}</h3>
                    <p className="text-slate-400 leading-relaxed">{e.texte}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-slate-400">
              Durée totale : <strong className="text-white">3 à 5 jours selon le périmètre</strong>.
            </p>
          </div>
        </section>

        <section className="py-24 relative z-10">
          <div className="max-w-4xl mx-auto px-6">
            <div className="flex items-end justify-between mb-12 border-b border-white/10 pb-4">
              <h2 className="text-4xl font-light text-white tracking-tight">Questions fréquentes</h2>
              <span className="text-cyan-500 font-mono text-xs">04 // FAQ</span>
            </div>
            <div className="space-y-4">
              {AUDIT_FLASH_FAQ.map((f) => (
                <details key={f.question} className="glass-panel rounded-xl border border-white/5 p-6 group">
                  <summary className="cursor-pointer text-white font-medium list-none flex justify-between gap-4">
                    <h3 className="text-base font-medium">{f.question}</h3>
                    <span className="text-cyan-400 group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="mt-4 text-slate-400 leading-relaxed">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-32 relative z-10">
          <div className="absolute right-0 top-1/4 w-1/2 h-1/2 bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none"></div>

          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="glass-panel p-12 rounded-2xl border-2 border-cyan-500/20 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/5 to-transparent pointer-events-none"></div>
              
              <h2 className="text-4xl md:text-5xl font-semibold text-white mb-6 tracking-tight relative z-10">
                Besoin d&apos;un diagnostic rapide ?
              </h2>
              <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto relative z-10">
                Le diagnostic flash vous permet d&apos;identifier rapidement vos priorités cyber et de passer à l&apos;action.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
                <a
                  href="https://calendly.com/expert-securitrust"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand"
                >
                  Nous contacter
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </section>



        {/* Services liés */}
        <section className="py-16 px-6 relative z-10">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-xl font-light text-white mb-6 border-b border-white/10 pb-3">Services complémentaires</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { title: 'Pentest', href: '/pentest', desc: 'Tests d\'intrusion externe, interne, web et mobile menés par des experts certifiés OSCP.' },
                { title: 'Pentest Externe', href: '/pentest-externe', desc: 'Tests d\'intrusion approfondis sur vos assets exposés après identification des vulnérabilités en diagnostic flash.' },
                { title: 'Audit Cybersécurité', href: '/audit-cybersecurite', desc: 'Audit complet et méthodique de votre posture de sécurité pour un bilan exhaustif.' },
              ].map((s, i) => (
                <a key={i} href={s.href} className="group glass-panel rounded-xl p-5 border border-white/5 hover:border-cyan-500/30 transition-all">
                  <h3 className="text-white font-semibold mb-2 group-hover:text-cyan-400 transition-colors">{s.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-3">{s.desc}</p>
                  <span className="text-cyan-400 text-xs font-mono flex items-center gap-1">En savoir plus →</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
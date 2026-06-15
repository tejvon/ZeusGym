import React, { useState } from 'react';
import { Phone, MessageCircle, MapPin, Menu, X, Clock, ArrowRight, Send } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  DATA — replace with real Zeus Gym content (photos, copy, numbers) */
/* ------------------------------------------------------------------ */

const PHONE_DISPLAY = '+91 98765 43210';
const PHONE_TEL = '+919876543210';
const WHATSAPP = 'https://wa.me/919876543210';

const BRANCHES = [
  {
    name: 'Whitefield (Flagship)',
    area: 'ITPL Main Road, Whitefield',
    hours: '5:00 AM – 11:00 PM',
    tag: 'Flagship',
  },
  {
    name: 'Marathahalli',
    area: 'Outer Ring Road, Marathahalli',
    hours: '5:00 AM – 10:30 PM',
    tag: 'Branch 02',
  },
  {
    name: 'Indiranagar',
    area: '100 Feet Road, Indiranagar',
    hours: '5:00 AM – 10:30 PM',
    tag: 'Branch 03',
  },
];

const PLANS = [
  { name: 'Monthly', price: '1,999', period: '/ month', features: ['Full gym access', 'Locker facility', '1 free PT session'], featured: false },
  { name: 'Quarterly', price: '5,499', period: '/ 3 months', features: ['Full gym access', 'Locker facility', '2 free PT sessions', 'Diet guidance'], featured: false },
  { name: 'Half-Yearly', price: '9,999', period: '/ 6 months', features: ['Full gym access', 'All group classes', '4 free PT sessions', 'Diet & progress tracking'], featured: false },
  { name: 'Annual', price: '17,999', period: '/ year', features: ['Full gym access — all branches', 'Unlimited group classes', 'Monthly PT sessions', 'Priority trainer support', '2 guest passes / month'], featured: true },
];

const TRAINERS = [
  { name: 'Arjun Reddy', role: 'Strength & Conditioning', exp: '8 yrs experience', init: 'AR' },
  { name: 'Priya Nair', role: 'Yoga & Mobility', exp: '6 yrs experience', init: 'PN' },
  { name: 'Vikram Singh', role: 'CrossFit & HIIT', exp: '10 yrs experience', init: 'VS' },
  { name: 'Sneha Rao', role: 'Nutrition & Weight Loss', exp: '5 yrs experience', init: 'SR' },
];

const TRANSFORMATIONS = [
  { name: 'Rohit K.', stat: '-18 kg', duration: 'in 5 months', quote: 'Showed up tired every evening. The trainers built a plan around my schedule, not the other way around.' },
  { name: 'Ananya M.', stat: '+6 kg lean', duration: 'in 4 months', quote: 'First gym where the coaches actually tracked my numbers week to week. I could see the plan working.' },
  { name: 'Deepak S.', stat: '-22 kg', duration: 'in 7 months', quote: 'Group classes kept me consistent. Three branches near home meant I never had an excuse to skip.' },
];

const GALLERY = [
  'Cardio Zone', 'Free Weights', 'CrossFit Arena', 'Group Classes', 'Locker Rooms', 'Steam & Sauna',
];

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'branches', label: 'Branches' },
  { id: 'plans', label: 'Plans' },
  { id: 'trainers', label: 'Trainers' },
  { id: 'transformations', label: 'Results' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

/* ------------------------------------------------------------------ */
/*  SIGNATURE ELEMENT — the bolt mark, used as accent / bullet/ divider */
/* ------------------------------------------------------------------ */

function Bolt({ className = '', style = {} }) {
  return <span className={`zg-bolt ${className}`} style={style} aria-hidden="true" />;
}

/* ------------------------------------------------------------------ */
/*  MAIN COMPONENT                                                     */
/* ------------------------------------------------------------------ */

export default function ZeusGymDemo() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="zg-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300..900&family=Manrope:wght@400;500;600;800&family=Space+Mono:wght@400;700&display=swap');

        .zg-root {
          --ink: #181820;
          --ink-soft: #6E6E78;
          --paper: #FAFAF8;
          --surface: #FFFFFF;
          --surface-tint: #F1F0F8;
          --primary: #4F3FF0;
          --primary-bright: #6A5CFF;
          --primary-soft: #ECEAFE;
          --accent: #D8FB3C;
          --teal: #5EEAD4;
          --line: rgba(24,24,32,0.08);
          font-family: 'Manrope', sans-serif;
          color: var(--ink);
          background: var(--paper);
          line-height: 1.55;
          overflow-x: hidden;
        }
        .zg-root * { box-sizing: border-box; margin: 0; padding: 0; }
        .zg-root h1, .zg-root h2, .zg-root h3 {
          font-family: 'Fraunces', serif;
          font-weight: 900;
          letter-spacing: -0.01em;
          line-height: 1.05;
        }
        .zg-root a { text-decoration: none; color: inherit; }
        .zg-root button { font-family: inherit; cursor: pointer; border: none; }
        .zg-root section { padding: 5rem 1.5rem; }
        @media (max-width: 700px) { .zg-root section { padding: 3.5rem 1.25rem; } }

        .zg-inner { max-width: 1140px; margin: 0 auto; }

        /* ---- Signature bolt mark ---- */
        .zg-bolt {
          display: inline-block;
          width: 0.55em; height: 1em;
          background: currentColor;
          clip-path: polygon(38% 0%, 78% 0%, 48% 42%, 82% 42%, 22% 100%, 42% 52%, 8% 52%);
          flex-shrink: 0;
        }

        /* ---- Eyebrow / labels ---- */
        .zg-eyebrow {
          font-family: 'Space Mono', monospace;
          font-size: 0.78rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--primary);
        }

        /* ---- Buttons ---- */
        .zg-btn {
          display: inline-flex; align-items: center; justify-content: center; gap: 0.55rem;
          padding: 0.85rem 1.6rem;
          font-weight: 800; font-size: 0.92rem;
          letter-spacing: 0.04em;
          border-radius: 2px;
          transition: transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
          white-space: nowrap;
        }
        .zg-btn:active { transform: scale(0.97); }
        .zg-btn-gold { background: var(--primary); color: #FFFFFF; }
        .zg-btn-gold:hover { background: var(--primary-bright); box-shadow: 0 6px 24px rgba(79,63,240,0.28); }
        .zg-btn-outline { background: transparent; color: var(--ink); border: 1.5px solid var(--line); }
        .zg-btn-outline:hover { border-color: var(--primary); color: var(--primary); }
        .zg-btn-outline-dark { background: transparent; color: var(--ink); border: 1.5px solid var(--line); }
        .zg-btn-outline-dark:hover { border-color: var(--primary); color: var(--primary); }

        /* ================= HEADER ================= */
        .zg-header {
          position: sticky; top: 0; z-index: 50;
          background: rgba(250,250,248,0.85);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--line);
        }
        .zg-nav {
          max-width: 1140px; margin: 0 auto;
          display: flex; align-items: center; justify-content: space-between;
          padding: 0.9rem 1.5rem;
        }
        .zg-logo { display: flex; align-items: center; gap: 0.4rem; color: var(--ink); }
        .zg-logo-bolt { color: var(--primary); width: 0.7em; height: 1.3em; }
        .zg-logo-text { font-family: 'Fraunces', serif; font-weight: 900; font-size: 1.35rem; letter-spacing: 0.02em; }
        .zg-logo-text span { color: var(--primary); }

        .zg-nav-links { display: flex; gap: 1.6rem; }
        .zg-nav-link {
          font-size: 0.82rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--ink-soft); transition: color 0.15s ease;
        }
        .zg-nav-link:hover { color: var(--primary); }

        .zg-nav-ctas { display: flex; align-items: center; gap: 0.75rem; }
        .zg-burger { display: none; background: none; color: var(--ink); padding: 0.3rem; }

        @media (max-width: 880px) {
          .zg-nav-links { display: none; }
          .zg-nav-ctas .zg-btn-outline { display: none; }
          .zg-burger { display: flex; }
        }
        .zg-mobile-menu {
          display: flex; flex-direction: column; gap: 0.2rem;
          padding: 0.5rem 1.5rem 1.2rem;
          border-top: 1px solid var(--line);
        }
        .zg-mobile-menu a, .zg-mobile-menu button {
          text-align: left; padding: 0.7rem 0; color: var(--ink);
          font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; font-size: 0.85rem;
          background: none; border-bottom: 1px solid var(--line);
        }

        /* ================= HERO ================= */
        .zg-hero {
          position: relative;
          background: var(--paper);
          color: var(--ink);
          padding-top: 6rem; padding-bottom: 5rem;
          overflow: hidden;
        }
        .zg-hero-glow {
          position: absolute; top: -25%; right: -15%;
          width: 65vw; height: 65vw; max-width: 760px; max-height: 760px;
          background: radial-gradient(circle, rgba(79,63,240,0.14) 0%, rgba(94,234,212,0.10) 45%, transparent 72%);
          pointer-events: none;
        }
        .zg-hero-bolt-bg {
          position: absolute; right: -4%; top: 8%;
          width: 38vw; max-width: 420px; height: 70vw; max-height: 760px;
          opacity: 0.06; color: var(--primary);
          transform: rotate(8deg);
        }
        .zg-hero-content { position: relative; z-index: 2; max-width: 1140px; margin: 0 auto; }
        .zg-hero-eyebrow { color: var(--primary); margin-bottom: 1.4rem; }
        .zg-hero-title {
          font-size: clamp(2.6rem, 8vw, 5.4rem);
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-bright) 55%, var(--teal) 120%);
          -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent;
          margin-bottom: 0.4rem;
        }
        .zg-hero-title-2 { font-size: clamp(2.6rem, 8vw, 5.4rem); color: var(--ink); margin-bottom: 1.4rem; }
        .zg-hero-sub {
          font-size: 1.05rem; color: var(--ink-soft); max-width: 540px; margin-bottom: 2.2rem;
        }
        .zg-hero-ctas { display: flex; flex-wrap: wrap; gap: 0.9rem; margin-bottom: 3.2rem; }

        .zg-stats { display: flex; flex-wrap: wrap; gap: 2.4rem; border-top: 1px solid var(--line); padding-top: 1.8rem; }
        .zg-stat-num { font-family: 'Space Mono', monospace; font-size: 1.7rem; font-weight: 700; color: var(--primary); }
        .zg-stat-label { font-size: 0.74rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--ink-soft); margin-top: 0.2rem; }

        /* ================= SECTION HEADINGS ================= */
        .zg-section-head { max-width: 640px; margin-bottom: 3rem; }
        .zg-section-head .zg-eyebrow { color: var(--primary); margin-bottom: 0.8rem; }
        .zg-section-head h2 { font-size: clamp(2rem, 5vw, 3rem); color: var(--ink); }

        /* ================= ABOUT ================= */
        .zg-about { background: var(--paper); }
        .zg-about-grid { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 3rem; align-items: start; }
        @media (max-width: 800px) { .zg-about-grid { grid-template-columns: 1fr; } }
        .zg-about-text p { margin-bottom: 1.2rem; color: var(--ink-soft); font-size: 1.02rem; max-width: 480px; }
        .zg-about-text h2 { font-size: clamp(1.9rem, 5vw, 2.8rem); margin-bottom: 1.2rem; }
        .zg-mission-cards { display: flex; flex-direction: column; gap: 1rem; }
        .zg-mission-card {
          background: var(--surface-tint); border-left: 3px solid var(--primary);
          padding: 1.4rem 1.6rem;
        }
        .zg-mission-card h3 { font-size: 1.05rem; font-family: 'Manrope', sans-serif; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; margin-bottom: 0.4rem; display: flex; align-items: center; gap: 0.5rem; color: var(--ink); }
        .zg-mission-card h3 .zg-bolt { color: var(--primary); width: 0.6em; }
        .zg-mission-card p { color: var(--ink-soft); font-size: 0.95rem; }

        /* ================= BRANCHES ================= */
        .zg-branches { background: var(--surface-tint); }
        .zg-branches-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.6rem; }
        .zg-branch-card { background: var(--surface); border: 1px solid var(--line); }
        .zg-branch-map {
          height: 140px;
          background:
            linear-gradient(135deg, rgba(79,63,240,0.12), rgba(94,234,212,0.14)),
            repeating-linear-gradient(0deg, rgba(24,24,32,0.04) 0 1px, transparent 1px 28px),
            repeating-linear-gradient(90deg, rgba(24,24,32,0.04) 0 1px, transparent 1px 28px);
          background-color: var(--surface-tint);
          position: relative;
        }
        .zg-branch-map .zg-pin {
          position: absolute; top: 50%; left: 50%; transform: translate(-50%,-60%);
          color: var(--primary); width: 1.6rem; height: 1.6rem;
        }
        .zg-branch-body { padding: 1.4rem 1.5rem 1.6rem; }
        .zg-branch-tag {
          font-family: 'Space Mono', monospace; font-size: 0.7rem; letter-spacing: 0.15em; text-transform: uppercase;
          color: var(--primary); margin-bottom: 0.5rem; display: block;
        }
        .zg-branch-body h3 { font-size: 1.3rem; margin-bottom: 0.5rem; color: var(--ink); }
        .zg-branch-meta { display: flex; align-items: flex-start; gap: 0.5rem; color: var(--ink-soft); font-size: 0.9rem; margin-bottom: 0.4rem; }
        .zg-branch-meta svg { flex-shrink: 0; margin-top: 0.15rem; color: var(--primary); width: 1rem; height: 1rem; }
        .zg-branch-link { margin-top: 0.8rem; display: inline-flex; align-items: center; gap: 0.4rem; font-weight: 800; font-size: 0.85rem; letter-spacing: 0.04em; text-transform: uppercase; color: var(--ink); border-bottom: 2px solid var(--primary); padding-bottom: 0.15rem; }

        /* ================= PLANS ================= */
        .zg-plans { background: var(--surface-tint); color: var(--ink); }
        .zg-plans-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 1.4rem; }
        .zg-plan-card {
          background: var(--surface); border: 1px solid var(--line);
          padding: 1.8rem 1.5rem; display: flex; flex-direction: column; position: relative;
        }
        .zg-plan-card.featured {
          border-color: transparent; background: var(--accent);
          box-shadow: 0 18px 50px rgba(216,251,60,0.35);
        }
        .zg-plan-ribbon {
          position: absolute; top: -0.7rem; right: 1.2rem;
          background: var(--ink); color: var(--accent);
          font-size: 0.68rem; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase;
          padding: 0.3rem 0.6rem;
        }
        .zg-plan-name { font-family: 'Space Mono', monospace; font-size: 0.78rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--primary); margin-bottom: 0.8rem; }
        .zg-plan-price { font-family: 'Fraunces', serif; font-weight: 900; font-size: 2.3rem; line-height: 1; margin-bottom: 0.2rem; color: var(--ink); }
        .zg-plan-price span { font-size: 1.1rem; }
        .zg-plan-period { color: var(--ink-soft); font-size: 0.85rem; margin-bottom: 1.4rem; }
        .zg-plan-features { list-style: none; flex-grow: 1; margin-bottom: 1.6rem; }
        .zg-plan-features li { display: flex; align-items: flex-start; gap: 0.6rem; font-size: 0.9rem; color: var(--ink-soft); margin-bottom: 0.65rem; }
        .zg-plan-features .zg-bolt { color: var(--primary); width: 0.6em; margin-top: 0.2em; }
        .zg-plan-card.featured .zg-plan-features .zg-bolt { color: var(--ink); }
        .zg-plan-card .zg-btn { width: 100%; }

        /* ================= TRAINERS ================= */
        .zg-trainers { background: var(--paper); }
        .zg-trainers-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.6rem; }
        .zg-trainer-card { text-align: left; }
        .zg-trainer-avatar {
          width: 100%; aspect-ratio: 4/5;
          background: linear-gradient(150deg, var(--primary) 0%, var(--primary-bright) 55%, var(--teal) 145%);
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 1rem; border: 1px solid var(--line);
          position: relative; overflow: hidden;
        }
        .zg-trainer-avatar span {
          font-family: 'Fraunces', serif; font-weight: 900; font-size: 2.6rem; color: #FFFFFF;
          letter-spacing: 0.05em;
        }
        .zg-trainer-card h3 { font-size: 1.15rem; margin-bottom: 0.2rem; color: var(--ink); }
        .zg-trainer-role { font-family: 'Space Mono', monospace; font-size: 0.74rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--primary); margin-bottom: 0.2rem; }
        .zg-trainer-exp { color: var(--ink-soft); font-size: 0.85rem; }

        /* ================= TRANSFORMATIONS ================= */
        .zg-transformations { background: var(--surface-tint); }
        .zg-transform-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.6rem; }
        .zg-transform-card { background: var(--surface); border: 1px solid var(--line); }
        .zg-transform-split { display: flex; height: 150px; }
        .zg-transform-before, .zg-transform-after { flex: 1; display: flex; align-items: flex-end; padding: 0.6rem 0.8rem; position: relative; }
        .zg-transform-before { background: var(--surface-tint); color: var(--ink-soft); }
        .zg-transform-after { background: var(--primary); color: #FFFFFF; }
        .zg-transform-split label { font-family: 'Space Mono', monospace; font-size: 0.68rem; letter-spacing: 0.18em; text-transform: uppercase; font-weight: 700; }
        .zg-transform-body { padding: 1.3rem 1.4rem 1.6rem; }
        .zg-transform-stat { font-family: 'Fraunces', serif; font-weight: 900; font-size: 1.9rem; color: var(--ink); }
        .zg-transform-stat span { font-family: 'Space Mono', monospace; font-size: 0.85rem; font-weight: 400; color: var(--ink-soft); margin-left: 0.4rem; }
        .zg-transform-name { font-weight: 800; font-size: 0.9rem; letter-spacing: 0.04em; text-transform: uppercase; margin: 0.5rem 0 0.6rem; color: var(--primary); font-family: 'Space Mono', monospace; }
        .zg-transform-quote { font-size: 0.92rem; color: var(--ink-soft); font-style: italic; }

        /* ================= GALLERY ================= */
        .zg-gallery { background: var(--paper); color: var(--ink); }
        .zg-gallery-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem; }
        .zg-gallery-tile {
          aspect-ratio: 1; position: relative; overflow: hidden;
          background: var(--surface); border: 1px solid var(--line);
          display: flex; align-items: flex-end; padding: 1rem;
        }
        .zg-gallery-tile::before {
          content: ''; position: absolute; inset: 0;
          background: linear-gradient(155deg, rgba(79,63,240,0.16), rgba(216,251,60,0.22));
          clip-path: polygon(38% 0%, 78% 0%, 48% 42%, 100% 42%, 100% 100%, 0 100%, 0 52%, 8% 52%);
          opacity: 0.8;
        }
        .zg-gallery-tile span {
          position: relative; z-index: 1;
          font-family: 'Space Mono', monospace; font-size: 0.78rem; letter-spacing: 0.12em; text-transform: uppercase; font-weight: 700;
          color: var(--ink);
        }

        /* ================= CONTACT ================= */
        .zg-contact { background: var(--surface-tint); }
        .zg-contact-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 3rem; }
        @media (max-width: 800px) { .zg-contact-grid { grid-template-columns: 1fr; } }
        .zg-contact-item { display: flex; gap: 0.9rem; align-items: flex-start; margin-bottom: 1.4rem; }
        .zg-contact-item .zg-icon-wrap {
          width: 2.4rem; height: 2.4rem; flex-shrink: 0;
          background: var(--primary-soft); color: var(--primary);
          display: flex; align-items: center; justify-content: center;
        }
        .zg-contact-item h3 { font-family: 'Manrope', sans-serif; font-size: 0.95rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 0.2rem; color: var(--ink); }
        .zg-contact-item p { color: var(--ink-soft); font-size: 0.92rem; }

        .zg-form { display: flex; flex-direction: column; gap: 0.9rem; background: var(--surface); padding: 1.8rem; border: 1px solid var(--line); }
        .zg-form label { font-size: 0.74rem; letter-spacing: 0.14em; text-transform: uppercase; font-weight: 700; color: var(--ink-soft); margin-bottom: 0.3rem; display: block; }
        .zg-form input, .zg-form textarea {
          width: 100%; padding: 0.75rem 0.9rem; border: 1px solid var(--line);
          background: var(--paper); font-family: inherit; font-size: 0.92rem; color: var(--ink); resize: vertical;
        }
        .zg-form input:focus, .zg-form textarea:focus { outline: 2px solid var(--primary); outline-offset: 1px; }
        .zg-form-success {
          background: var(--primary); color: #FFFFFF; padding: 1.5rem;
          text-align: center; font-weight: 700;
        }

        /* ================= FOOTER ================= */
        .zg-footer { background: var(--ink); color: rgba(250,250,248,0.7); padding: 3.5rem 1.5rem 1.5rem; }
        .zg-footer-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 2rem; margin-bottom: 2.5rem; }
        .zg-footer-grid h3 { font-family: 'Manrope', sans-serif; font-size: 0.8rem; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: var(--accent); margin-bottom: 0.9rem; }
        .zg-footer-grid p, .zg-footer-grid a { display: block; font-size: 0.88rem; margin-bottom: 0.45rem; color: rgba(250,250,248,0.65); }
        .zg-footer-grid a:hover { color: var(--accent); }
        .zg-footer-bottom {
          border-top: 1px solid rgba(250,250,248,0.12); padding-top: 1.5rem;
          display: flex; flex-wrap: wrap; justify-content: space-between; gap: 1rem;
          font-size: 0.78rem; color: rgba(250,250,248,0.4);
        }
        .zg-footer-bottom strong { color: rgba(250,250,248,0.6); }

        /* ================= WHATSAPP FLOAT ================= */
        .zg-wa-float {
          position: fixed; bottom: 1.4rem; right: 1.4rem; z-index: 60;
          width: 3.4rem; height: 3.4rem; border-radius: 50%;
          background: var(--accent); color: var(--ink);
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 8px 24px rgba(216,251,60,0.55);
          animation: zg-pulse 2.4s ease-in-out infinite;
        }
        @keyframes zg-pulse {
          0%, 100% { box-shadow: 0 8px 24px rgba(216,251,60,0.55); }
          50% { box-shadow: 0 8px 24px rgba(216,251,60,0.55), 0 0 0 10px rgba(216,251,60,0.18); }
        }
        @media (prefers-reduced-motion: reduce) {
          .zg-wa-float { animation: none; }
        }
      `}</style>

      {/* ================= HEADER ================= */}
      <header className="zg-header">
        <nav className="zg-nav">
          <a href="#home" className="zg-logo" onClick={(e) => { e.preventDefault(); scrollTo('home'); }}>
            <Bolt className="zg-logo-bolt" />
            <span className="zg-logo-text">ZEUS <span>GYM</span></span>
          </a>
          <div className="zg-nav-links">
            {NAV_LINKS.map((l) => (
              <a key={l.id} href={`#${l.id}`} className="zg-nav-link" onClick={(e) => { e.preventDefault(); scrollTo(l.id); }}>
                {l.label}
              </a>
            ))}
          </div>
          <div className="zg-nav-ctas">
            <a href={`tel:${PHONE_TEL}`} className="zg-btn zg-btn-outline">
              <Phone size={15} /> Call
            </a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="zg-btn zg-btn-gold">
              <MessageCircle size={15} /> WhatsApp
            </a>
            <button className="zg-burger" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
        {menuOpen && (
          <div className="zg-mobile-menu">
            {NAV_LINKS.map((l) => (
              <a key={l.id} href={`#${l.id}`} onClick={(e) => { e.preventDefault(); scrollTo(l.id); }}>{l.label}</a>
            ))}
            <a href={`tel:${PHONE_TEL}`}>Call {PHONE_DISPLAY}</a>
          </div>
        )}
      </header>

      {/* ================= HERO ================= */}
      <section id="home" className="zg-hero">
        <div className="zg-hero-glow" />
        <Bolt className="zg-hero-bolt-bg" />
        <div className="zg-hero-content">
          <div className="zg-hero-eyebrow zg-eyebrow"><Bolt /> Whitefield · Bengaluru</div>
          <h1 className="zg-hero-title">FORGE</h1>
          <h1 className="zg-hero-title-2">YOUR POWER</h1>
          <p className="zg-hero-sub">
            Strength training, CrossFit, yoga and personal coaching across three Bengaluru locations.
            Real trainers, tracked progress, and a plan built around your goals — not a generic routine.
          </p>
          <div className="zg-hero-ctas">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="zg-btn zg-btn-gold">Join Now <ArrowRight size={16} /></a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="zg-btn zg-btn-outline"><MessageCircle size={16} /> WhatsApp Us</a>
            <a href={`tel:${PHONE_TEL}`} className="zg-btn zg-btn-outline"><Phone size={16} /> Call Now</a>
          </div>
          <div className="zg-stats">
            <div><div className="zg-stat-num">500+</div><div className="zg-stat-label">Active Members</div></div>
            <div><div className="zg-stat-num">03</div><div className="zg-stat-label">Branches in Bengaluru</div></div>
            <div><div className="zg-stat-num">12+</div><div className="zg-stat-label">Certified Trainers</div></div>
            <div><div className="zg-stat-num">2018</div><div className="zg-stat-label">Est.</div></div>
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="zg-about">
        <div className="zg-inner zg-about-grid">
          <div className="zg-about-text">
            <div className="zg-eyebrow" style={{ marginBottom: '0.8rem' }}><Bolt /> Our Story</div>
            <h2>Built for people who train around real life</h2>
            <p>
              Zeus Gym started as a single Whitefield floor for shift workers and students who couldn't make
              fixed class times. Today it's three branches across Bengaluru, but the idea hasn't changed:
              show up whenever you can, and leave with a plan that actually moves.
            </p>
            <p>
              Every member gets an assessment in week one, a trainer who checks in on progress, and access
              to every branch — so a busy week in Indiranagar doesn't mean a missed workout.
            </p>
          </div>
          <div className="zg-mission-cards">
            <div className="zg-mission-card">
              <h3><Bolt /> Vision</h3>
              <p>Be the gym Bengaluru recommends first — for results, not just equipment.</p>
            </div>
            <div className="zg-mission-card">
              <h3><Bolt /> Mission</h3>
              <p>Give every member a coach-backed plan, honest progress tracking, and a space that fits their schedule.</p>
            </div>
            <div className="zg-mission-card">
              <h3><Bolt /> What sets us apart</h3>
              <p>Certified trainers, three connected branches, and members who've kept results for years — not weeks.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BRANCHES ================= */}
      <section id="branches" className="zg-branches">
        <div className="zg-inner">
          <div className="zg-section-head">
            <div className="zg-eyebrow"><Bolt /> Locations</div>
            <h2>Three branches, one membership</h2>
          </div>
          <div className="zg-branches-grid">
            {BRANCHES.map((b) => (
              <div key={b.name} className="zg-branch-card">
                <div className="zg-branch-map"><MapPin className="zg-pin" /></div>
                <div className="zg-branch-body">
                  <span className="zg-branch-tag">{b.tag}</span>
                  <h3>{b.name}</h3>
                  <div className="zg-branch-meta"><MapPin size={16} /><span>{b.area}</span></div>
                  <div className="zg-branch-meta"><Clock size={16} /><span>{b.hours}</span></div>
                  <a href="#" className="zg-branch-link">Get Directions <ArrowRight size={14} /></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PLANS ================= */}
      <section id="plans" className="zg-plans">
        <div className="zg-inner">
          <div className="zg-section-head">
            <div className="zg-eyebrow"><Bolt /> Membership</div>
            <h2>Plans that scale with your commitment</h2>
          </div>
          <div className="zg-plans-grid">
            {PLANS.map((p) => (
              <div key={p.name} className={`zg-plan-card ${p.featured ? 'featured' : ''}`}>
                {p.featured && <div className="zg-plan-ribbon">Best Value</div>}
                <div className="zg-plan-name">{p.name}</div>
                <div className="zg-plan-price"><span>₹</span>{p.price}</div>
                <div className="zg-plan-period">{p.period}</div>
                <ul className="zg-plan-features">
                  {p.features.map((f) => (
                    <li key={f}><Bolt />{f}</li>
                  ))}
                </ul>
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={`zg-btn ${p.featured ? 'zg-btn-gold' : 'zg-btn-outline'}`}>
                  Choose Plan
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TRAINERS ================= */}
      <section id="trainers" className="zg-trainers">
        <div className="zg-inner">
          <div className="zg-section-head">
            <div className="zg-eyebrow"><Bolt /> Coaching Staff</div>
            <h2>Trainers who track every session</h2>
          </div>
          <div className="zg-trainers-grid">
            {TRAINERS.map((t) => (
              <div key={t.name} className="zg-trainer-card">
                <div className="zg-trainer-avatar"><span>{t.init}</span></div>
                <h3>{t.name}</h3>
                <div className="zg-trainer-role">{t.role}</div>
                <div className="zg-trainer-exp">{t.exp}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TRANSFORMATIONS ================= */}
      <section id="transformations" className="zg-transformations">
        <div className="zg-inner">
          <div className="zg-section-head">
            <div className="zg-eyebrow"><Bolt /> Results</div>
            <h2>Real members, real numbers</h2>
          </div>
          <div className="zg-transform-grid">
            {TRANSFORMATIONS.map((tr) => (
              <div key={tr.name} className="zg-transform-card">
                <div className="zg-transform-split">
                  <div className="zg-transform-before"><label>Before</label></div>
                  <div className="zg-transform-after"><label>After</label></div>
                </div>
                <div className="zg-transform-body">
                  <div className="zg-transform-stat">{tr.stat}<span>{tr.duration}</span></div>
                  <div className="zg-transform-name">{tr.name}</div>
                  <p className="zg-transform-quote">&ldquo;{tr.quote}&rdquo;</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= GALLERY ================= */}
      <section id="gallery" className="zg-gallery">
        <div className="zg-inner">
          <div className="zg-section-head">
            <div className="zg-eyebrow"><Bolt /> Inside Zeus Gym</div>
            <h2>Facilities across every branch</h2>
          </div>
          <div className="zg-gallery-grid">
            {GALLERY.map((g) => (
              <div key={g} className="zg-gallery-tile"><span>{g}</span></div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="zg-contact">
        <div className="zg-inner zg-contact-grid">
          <div>
            <div className="zg-section-head" style={{ marginBottom: '2rem' }}>
              <div className="zg-eyebrow"><Bolt /> Get In Touch</div>
              <h2>Start with a free assessment</h2>
            </div>
            <div className="zg-contact-item">
              <div className="zg-icon-wrap"><Phone size={18} /></div>
              <div><h3>Call Us</h3><p>{PHONE_DISPLAY}</p></div>
            </div>
            <div className="zg-contact-item">
              <div className="zg-icon-wrap"><MessageCircle size={18} /></div>
              <div><h3>WhatsApp</h3><p>Message us anytime — fastest response</p></div>
            </div>
            <div className="zg-contact-item">
              <div className="zg-icon-wrap"><MapPin size={18} /></div>
              <div><h3>Nearest Branch</h3><p>Whitefield · Marathahalli · Indiranagar</p></div>
            </div>
            <div className="zg-contact-item">
              <div className="zg-icon-wrap"><Clock size={18} /></div>
              <div><h3>Hours</h3><p>Open 7 days · 5:00 AM – 11:00 PM</p></div>
            </div>
          </div>
          <div>
            {sent ? (
              <div className="zg-form-success">Thanks — a Zeus Gym coach will call you back shortly.</div>
            ) : (
              <form className="zg-form" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="zg-name">Name</label>
                  <input id="zg-name" type="text" placeholder="Your name" required />
                </div>
                <div>
                  <label htmlFor="zg-phone">Phone Number</label>
                  <input id="zg-phone" type="tel" placeholder="10-digit mobile number" required />
                </div>
                <div>
                  <label htmlFor="zg-goal">What's your goal?</label>
                  <textarea id="zg-goal" rows={3} placeholder="Weight loss, muscle gain, general fitness..." />
                </div>
                <button type="submit" className="zg-btn zg-btn-gold" style={{ marginTop: '0.4rem' }}>
                  <Send size={15} /> Request a Callback
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="zg-footer">
        <div className="zg-inner">
          <div className="zg-footer-grid">
            <div>
              <h3>Zeus Gym</h3>
              <p>Strength, CrossFit & yoga across three Bengaluru branches. Real coaching, tracked results.</p>
            </div>
            <div>
              <h3>Branches</h3>
              {BRANCHES.map((b) => <p key={b.name}>{b.name}</p>)}
            </div>
            <div>
              <h3>Quick Links</h3>
              {NAV_LINKS.slice(1).map((l) => (
                <a key={l.id} href={`#${l.id}`} onClick={(e) => { e.preventDefault(); scrollTo(l.id); }}>{l.label}</a>
              ))}
            </div>
            <div>
              <h3>Contact</h3>
              <p>{PHONE_DISPLAY}</p>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="#" target="_blank" rel="noopener noreferrer">Facebook</a>
            </div>
          </div>
          <div className="zg-footer-bottom">
            <span>© 2026 Zeus Gym. All rights reserved.</span>
            <span>Site by <strong>Tejvon Technologies</strong></span>
          </div>
        </div>
      </footer>

      {/* WhatsApp floating button */}
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="zg-wa-float" aria-label="Chat on WhatsApp">
        <MessageCircle size={24} />
      </a>
    </div>
  );
}

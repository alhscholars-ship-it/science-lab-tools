'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';

interface LabSuite {
  id: string;
  title: string;
  subtitle: string;
  tags: string[];
  slug: string;
}

const ALL_IN_ONE_LABS: LabSuite[] = [
  {
    id: 'bio-lab',
    title: 'Bio Lab (All-in-One)',
    subtitle: 'Complete biology research suite — genetics, molecular prep, enzymes & ecology.',
    tags: ['PCR & Tm Annealing', 'Hardy-Weinberg & Chi²', 'Enzyme Kinetics', 'Growth Curves'],
    slug: 'bio-all-in-one-lab',
  },
  {
    id: 'physics-lab',
    title: 'Physics Lab (All-in-One)',
    subtitle: 'Complete physics practical suite — mechanics, optics, waves & uncertainty.',
    tags: ['Pendulum & g Error', 'Double-Slit Optics', 'Curve Fitting', 'Circuit Analysis'],
    slug: 'physics-all-in-one-lab',
  },
  {
    id: 'chemistry-lab',
    title: 'Chemistry Lab (All-in-One)',
    subtitle: 'Complete chemistry practical suite — kinetics, titration, buffers & thermo.',
    tags: ['Rate Laws & Orders', 'Titration Curves', 'Buffer & pH', 'Enthalpy & ΔG'],
    slug: 'chemistry-all-in-one-lab',
  },
];

const DOMAINS = [
  'All',
  'Physics',
  'Chemistry',
  'Biology',
  'Biochemistry',
  'Electronics',
  'Thermodynamics',
  'Optics & Waves',
  'Statistics & Lab',
] as const;

const PAID_CALCULATORS = Array.from({ length: 162 }, (_, idx) => {
  const domain = DOMAINS[1 + (idx % (DOMAINS.length - 1))];
  const topicsByDomain: Record<string, string[]> = {
    Physics: ['Relativistic Doppler', 'RLC Resonance', 'Compton Shift', 'Gyroscope Torque', 'Hall Voltage', 'Yukawa Potential'],
    Chemistry: ['Marcus Electron Transfer', 'BET Surface Area', 'Langmuir Isotherm', 'Arrhenius Activation', 'Debye-Huckel Activity', 'Nernst Multi-Cell'],
    Biology: ['Michaelis-Menten Hill', 'qPCR Efficiency', 'Fst Fixation Index', 'Lotka-Volterra Phase', 'Pharmacokinetic AUC', 'Codon Usage Bias'],
    Biochemistry: ['Henderson-Hasselbalch Multi', 'Isoelectric Point pI', 'Lineweaver-Burk Fit', 'Scatchard Binding', 'ATP Free Energy', 'SDS-PAGE MW'],
    Electronics: ['S-Parameter Smith', 'Butterworth Order', 'PLL Loop BW', 'MOSFET Subthreshold', 'Transmission Line Z0', 'ADC SNR/ENOB'],
    Thermodynamics: ['Peng-Robinson Fugacity', 'Brayton Efficiency', 'Psychrometric Dew', 'Clausius-Clapeyron', 'Gibbs Minimization', 'Exergy Destruction'],
    'Optics & Waves': ['Fresnel Reflection', 'Fabry-Perot Finesse', 'Grating Resolving', 'Gaussian Beam Waist', 'Fiber Dispersion', 'Mie Scattering'],
    'Statistics & Lab': ['Monte Carlo CI', 'ANOVA F-Ratio', 'Bayesian Posterior', 'GUM Uncertainty', 'Bland-Altman Limits', 'Mann-Whitney U'],
  };
  const list = topicsByDomain[domain] ?? ['Advanced Solver'];
  const baseName = list[idx % list.length];
  const variant = Math.floor(idx / list.length) + 1;
  return {
    id: `paid-calc-${idx + 1}`,
    code: `PRO-${String(idx + 1).padStart(3, '0')}`,
    title: `${baseName} Suite v${variant}`,
    domain,
    slug: `advance-calc-${idx + 1}`,
  };
});

export default function AdvanceLabsClientPage() {
  const [mode, setMode] = useState<'calculators' | 'labs'>('labs');
  const [selectedDomain, setSelectedDomain] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [selectedTool, setSelectedTool] = useState<string>('Bio Lab (All-in-One)');
  const [otpModalOpen, setOtpModalOpen] = useState(false);

  const [email, setEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [verifiedEmail, setVerifiedEmail] = useState<string | null>(null);
  const [trialsLeft, setTrialsLeft] = useState<number>(1);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const emailInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (otpModalOpen) {
      setTimeout(() => emailInputRef.current?.focus(), 60);
    }
  }, [otpModalOpen]);

  const filteredCalculators = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PAID_CALCULATORS.filter((c) => {
      const domainOk = selectedDomain === 'All' || c.domain === selectedDomain;
      const qOk = !q || c.title.toLowerCase().includes(q) || c.code.toLowerCase().includes(q) || c.domain.toLowerCase().includes(q);
      return domainOk && qOk;
    });
  }, [search, selectedDomain]);

  function openGateForTool(toolTitle: string) {
    setSelectedTool(toolTitle);
    setErrorMsg(null);
    setStatusMsg(`"${toolTitle}" kholne ke liye pehle @gmail.com par 6-digit code verify karein.`);
    setOtpModalOpen(true);
  }

  async function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setStatusMsg(null);
    const clean = email.trim().toLowerCase();
    if (!/^[a-z0-9._%+-]+@gmail\.com$/i.test(clean)) {
      setErrorMsg('Spelling check karein: sirf valid @gmail.com address allowed hai (e.g. name@gmail.com).');
      return;
    }
    setBusy(true);
    try {
      const res = await fetch('/api/auth/otp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: clean }),
      });
      const raw = await res.text();
      let data: { error?: string; devCode?: string } = {};
      try {
        data = JSON.parse(raw) as { error?: string; devCode?: string };
      } catch {
        data = { error: raw.slice(0, 160) || `HTTP ${res.status}` };
      }
      if (!res.ok) {
        setErrorMsg(data.error || `OTP bhejne mein masla aaya (HTTP ${res.status}).`);
        return;
      }
      setOtpSent(true);
      setStatusMsg(
        data.devCode
          ? `6-digit code bhej diya gaya (Dev Mode Code: ${data.devCode}).`
          : `6-digit code ${clean} par bhej diya gaya hai. Inbox/Spam check karein.`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Network error while sending OTP.');
    } finally {
      setBusy(false);
    }
  }

  async function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setBusy(true);
    try {
      const res = await fetch('/api/auth/otp/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase(), code: otpCode.trim() }),
      });
      const data = (await res.json()) as { error?: string; email?: string };
      if (!res.ok) {
        setErrorMsg(data.error || 'Galat ya expired code.');
        return;
      }
      setVerifiedEmail(data.email || email.trim().toLowerCase());
      setStatusMsg(`Verified! "${selectedTool}" ke liye aapka 1st free trial active ho gaya.`);
    } finally {
      setBusy(false);
    }
  }

  function handleStartTrial() {
    if (!verifiedEmail) {
      setErrorMsg('Pehle Gmail par 6-digit code verify karein.');
      return;
    }
    if (trialsLeft <= 0) {
      setErrorMsg('Aapka 1 free trial khatam ho chuka hai. JazzCash / Easypaisa se upgrade karein.');
      return;
    }
    setTrialsLeft((prev) => Math.max(0, prev - 1));
    setStatusMsg(`1st free trial unlocked for ${selectedTool} (${verifiedEmail}).`);
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-cyan-300">ALH Advance Platform</p>
          <h1 className="mt-1 text-3xl font-bold text-white">Advance Tools &amp; Labs</h1>
          <p className="mt-1 text-sm text-slate-400">
            Gmail 6-digit OTP login · <strong>1st trial free</strong> · <strong>{PAID_CALCULATORS.length}+ Paid Calculators</strong> · 3 All-in-One Labs.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/checkout/pk"
            className="rounded-xl bg-cyan-600 px-4 py-2 text-xs font-semibold text-white hover:bg-cyan-500"
          >
            Upgrade / Pay (PK)
          </Link>
          <Link
            href="/experiment-lab"
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-800"
          >
            Free Experiment Lab
          </Link>
        </div>
      </div>

      {/* 2 Primary Options */}
      <div className="grid gap-4 md:grid-cols-2">
        <button
          type="button"
          onClick={() => setMode('calculators')}
          className={`rounded-2xl border p-5 text-left transition ${
            mode === 'calculators'
              ? 'border-cyan-400 bg-cyan-950/30'
              : 'border-slate-800 bg-slate-900/70 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-cyan-300">Option 01</span>
            <span className="rounded-full bg-cyan-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-200">
              {PAID_CALCULATORS.length}+ Paid Grade
            </span>
          </div>
          <div className="mt-2 text-xl font-bold text-white">Advance Calculators</div>
          <p className="mt-1 text-xs text-slate-400">
            High-value paid-grade solvers across Physics, Chemistry, Biology, Electronics &amp; Stats.
          </p>
        </button>

        <button
          type="button"
          onClick={() => setMode('labs')}
          className={`rounded-2xl border p-5 text-left transition ${
            mode === 'labs'
              ? 'border-emerald-400 bg-emerald-950/30'
              : 'border-slate-800 bg-slate-900/70 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-emerald-300">Option 02</span>
            <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-200">
              3 All-in-One Labs
            </span>
          </div>
          <div className="mt-2 text-xl font-bold text-white">Advance Labs</div>
          <p className="mt-1 text-xs text-slate-400">
            Click kisi bhi lab par karein — automatic Gmail OTP sign-in box open hoga.
          </p>
        </button>
      </div>

      {/* Mode 1: 3 All-in-One Labs */}
      {mode === 'labs' && (
        <div className="grid gap-4 md:grid-cols-3">
          {ALL_IN_ONE_LABS.map((lab) => (
            <button
              key={lab.id}
              type="button"
              onClick={() => openGateForTool(lab.title)}
              className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/80 p-5 text-left transition hover:border-cyan-400"
            >
              <div>
                <span className="rounded bg-cyan-500/15 px-2 py-0.5 text-[10px] font-bold uppercase text-cyan-300">
                  All-in-One Lab
                </span>
                <h2 className="mt-3 text-lg font-bold text-white">{lab.title}</h2>
                <p className="mt-1.5 text-xs text-slate-400">{lab.subtitle}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {lab.tags.map((tag) => (
                    <span key={tag} className="rounded-md border border-slate-700 bg-slate-950 px-2 py-0.5 text-[11px] text-slate-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-4 text-xs font-semibold text-cyan-300">Click to Open Gmail OTP Sign-In →</div>
            </button>
          ))}
        </div>
      )}

      {/* Mode 2: 150+ Paid Calculators */}
      {mode === 'calculators' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {DOMAINS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelectedDomain(d)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    selectedDomain === d
                      ? 'bg-cyan-600 text-white'
                      : 'border border-slate-800 bg-slate-900 text-slate-300'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search 162+ paid calculators..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-xs text-white sm:w-64"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCalculators.slice(0, 60).map((calc) => (
              <button
                key={calc.id}
                type="button"
                onClick={() => openGateForTool(`${calc.code} · ${calc.title}`)}
                className="rounded-xl border border-slate-800 bg-slate-900/75 p-4 text-left transition hover:border-cyan-400"
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-mono text-cyan-300">{calc.code}</span>
                  <span className="text-slate-400">{calc.domain}</span>
                </div>
                <div className="mt-1.5 text-sm font-semibold text-white">{calc.title}</div>
                <div className="mt-2 text-[11px] text-amber-300">1st trial free · Gmail OTP</div>
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-400">
            Showing {Math.min(filteredCalculators.length, 60)} of {filteredCalculators.length} filtered paid calculators (Total catalog: {PAID_CALCULATORS.length}+).
          </p>
        </div>
      )}

      {/* Auto-Opened Gmail OTP Modal / Sign-In Section */}
      {otpModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-md space-y-4 rounded-2xl border border-cyan-500/40 bg-slate-950 p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-300">Gmail OTP Verification</p>
                <h3 className="mt-0.5 text-lg font-bold text-white">{selectedTool}</h3>
                <p className="text-xs text-slate-400">Trials Left: {trialsLeft}/1 · Sirf @gmail.com</p>
              </div>
              <button
                type="button"
                onClick={() => setOtpModalOpen(false)}
                className="rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-800"
              >
                Close
              </button>
            </div>

            <form onSubmit={(e) => void handleSendOtp(e)} className="space-y-2.5">
              <input
                ref={emailInputRef}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="yourname@gmail.com"
                required
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white"
              />
              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-xl bg-cyan-600 py-2.5 text-xs font-semibold text-white hover:bg-cyan-500 disabled:opacity-50"
              >
                {busy ? 'Sending...' : 'Send 6-Digit Code to Gmail'}
              </button>
            </form>

            {otpSent && (
              <form onSubmit={(e) => void handleVerifyOtp(e)} className="space-y-2.5 border-t border-slate-800 pt-3">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter 6-digit code"
                  required
                  className="w-full rounded-xl border border-emerald-500/40 bg-slate-900 px-3.5 py-2.5 text-center font-mono text-base tracking-widest text-white"
                />
                <button
                  type="submit"
                  disabled={busy}
                  className="w-full rounded-xl bg-emerald-600 py-2.5 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-50"
                >
                  Verify Code &amp; Login
                </button>
              </form>
            )}

            {verifiedEmail && (
              <div className="space-y-2 rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-3 text-xs text-emerald-200">
                <div>Logged in as <strong>{verifiedEmail}</strong></div>
                <button
                  type="button"
                  onClick={handleStartTrial}
                  className="w-full rounded-lg bg-emerald-500 py-2 font-semibold text-slate-950 hover:bg-emerald-400"
                >
                  Start 1st Free Trial
                </button>
              </div>
            )}

            {statusMsg && <div className="text-xs text-cyan-200">{statusMsg}</div>}
            {errorMsg && <div className="text-xs text-rose-300">{errorMsg}</div>}

            <div className="flex items-center justify-between border-t border-slate-800 pt-3 text-xs">
              <span className="text-slate-400">JazzCash: 03018017905 · Easypaisa: 03151666112</span>
              <Link href="/checkout/pk" className="font-semibold text-cyan-300 hover:underline">
                Pay Now →
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

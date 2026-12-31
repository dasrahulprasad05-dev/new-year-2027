import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, ShieldCheck, Copy, Check, Eye, Sparkles, Clock } from 'lucide-react';
import { createCapsule, unlockCapsule } from '../services/api';
import { getCountdownToDate } from '../utils/time';
import { cosmicAudio } from '../utils/audio';

const MOODS = [
  { id: 'hopeful', label: 'Hopeful', color: '#22D3EE' },
  { id: 'ambitious', label: 'Ambitious', color: '#F5C76B' },
  { id: 'grateful', label: 'Grateful', color: '#10B981' },
  { id: 'peaceful', label: 'Peaceful', color: '#818CF8' },
  { id: 'fearless', label: 'Fearless', color: '#FB923C' },
  { id: 'reflective', label: 'Reflective', color: '#F472B6' },
];

export default function TimeCapsule() {
  const [tab, setTab] = useState('seal'); // 'seal' | 'unlock'
  const [title, setTitle] = useState('');
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const [mood, setMood] = useState('hopeful');
  const [unlockDate, setUnlockDate] = useState('2027-12-31');
  const [hint, setHint] = useState('');
  const [saving, setSaving] = useState(false);
  const [sealError, setSealError] = useState('');
  const [sealedResult, setSealedResult] = useState(null);
  const [copied, setCopied] = useState(false);

  // Unlock chamber state
  const [accessKeyInput, setAccessKeyInput] = useState('');
  const [unlockLoading, setUnlockLoading] = useState(false);
  const [unlockError, setUnlockError] = useState('');
  const [unlockState, setUnlockState] = useState(null);

  const handleSeal = async (e) => {
    e.preventDefault();
    setSealError('');
    if (title.trim().length < 2 || senderName.trim().length < 1 || message.trim().length < 10) {
      setSealError('Please fill in a title, your name, and at least 10 characters for your future self.');
      return;
    }
    setSaving(true);
    try {
      const res = await createCapsule({
        title: title.trim(),
        senderName: senderName.trim(),
        message: message.trim(),
        mood,
        unlockDate,
        hint: hint.trim(),
      });
      setSealedResult(res);
      setAccessKeyInput(res.accessKey);
      cosmicAudio.playWishChime();
      setTitle('');
      setMessage('');
      setHint('');
    } catch (err) {
      setSealError(err.message || 'Could not seal time capsule.');
    } finally {
      setSaving(false);
    }
  };

  const handleCopyKey = async () => {
    if (!sealedResult?.accessKey) return;
    await navigator.clipboard.writeText(sealedResult.accessKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleUnlock = async (preview = false) => {
    setUnlockError('');
    if (!accessKeyInput.trim()) {
      setUnlockError('Enter your Capsule Access Key (e.g. G27-XXXX-XXXX-XXXX).');
      return;
    }
    setUnlockLoading(true);
    try {
      const res = await unlockCapsule({ accessKey: accessKeyInput.trim(), preview });
      setUnlockState(res);
      cosmicAudio.playPlanetTone(res.locked ? 220 : 523.25);
    } catch (err) {
      setUnlockError(err.message || 'Capsule not found.');
      setUnlockState(null);
    } finally {
      setUnlockLoading(false);
    }
  };

  const activeMood = MOODS.find((m) => m.id === mood) || MOODS[0];

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#03030A] pb-24 pt-28">
      {/* Ambient nebula radial backdrops */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 20% 25%, rgba(139,92,246,0.22) 0%, transparent 48%), radial-gradient(circle at 80% 75%, rgba(34,211,238,0.16) 0%, transparent 48%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="font-hud text-[10px] tracking-[0.32em] text-[#A78BFA]">
              SECTOR 05 · TEMPORAL VAULT · AES-256 ENCRYPTED
            </span>
            <h1 className="mt-2 font-display text-5xl font-bold tracking-tight text-white">
              Time <span className="text-gradient-aurora">Capsule</span>
            </h1>
            <p className="mt-2 max-w-xl text-sm text-[#94A3B8]">
              Write a private letter to the person you will become on 31 December 2027. Sealed with military-grade AES-256 encryption and accessible only with your private key.
            </p>
          </div>

          <div className="glass-pill flex rounded-full p-1.5">
            <button
              type="button"
              onClick={() => setTab('seal')}
              className={`flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-xs font-medium transition ${
                tab === 'seal'
                  ? 'bg-gradient-to-r from-[#8B5CF6]/55 to-[#22D3EE]/35 text-white shadow-[0_0_20px_rgba(139,92,246,0.3)]'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              <Lock className="h-3.5 w-3.5" />
              <span>Seal Capsule</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('unlock')}
              className={`flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-xs font-medium transition ${
                tab === 'unlock'
                  ? 'bg-gradient-to-r from-[#F5C76B]/45 to-[#8B5CF6]/40 text-white shadow-[0_0_20px_rgba(245,199,107,0.28)]'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              <Unlock className="h-3.5 w-3.5" />
              <span>Open Vault</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {tab === 'seal' ? (
            <motion.div
              key="seal"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12"
            >
              {/* Vault Visual Emblem */}
              <div className="flex flex-col items-center justify-center lg:col-span-5">
                <div className="relative flex h-[250px] w-[250px] items-center justify-center sm:h-[340px] sm:w-[340px]">
                  {/* Rotating concentric sacred rings */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 rounded-full border border-[#8B5CF6]/30"
                    style={{ boxShadow: '0 0 80px rgba(139,92,246,0.16), inset 0 0 60px rgba(34,211,238,0.08)' }}
                  >
                    <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#22D3EE] shadow-[0_0_16px_#22D3EE]" />
                  </motion.div>
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-9 rounded-full border border-dashed border-[#F5C76B]/35"
                  />
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-20 rounded-full border border-white/15"
                  />

                  <div className="glass-panel relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-full text-center">
                    <Lock className="h-9 w-9" style={{ color: activeMood.color }} />
                    <span className="mt-2 font-hud text-[9px] tracking-[0.26em] text-white/75">
                      {unlockDate}
                    </span>
                  </div>
                </div>

                {sealedResult && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass-panel mt-4 w-full rounded-3xl p-6 text-center"
                    style={{ borderColor: 'rgba(245,199,107,0.45)' }}
                  >
                    <span className="flex items-center justify-center gap-1.5 font-hud text-[10px] tracking-[0.26em] text-[#F5C76B]">
                      <ShieldCheck className="h-4 w-4" /> CAPSULE SEALED & ENCRYPTED
                    </span>
                    <p className="mt-2 text-xs text-[#94A3B8]">
                      Save this private access key to unlock your letter on{' '}
                      <span className="text-white">{sealedResult.capsule.unlockDate}</span>:
                    </p>
                    <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[#F5C76B]/35 bg-black/50 px-4 py-3">
                      <code className="font-hud text-base tracking-[0.18em] text-[#F5C76B]">
                        {sealedResult.accessKey}
                      </code>
                      <button
                        type="button"
                        onClick={handleCopyKey}
                        className="flex cursor-pointer items-center gap-1 rounded-lg bg-white/10 px-3 py-1.5 text-xs text-white transition hover:bg-white/20"
                      >
                        {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                        <span>{copied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTab('unlock')}
                      className="btn-ghost-glass mt-4 w-full cursor-pointer rounded-full py-2.5 text-xs font-medium text-[#22D3EE]"
                    >
                      Test Key in the Vault →
                    </button>
                  </motion.div>
                )}
              </div>

              {/* Editor Form */}
              <form onSubmit={handleSeal} className="glass-panel rounded-3xl p-8 lg:col-span-7">
                <h2 className="font-display text-2xl font-semibold text-white">
                  Letter to My Future Self
                </h2>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  Only encrypted ciphertext is stored. Nobody can read this without unlocking it with your key.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs text-[#CBD5E1]">Capsule Title</label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      maxLength={80}
                      placeholder="e.g., To Me on New Year's Eve 2027"
                      className="input-cosmic w-full rounded-xl px-4 py-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs text-[#CBD5E1]">Signed By</label>
                    <input
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      maxLength={40}
                      placeholder="Your name"
                      className="input-cosmic w-full rounded-xl px-4 py-3 text-sm"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="mb-1.5 block text-xs text-[#CBD5E1]">Your Private Message</label>
                  <textarea
                    rows={7}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    maxLength={2500}
                    placeholder="Dear future me, as 2026 ends, here is what I am hoping for, what I am proud of, and what I never want you to forget..."
                    className="input-cosmic w-full resize-none rounded-xl px-4 py-3.5 text-sm leading-relaxed"
                  />
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs text-[#CBD5E1]">Unlock Date</label>
                    <input
                      type="date"
                      value={unlockDate}
                      onChange={(e) => setUnlockDate(e.target.value)}
                      className="input-cosmic w-full rounded-xl px-4 py-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs text-[#CBD5E1]">Optional Memory Hint</label>
                    <input
                      type="text"
                      value={hint}
                      onChange={(e) => setHint(e.target.value)}
                      maxLength={120}
                      placeholder="A tiny clue for December 2027"
                      className="input-cosmic w-full rounded-xl px-4 py-3 text-sm"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label className="mb-2 block text-xs text-[#CBD5E1]">Emotional Signature</label>
                  <div className="flex flex-wrap gap-2">
                    {MOODS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMood(m.id)}
                        className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs transition ${
                          mood === m.id ? 'bg-white/10 text-white' : 'border-white/10 text-[#94A3B8] hover:text-white'
                        }`}
                        style={mood === m.id ? { borderColor: m.color, color: m.color } : {}}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                {sealError && <p className="mt-4 text-xs text-rose-400">{sealError}</p>}

                <button
                  type="submit"
                  disabled={saving}
                  className="btn-cosmic mt-6 flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full py-4 font-hud text-xs font-semibold tracking-[0.24em] text-white disabled:opacity-50"
                >
                  <Lock className="h-4 w-4" />
                  <span>{saving ? 'SEALING CAPSULE...' : 'SEAL TIME CAPSULE'}</span>
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="unlock"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="mx-auto mt-10 max-w-2xl"
            >
              <div className="glass-panel rounded-3xl p-8">
                <h2 className="font-display text-2xl font-semibold text-white">
                  Unlock a Time Capsule
                </h2>
                <p className="mt-1 text-sm text-[#94A3B8]">
                  Enter your unique Capsule Access Key to inspect the lock countdown or reveal a ready capsule.
                </p>

                <div className="mt-6 flex gap-3">
                  <input
                    type="text"
                    value={accessKeyInput}
                    onChange={(e) => setAccessKeyInput(e.target.value.toUpperCase())}
                    placeholder="G27-XXXX-XXXX-XXXX"
                    className="input-cosmic flex-1 rounded-xl px-4 py-3 font-hud text-sm tracking-[0.18em]"
                  />
                  <button
                    type="button"
                    disabled={unlockLoading}
                    onClick={() => handleUnlock(false)}
                    className="btn-cosmic cursor-pointer rounded-xl px-6 font-hud text-xs font-semibold tracking-[0.18em] text-white disabled:opacity-50"
                  >
                    {unlockLoading ? '...' : 'OPEN'}
                  </button>
                </div>

                {unlockError && <p className="mt-3 text-xs text-rose-400">{unlockError}</p>}

                {unlockState && unlockState.locked && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8 rounded-2xl border border-[#8B5CF6]/35 bg-[#0C0B22]/80 p-7 text-center"
                  >
                    <Clock className="mx-auto h-8 w-8 text-[#A78BFA]" />
                    <h3 className="mt-3 font-display text-xl font-semibold text-white">
                      {unlockState.capsule.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#94A3B8]">
                      Sealed by {unlockState.capsule.senderName} · Unlocks on{' '}
                      {unlockState.capsule.unlockDate}
                    </p>
                    {unlockState.capsule.hint && (
                      <p className="mt-3 font-serif-editorial text-lg italic text-[#F5C76B]">
                        Hint: “{unlockState.capsule.hint}”
                      </p>
                    )}

                    {(() => {
                      const cd = getCountdownToDate(unlockState.capsule.unlockAt);
                      return (
                        <div className="mt-5 flex justify-center gap-4 font-hud text-2xl font-bold text-white">
                          <div>
                            {cd.days}
                            <span className="block text-[9px] font-normal tracking-[0.2em] text-[#94A3B8]">
                              DAYS
                            </span>
                          </div>
                          <div>:</div>
                          <div>
                            {String(cd.hours).padStart(2, '0')}
                            <span className="block text-[9px] font-normal tracking-[0.2em] text-[#94A3B8]">
                              HRS
                            </span>
                          </div>
                          <div>:</div>
                          <div>
                            {String(cd.minutes).padStart(2, '0')}
                            <span className="block text-[9px] font-normal tracking-[0.2em] text-[#94A3B8]">
                              MIN
                            </span>
                          </div>
                        </div>
                      );
                    })()}

                    <button
                      type="button"
                      onClick={() => handleUnlock(true)}
                      className="btn-ghost-glass mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs text-[#22D3EE]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Preview Unlock Reveal Ceremony</span>
                    </button>
                  </motion.div>
                )}

                {unlockState && !unlockState.locked && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    transition={{ duration: 0.65 }}
                    className="mt-8 rounded-2xl border border-[#F5C76B]/50 bg-gradient-to-br from-[#191233] to-[#080915] p-8"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 font-hud text-[10px] tracking-[0.24em] text-[#F5C76B]">
                        <Sparkles className="h-3.5 w-3.5" />
                        {unlockState.previewMode ? 'PREVIEW REVEAL' : 'CAPSULE UNLOCKED'}
                      </span>
                      <span className="text-[11px] uppercase tracking-widest text-[#94A3B8]">
                        {unlockState.capsule.mood}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-bold text-white">
                      {unlockState.capsule.title}
                    </h3>
                    <p className="mt-5 whitespace-pre-wrap font-serif-editorial text-2xl italic leading-relaxed text-[#EEF2FF]">
                      “{unlockState.capsule.message}”
                    </p>
                    <p className="mt-6 border-t border-white/10 pt-4 text-xs text-[#94A3B8]">
                      Written by <span className="text-white">{unlockState.capsule.senderName}</span> ·
                      Sealed on{' '}
                      {new Date(unlockState.capsule.createdAt).toLocaleDateString('en-IN', {
                        dateStyle: 'medium',
                      })}
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

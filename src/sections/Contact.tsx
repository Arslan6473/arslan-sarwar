"use client";

import React, { useEffect, useRef, useState } from "react";
import grainImage from "@/assets/images/grain.jpg";
import toast, { Toaster } from "react-hot-toast";
import { FiCheck, FiCopy, FiSend } from "react-icons/fi";
import { Reveal } from "@/components/Reveal";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useI18n } from "@/components/Providers";
import { Critter, CritterMood } from "@/components/Critter";
import { Burst } from "@/components/Burst";
import { Magnetic } from "@/components/Magnetic";

const EMAIL = "Arslansarwarwebdev@gmail.com";
type Field = "name" | "email" | "message";

export const ContactSection = () => {
  const { t, locale } = useI18n();
  const reduce = useReducedMotion();
  const rtl = locale === "ur";

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [focus, setFocus] = useState<Field | null>(null);
  const [mood, setMood] = useState<CritterMood>("idle");
  const [bubble, setBubble] = useState(t.contact.bubbles.idle);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [burstKey, setBurstKey] = useState(0);
  const [planeKey, setPlaneKey] = useState(0);
  const [copied, setCopied] = useState(false);
  const [shake, setShake] = useState(0);

  const critterRef = useRef<HTMLDivElement>(null);
  const typingTimer = useRef<ReturnType<typeof setTimeout>>();
  const resetTimer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => setBubble(t.contact.bubbles.idle), [t]);
  useEffect(() => () => {
    clearTimeout(typingTimer.current);
    clearTimeout(resetTimer.current);
  }, []);

  const backToIdleLater = (ms = 2600) => {
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => {
      setMood("idle");
      setBubble(t.contact.bubbles.idle);
    }, ms);
  };

  // Eyes follow the pointer while nobody is typing.
  const onPointerMove = (e: React.PointerEvent) => {
    if (focus || !critterRef.current) return;
    const r = critterRef.current.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 3;
    setLook({ x: (e.clientX - cx) / 200, y: (e.clientY - cy) / 200 });
  };

  const onChange = (field: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [field]: value }));
    clearTimeout(resetTimer.current);
    setMood("typing");
    // "Read" along: pupils drift across as characters are typed.
    const side = rtl ? 1 : -1;
    setLook({ x: side * (1 - ((value.length % 28) / 28) * 0.9), y: field === "message" ? 0.7 : 0.3 });

    if (field === "name") setBubble(value.trim() ? t.contact.bubbles.name.replace("{name}", value.trim().split(" ")[0]) : t.contact.bubbles.idle);
    if (field === "email") setBubble(t.contact.bubbles.email);
    if (field === "message") setBubble(value.length > 120 ? t.contact.bubbles.long : t.contact.bubbles.message);

    clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => setMood("curious"), 650);
  };

  const onFocus = (field: Field) => () => {
    setFocus(field);
    setMood("curious");
    setLook({ x: rtl ? 1 : -1, y: field === "message" ? 0.7 : 0.3 });
  };
  const onBlur = () => {
    setFocus(null);
    backToIdleLater(1800);
  };

  const celebrate = (text: string) => {
    setMood("cheer");
    setBubble(text);
    setBurstKey((k) => k + 1);
    backToIdleLater();
  };

  const copyToClipboard = () => {
    navigator.clipboard
      .writeText(EMAIL)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
        celebrate(t.contact.bubbles.copied);
        toast.success(t.contact.copied, {
          style: { borderRadius: "12px", background: "rgb(var(--g800))", color: "rgb(var(--fg))" },
        });
      })
      .catch(() => toast.error(t.contact.copyFailed));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email.trim() || !form.message.trim()) {
      setMood("curious");
      setBubble(t.contact.bubbles.missing);
      setShake((s) => s + 1);
      backToIdleLater();
      return;
    }
    celebrate(t.contact.bubbles.sent);
    setPlaneKey((k) => k + 1);
    const subject = encodeURIComponent(`Portfolio inquiry${form.name ? ` from ${form.name}` : ""}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name || ""} (${form.email})`);
    setTimeout(() => {
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    }, 700);
  };

  const inputCls =
    "w-full rounded-xl bg-[#fff]/60 backdrop-blur px-4 py-3 text-ink placeholder:text-ink/50 outline-none ring-2 ring-transparent focus:ring-ink/70 focus:bg-[#fff]/85 transition";

  return (
    <div id="contact" className="py-16 pt-24 lg:py-24 lg:pt-32">
      <Toaster position="top-center" />
      <div className="container">
        <Reveal>
          <div
            onPointerMove={onPointerMove}
            className="bg-gradient-to-r from-[#6ee7b7] via-[#38bdf8] to-[#6ee7b7] bg-[length:200%_100%] animate-gradient-shift rounded-3xl px-6 py-10 md:px-12 md:py-12 text-ink relative overflow-visible motion-reduce:animate-none shadow-2xl shadow-emerald-300/20"
          >
            <div
              className="absolute inset-0 opacity-5 pointer-events-none rounded-3xl"
              style={{ backgroundImage: `url(${grainImage.src})` }}
            />
            <div className="flex flex-col-reverse md:flex-row items-center gap-10 md:gap-12 relative z-10">
              <div className="flex-1 w-full">
                <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-center md:text-start">{t.contact.title}</h2>
                <p className="text-sm mt-3 md:text-base text-ink/75 max-w-md mx-auto md:mx-0 text-center md:text-start">{t.contact.subtitle}</p>

                <motion.form
                  key={shake}
                  onSubmit={onSubmit}
                  animate={shake && !reduce ? { x: [0, -10, 10, -6, 6, 0] } : undefined}
                  transition={{ duration: 0.45 }}
                  className="mt-6 grid gap-3"
                  noValidate
                >
                  <div className="grid gap-3 md:grid-cols-2">
                    <input
                      aria-label={t.contact.name}
                      placeholder={t.contact.name}
                      value={form.name}
                      onChange={onChange("name")}
                      onFocus={onFocus("name")}
                      onBlur={onBlur}
                      className={inputCls}
                      autoComplete="name"
                    />
                    <input
                      type="email"
                      aria-label={t.contact.email}
                      placeholder={t.contact.email}
                      value={form.email}
                      onChange={onChange("email")}
                      onFocus={onFocus("email")}
                      onBlur={onBlur}
                      className={inputCls}
                      autoComplete="email"
                    />
                  </div>
                  <textarea
                    aria-label={t.contact.message}
                    placeholder={t.contact.message}
                    value={form.message}
                    onChange={onChange("message")}
                    onFocus={onFocus("message")}
                    onBlur={onBlur}
                    rows={4}
                    className={`${inputCls} resize-none`}
                  />
                  <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3 mt-1">
                    <Magnetic strength={0.2}>
                      <button
                        type="submit"
                        className="relative w-full lg:w-auto inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-ink text-[#fff] font-semibold whitespace-nowrap transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 active:scale-95"
                      >
                        <FiSend className="text-lg rtl:-scale-x-100" />
                        <span>{t.contact.send}</span>
                        <AnimatePresence>
                          {planeKey > 0 && !reduce && (
                            <motion.span
                              key={planeKey}
                              className="absolute start-6 text-2xl pointer-events-none"
                              initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
                              animate={{ x: rtl ? -320 : 320, y: -220, opacity: 0, rotate: rtl ? -20 : 20 }}
                              transition={{ duration: 1.1, ease: "easeIn" }}
                            >
                              🕊️
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </button>
                    </Magnetic>
                    <button
                      type="button"
                      onClick={copyToClipboard}
                      aria-label={`Copy email address ${EMAIL}`}
                      className="group inline-flex items-center justify-center gap-3 h-12 px-4 rounded-xl bg-[#fff]/50 backdrop-blur min-w-0 transition-all duration-300 hover:bg-[#fff]/75 hover:shadow-md active:scale-95"
                    >
                      <span dir="ltr" className="font-medium text-ink text-sm md:text-base truncate">{EMAIL}</span>
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={copied ? "ok" : "copy"}
                          initial={{ scale: 0, rotate: -90 }}
                          animate={{ scale: 1, rotate: 0 }}
                          exit={{ scale: 0, rotate: 90 }}
                          className="flex-shrink-0"
                        >
                          {copied ? <FiCheck className="text-lg text-emerald-700" /> : <FiCopy className="text-lg text-ink/70 group-hover:text-ink" />}
                        </motion.span>
                      </AnimatePresence>
                    </button>
                  </div>
                </motion.form>
              </div>

              {/* the little buddy */}
              <div className="relative flex-shrink-0 flex flex-col items-center md:w-56">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={bubble}
                    initial={{ opacity: 0, y: 8, scale: 0.85 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 400, damping: 24 }}
                    className="relative mb-3 max-w-[220px] rounded-2xl bg-[#fff] px-4 py-2 text-sm font-semibold text-ink shadow-lg text-center"
                    aria-live="polite"
                  >
                    {bubble}
                    <span className="absolute left-1/2 -bottom-1.5 size-3 -translate-x-1/2 rotate-45 bg-[#fff]" />
                  </motion.div>
                </AnimatePresence>
                <div ref={critterRef} className="relative" onClick={() => celebrate("🎉")} data-cursor="Boop">
                  {burstKey > 0 && !reduce && <Burst key={burstKey} />}
                  <Critter variant={0} size={reduce ? 110 : 120} mood={mood} look={look} active={false} />
                </div>
                {/* the ledge it sits on */}
                <div className="-mt-3 h-3 w-36 rounded-full bg-ink/20 blur-[2px]" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
};

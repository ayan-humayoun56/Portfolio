'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Check, AlertCircle } from 'lucide-react';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: 'text' | 'email' | 'textarea';
  delay: number;
}

const fieldVariants = {
  hidden: { opacity: 0, x: -16, filter: 'blur(4px)' },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.19, 1, 0.22, 1] as const },
  }),
};

function FormField({ label, value, onChange, type = 'text', delay }: FieldProps) {
  const [focused, setFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const active = focused || value.length > 0;

  const handleContainerClick = () => {
    const el = containerRef.current?.querySelector('input, textarea');
    if (el instanceof HTMLElement) el.focus();
  };

  return (
    <motion.div
      custom={delay}
      variants={fieldVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="group relative"
    >
      <div
        ref={containerRef}
        className={`
          relative rounded-[var(--radius-md)] border transition-all duration-300 cursor-text
          ${active
            ? 'border-accent/50 bg-surface shadow-[0_0_0_1px_var(--color-accent)]'
            : 'border-border bg-bg hover:border-border-hover'
          }
        `}
        onClick={handleContainerClick}
      >
        <div className="relative px-4 pt-5 pb-2">
          <motion.label
            className={`
              pointer-events-none absolute left-4 transition-all duration-300
              ${active
                ? '-top-2.5 text-[10px] text-accent'
                : 'top-3.5 text-xs text-text-tertiary'
              }
            `}
            style={{
              background: active
                ? 'linear-gradient(to bottom, transparent 45%, var(--color-surface) 45%)'
                : 'linear-gradient(to bottom, transparent 45%, var(--color-bg) 45%)',
              padding: '0 4px',
            }}
            animate={{
              y: active ? 0 : 0,
              scale: active ? 1 : 1,
            }}
          >
            <span className="font-mono tracking-wider">{label}</span>
          </motion.label>

          {type === 'textarea' ? (
            <textarea
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              rows={4}
              className="w-full resize-none bg-transparent font-sans text-sm text-text-primary outline-none placeholder:text-text-tertiary/50 scrollbar-thin scrollbar-thumb-border"
              spellCheck={false}
            />
          ) : (
            <input
              type={type}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              className="w-full bg-transparent font-sans text-sm text-text-primary outline-none placeholder:text-text-tertiary/50"
              autoComplete="off"
              spellCheck={false}
            />
          )}
        </div>

        <div
          className={`
            mx-4 h-px transition-all duration-300
            ${active ? 'bg-accent/30' : 'bg-border'}
          `}
        />

        {active && (
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            className="mx-4 h-px bg-accent origin-left"
          />
        )}

        {type === 'textarea' && (
          <div className="flex justify-end px-4 pb-2">
            <motion.span
              className={`font-mono text-[10px] tracking-wider ${
                value.length > 500 ? 'text-red-400' : 'text-text-tertiary'
              }`}
              animate={{ opacity: focused ? 1 : 0.4 }}
            >
              {value.length}/1000
            </motion.span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const updateField = (field: keyof FormState) => (value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const isValid =
    form.name.trim().length > 0 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) &&
    form.message.trim().length > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid || status === 'loading') return;

    setStatus('loading');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error('Failed');

      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="space-y-5"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
    >
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
        className="mb-2"
      >
        <h2 className="heading-display text-2xl font-semibold tracking-tight text-text-primary md:text-3xl">
          Let&apos;s Talk
        </h2>
      </motion.div>

      <FormField
        label="NAME"
        value={form.name}
        onChange={updateField('name')}
        delay={0}
      />
      <FormField
        label="EMAIL"
        value={form.email}
        onChange={updateField('email')}
        type="email"
        delay={1}
      />
      <FormField
        label="SUBJECT"
        value={form.subject}
        onChange={updateField('subject')}
        delay={2}
      />
      <FormField
        label="MESSAGE"
        value={form.message}
        onChange={updateField('message')}
        type="textarea"
        delay={3}
      />

      <motion.div
        custom={4}
        variants={fieldVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.button
          type="submit"
          disabled={!isValid || status === 'loading'}
          className="
            group relative w-full overflow-hidden rounded-full
            border border-accent/40 bg-accent/[0.04] px-8 py-4
            heading-display text-sm font-semibold tracking-wide text-accent
            transition-all duration-300
            hover:bg-accent/[0.08] hover:shadow-[0_0_40px_var(--color-accent-glow)]
            disabled:cursor-not-allowed disabled:opacity-30
            disabled:hover:shadow-none disabled:hover:scale-100
          "
          whileHover={isValid && status !== 'loading' ? { scale: 1.02, y: -1 } : {}}
          whileTap={isValid && status !== 'loading' ? { scale: 0.97 } : {}}
        >
          <motion.div
            className="absolute inset-0 -translate-x-full rounded-full bg-gradient-to-r from-transparent via-accent/15 to-transparent skew-x-[-20deg]"
            animate={
              status === 'idle' && isValid
                ? { x: ['100%', '-100%'] }
                : status === 'loading'
                  ? { x: ['100%', '-100%'] }
                  : {}
            }
            transition={
              status === 'loading' || (status === 'idle' && isValid)
                ? { duration: 2, repeat: Infinity, ease: 'linear' }
                : {}
            }
          />

          <motion.div
            className="absolute inset-0 rounded-full opacity-0"
            animate={
              status === 'idle' && isValid
                ? { opacity: [0, 0.5, 0] }
                : {}
            }
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            style={{ boxShadow: 'inset 0 0 30px var(--color-accent-glow)' }}
          />

          <AnimatePresence mode="wait">
            {status === 'loading' ? (
              <motion.span
                key="loading"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="relative flex items-center justify-center gap-3"
              >
                <motion.span
                  className="inline-block h-4 w-4 rounded-full border-2 border-accent/30 border-t-accent"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.6, repeat: Infinity, ease: 'linear' }}
                />
                <span>SENDING</span>
              </motion.span>
            ) : status === 'success' ? (
              <motion.span
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative flex items-center justify-center gap-3"
              >
                <Check className="h-4 w-4" />
                <span>SENT</span>
              </motion.span>
            ) : status === 'error' ? (
              <motion.span
                key="error"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative flex items-center justify-center gap-3"
              >
                <AlertCircle className="h-4 w-4" />
                <span>FAILED</span>
              </motion.span>
            ) : (
              <motion.span
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative flex items-center justify-center gap-3"
              >
                <span>SEND MESSAGE</span>
                <motion.span
                  animate={{ x: [0, 5, 0], y: [0, -2, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Send className="h-4 w-4" />
                </motion.span>
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </motion.div>
    </motion.form>
  );
}

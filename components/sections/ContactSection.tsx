'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence, useAnimation } from 'motion/react';
import { Github, Linkedin, Twitter, Instagram, Send } from 'lucide-react';
import { useUI } from '@/lib/contexts/UIContext';
import { useIsMobile } from '@/hooks/use-mobile';
import { LiquidGlassLogo } from '@/components/ui/liquid-glass-logo';
import { ShaderLogo } from '@/components/ShaderText';
import { ShaderLogoGlow } from '@/components/ShaderLogoGlow';
import { SectionHeader } from '@/components/SectionHeader';
import { GlassButton } from '@/components/ui/apple-tahoe-liquid-glass-button';
import { trackEvent } from '@/lib/analytics';

function SocialIcon({ icon, label, href, highlight }: { icon: React.ReactNode; label: string; href: string; highlight?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      draggable={false}
      onDragStart={(e) => e.preventDefault()}
      aria-label={label}
      className={`group relative flex items-center justify-center w-11 h-11 md:w-12 md:h-12 bg-panel rounded-lg text-text-muted hover:text-white transition-all duration-300 hover:-translate-y-1
        ${highlight 
          ? 'border border-cyan/50 shadow-[0_0_15px_rgba(0,240,255,0.15)] hover:border-cyan hover:shadow-[0_0_20px_rgba(0,240,255,0.4)]' 
          : 'border border-cyan/20 hover:border-white/50 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)]'}`}
    >
      {icon}
      <span className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-panel border border-cyan/30 text-cyan text-xs font-mono px-3 py-1 rounded pointer-events-none whitespace-nowrap shadow-[0_0_10px_rgba(0,240,255,0.2)] flex flex-col items-center">
        {label}
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 border-[4px] border-transparent border-t-cyan/30" />
      </span>
    </a>
  );
}

function GravityLever({
  pulled,
  onToggle,
}: {
  pulled: boolean;
  onToggle: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={pulled}
      aria-label={pulled ? 'Pull lever back up to restore section' : 'Do not touch the lever'}
      onClick={onToggle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative inline-flex items-center gap-3.5 sm:gap-4 pl-3 pr-4 sm:pl-3.5 sm:pr-5 py-2.5 rounded-xl border bg-[#0d111a]/90 backdrop-blur-md cursor-pointer select-none overflow-hidden transition-[border-color,box-shadow,background-color] duration-300 focus-visible:outline-2 focus-visible:outline-cyan focus-visible:outline-offset-4 ${
        pulled
          ? 'border-cyan/45 hover:border-cyan/80 shadow-[0_10px_30px_rgba(0,240,255,0.14),inset_0_1px_0_rgba(255,255,255,0.08)]'
          : 'border-amber/35 hover:border-amber/70 shadow-[0_10px_30px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.06)] hover:shadow-[0_10px_34px_rgba(245,166,35,0.18),inset_0_1px_0_rgba(255,255,255,0.09)]'
      }`}
    >
      {/* Top caution hazard stripe */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[3px] opacity-85 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          backgroundImage: pulled
            ? 'repeating-linear-gradient(-45deg, #00f0ff 0px, #00f0ff 6px, #0a0a0f 6px, #0a0a0f 12px)'
            : 'repeating-linear-gradient(-45deg, #f5a623 0px, #f5a623 6px, #0a0a0f 6px, #0a0a0f 12px)',
        }}
      />

      {/* Corner housing rivets */}
      <span aria-hidden="true" className="pointer-events-none absolute top-2 left-2 w-1 h-1 rounded-full bg-white/15" />
      <span aria-hidden="true" className="pointer-events-none absolute top-2 right-2 w-1 h-1 rounded-full bg-white/15" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-1.5 left-2 w-1 h-1 rounded-full bg-white/15" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-1.5 right-2 w-1 h-1 rounded-full bg-white/15" />

      {/* Recessed mechanical lever bay */}
      <div
        aria-hidden="true"
        className="relative w-11 h-14 rounded-lg bg-[#05070c] border border-white/10 shadow-[inset_0_3px_10px_rgba(0,0,0,0.95)] flex items-center justify-center shrink-0"
      >
        {/* Subtle top/bottom position ticks */}
        <span className={`absolute top-1.5 w-3 h-[1.5px] rounded-full transition-colors duration-300 ${!pulled ? 'bg-red-500/70' : 'bg-white/10'}`} />
        <span className={`absolute bottom-1.5 w-3 h-[1.5px] rounded-full transition-colors duration-300 ${pulled ? 'bg-cyan/80' : 'bg-white/10'}`} />

        {/* Vertical track slot */}
        <div className="w-2.5 h-9 rounded-full bg-black border border-white/[0.07] shadow-[inset_0_2px_6px_rgba(0,0,0,1)]" />

        {/* Center brushed-steel pivot collar */}
        <div className="absolute w-4 h-2.5 rounded-[3px] bg-gradient-to-b from-zinc-500 via-zinc-700 to-zinc-900 border border-white/15 shadow-[0_1px_3px_rgba(0,0,0,0.85)]" />

        {/* Animated metallic lever shaft */}
        <motion.div
          animate={{
            y: pulled ? 7 : hovered ? -6 : -7,
            scaleY: pulled ? 1 : hovered ? 0.92 : 1,
          }}
          transition={{ type: 'spring', stiffness: 460, damping: 24, mass: 0.85 }}
          className="absolute w-1.5 h-4 rounded-full bg-gradient-to-r from-zinc-400 via-zinc-100 to-zinc-500 shadow-[0_0_6px_rgba(0,0,0,0.9)]"
        />

        {/* Animated tactile lever knob */}
        <motion.div
          animate={{
            y: pulled ? 15 : hovered ? -12 : -15,
            scale: hovered ? 1.06 : 1,
          }}
          transition={{ type: 'spring', stiffness: 420, damping: 19, mass: 0.9 }}
          className="absolute w-[22px] h-[22px] rounded-full border border-white/25"
          style={{
            background: pulled
              ? 'radial-gradient(circle at 34% 30%, #a5f3fc 0%, #00f0ff 38%, #0284c7 82%, #082f49 100%)'
              : 'radial-gradient(circle at 34% 30%, #fca5a5 0%, #ef4444 38%, #b91c1c 82%, #450a0a 100%)',
            boxShadow: pulled
              ? '0 0 14px rgba(0, 240, 255, 0.55), 0 4px 8px rgba(0, 0, 0, 0.85)'
              : '0 0 14px rgba(239, 68, 68, 0.55), 0 4px 8px rgba(0, 0, 0, 0.85)',
          }}
        >
          {/* Specular highlight */}
          <span className="absolute top-[3px] left-[4px] w-2 h-1.5 rounded-full bg-white/60 blur-[0.5px]" />
        </motion.div>
      </div>

      {/* Warning nameplate */}
      <div className="flex flex-col items-start text-left">
        <div className="flex items-center gap-1.5 mb-0.5">
          <span
            className={`inline-block w-1.5 h-1.5 rounded-full ${
              pulled
                ? 'bg-cyan animate-pulse shadow-[0_0_8px_rgba(0,240,255,0.9)]'
                : 'bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.9)]'
            }`}
          />
          <span
            className={`font-mono text-[9px] uppercase tracking-[0.22em] transition-colors duration-300 ${
              pulled ? 'text-cyan/80' : 'text-amber/80'
            }`}
          >
            {pulled ? 'GRAVITY // OFFLINE' : 'CAUTION // LOCKED'}
          </span>
        </div>

        <span
          className={`font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] transition-colors duration-300 ${
            pulled ? 'text-cyan' : 'text-white group-hover:text-amber'
          }`}
        >
          {pulled ? 'Told You Not To' : 'Do Not Touch The Lever'}
        </span>

        <span className="font-mono text-[10px] tracking-wider text-text-muted/75 mt-0.5 transition-colors duration-300 group-hover:text-text-muted">
          {pulled ? 'pull back up to reassemble' : 'seriously, leave it alone'}
        </span>
      </div>
    </button>
  );
}

interface PieceEntry {
  el: HTMLDivElement;
  controls: ReturnType<typeof useAnimation>;
  baseDx: number;
  baseDy: number;
  pushX: number;
  pushY: number;
}

function FallingPiece({
  children,
  collapsed,
  dx, dy, rotate, delay,
  className = '',
  pieceId,
  onRegister,
  onPieceDragEnd,
  draggable: isDraggable,
}: {
  children: React.ReactNode;
  collapsed: boolean;
  dx: number; dy: number; rotate: number; delay: number;
  className?: string;
  pieceId: string;
  onRegister: (id: string, el: HTMLDivElement | null, ctrl: ReturnType<typeof useAnimation>, bx: number, by: number) => void;
  onPieceDragEnd: (id: string) => void;
  draggable: boolean;
}) {
  const controls = useAnimation();
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (elRef.current) onRegister(pieceId, elRef.current, controls, dx, dy);
    return () => onRegister(pieceId, null, controls, dx, dy);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pieceId]);

  useEffect(() => {
    if (collapsed) {
      controls.start({
        x: dx, y: dy, rotate,
        transition: { type: 'spring', stiffness: 48, damping: 8, mass: 1.5, delay },
      });
    } else {
      controls.start({
        x: 0, y: 0, rotate: 0,
        transition: { type: 'spring', stiffness: 110, damping: 18, delay: delay * 0.2 },
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collapsed, dx, dy]);

  useEffect(() => {
    onRegister(pieceId, elRef.current!, controls, dx, dy);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dx, dy]);

  const canDrag = collapsed && isDraggable;

  const dragProps = canDrag ? {
    drag: true as const,
    dragConstraints: { left: -320, right: 320, top: -220, bottom: 220 },
    dragMomentum: true,
    dragTransitionPower: 180,
    dragElastic: 0.12,
    whileDrag: { scale: 1.08, zIndex: 50, rotate: 0 },
    onDragEnd: () => onPieceDragEnd(pieceId),
  } : {};

  return (
    <motion.div
      ref={elRef}
      animate={controls}
      className={`inline-block select-none pointer-events-auto ${canDrag ? 'cursor-grab active:cursor-grabbing' : ''} ${className}`}
      style={{ touchAction: canDrag ? 'none' : 'auto' }}
      {...dragProps}
    >
      {children}
    </motion.div>
  );
}

function GravityCollapse({ onContact }: { onContact: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  // Default assembled on load: zero edge-clipping, full readability & clickability.
  // Visitors can pull the Easter egg lever to trigger the interactive physics scatter.
  const [leverPulled, setLeverPulled] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [draggable, setDraggable] = useState(false);

  const copyRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const leverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isMobile = useIsMobile();
  const registry = useRef<Map<string, PieceEntry>>(new Map());

  const handleLeverToggle = useCallback(() => {
    setLeverPulled((prev) => {
      const next = !prev;
      if (leverTimer.current) clearTimeout(leverTimer.current);
      // Let the mechanical lever finish its pull animation before gravity breaks
      leverTimer.current = setTimeout(() => {
        setCollapsed(next);
      }, next ? 150 : 90);
      return next;
    });
  }, []);

  const registerPiece = useCallback((
    id: string, el: HTMLDivElement | null,
    controls: ReturnType<typeof useAnimation>,
    bx: number, by: number
  ) => {
    if (el) {
      const existing = registry.current.get(id);
      registry.current.set(id, {
        el, controls, baseDx: bx, baseDy: by,
        pushX: existing?.pushX ?? 0,
        pushY: existing?.pushY ?? 0,
      });
    } else {
      registry.current.delete(id);
    }
  }, []);

  const handlePieceDragEnd = useCallback((draggedId: string) => {
    setTimeout(() => {
      const dragged = registry.current.get(draggedId);
      if (!dragged?.el) return;
      const dr = dragged.el.getBoundingClientRect();

      registry.current.forEach((entry, id) => {
        if (id === draggedId || !entry.el) return;
        const er = entry.el.getBoundingClientRect();

        const expandedDr = { left: dr.left - 4, right: dr.right + 4, top: dr.top - 4, bottom: dr.bottom + 4 };
        const hit =
          expandedDr.left < er.right &&
          expandedDr.right > er.left &&
          expandedDr.top < er.bottom &&
          expandedDr.bottom > er.top;

        if (!hit) return;

        const cx = (er.left + er.right) / 2 - (dr.left + dr.right) / 2;
        const cy = (er.top + er.bottom) / 2 - (dr.top + dr.bottom) / 2;
        const dist = Math.sqrt(cx * cx + cy * cy) || 1;
        const force = 100 + Math.random() * 35;
        entry.pushX += (cx / dist) * force;
        entry.pushY += (cy / dist) * force;

        entry.controls.start({
          x: entry.baseDx + entry.pushX,
          y: entry.baseDy + entry.pushY,
          transition: { type: 'spring', stiffness: 500, damping: 18, mass: 0.8 },
        });
      });
    }, 900);
  }, []);

  useEffect(() => {
    if (!collapsed) {
      setDraggable(false);
      if (dragTimer.current) clearTimeout(dragTimer.current);
      registry.current.forEach((e) => { e.pushX = 0; e.pushY = 0; });
    } else {
      if (dragTimer.current) clearTimeout(dragTimer.current);
      dragTimer.current = setTimeout(() => setDraggable(true), 1800);
    }
  }, [collapsed]);

  const copyEmail = useCallback(() => {
    navigator.clipboard.writeText('contact@primuez.in').then(() => {
      setCopied(true);
      if (copyRef.current) clearTimeout(copyRef.current);
      copyRef.current = setTimeout(() => setCopied(false), 2000);
    });
  }, []);

  useEffect(() => () => {
    if (copyRef.current) clearTimeout(copyRef.current);
    if (dragTimer.current) clearTimeout(dragTimer.current);
    if (leverTimer.current) clearTimeout(leverTimer.current);
  }, []);

  const xs = isMobile ? 0.35 : 0.75;
  const ys = isMobile ? 0.45 : 0.75;

  const PIECES = [
    { id: 'w0', dx: -90 * xs, dy: 120 * ys,  rot: -12, delay: 0.00 },
    { id: 'w1', dx:  180 * xs, dy: 90 * ys,  rot:  9,  delay: 0.05 },
    { id: 'w2', dx: -120 * xs, dy: 210 * ys, rot:  -7, delay: 0.10 },
    { id: 'w3', dx:   20 * xs, dy: 250 * ys, rot:  12, delay: 0.15 },
    { id: 'sub', dx:   0 * xs, dy: 110 * ys, rot:  -4, delay: 0.22 },
    { id: 'btn', dx:  160 * xs, dy: 100 * ys, rot: 8,  delay: 0.28 },
    { id: 'eml', dx: -130 * xs, dy: 130 * ys, rot: -7, delay: 0.34 },
    { id: 's0', dx: -120 * xs, dy: -160 * ys, rot: -18, delay: 0.40 },
    { id: 's2', dx: -90 * xs, dy:   20 * ys, rot:  -8, delay: 0.46 },
    { id: 's3', dx:   10 * xs, dy:  90 * ys, rot:  20, delay: 0.49 },
    { id: 's4', dx:  170 * xs, dy:   35 * ys, rot: -14, delay: 0.52 },
    { id: 's5', dx:  -40 * xs, dy: -90 * ys, rot:  10, delay: 0.55 },
    { id: 's6', dx:   10 * xs, dy: -120 * ys, rot: -16, delay: 0.58 },
    { id: 'c15', dx: -70 * xs, dy: -75 * ys, rot:   7, delay: 0.61 },
    { id: 'c30', dx:  140 * xs, dy: -75 * ys, rot: -10, delay: 0.64 },
  ];

  const fp = (id: string) => {
    const p = PIECES.find((x) => x.id === id)!;
    return {
      collapsed,
      dx: p.dx, dy: p.dy, rotate: p.rot, delay: p.delay,
      pieceId: id,
      onRegister: registerPiece,
      onPieceDragEnd: handlePieceDragEnd,
      draggable,
    };
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${collapsed ? 'min-h-[72vh] md:min-h-[82vh]' : ''}`}
    >
      {/* Easter egg lever */}
      <div className="flex justify-center pt-2 pb-2 px-4 relative z-[60]">
        <GravityLever pulled={leverPulled} onToggle={handleLeverToggle} />
      </div>

      {/* Content */}
      <div className="text-center pt-8">
        {/* Heading */}
        <div className="text-3xl md:text-5xl font-bold mb-6 flex flex-wrap justify-center gap-x-2.5 md:gap-x-4 gap-y-2 leading-tight text-white">
          <FallingPiece {...fp('w0')}><span>Ready</span></FallingPiece>
          <FallingPiece {...fp('w1')}><span>to ship</span></FallingPiece>
          <FallingPiece {...fp('w2')}><span>production</span></FallingPiece>
          <FallingPiece {...fp('w3')} className="text-cyan"><span>AI systems?</span></FallingPiece>
        </div>

        {/* Subtitle — matches actual 15-min and 30-min Cal.com links */}
        <FallingPiece {...fp('sub')}>
          <p className="text-text-muted max-w-2xl mx-auto px-4 bg-bg/40 backdrop-blur-sm rounded-md py-2 font-mono text-xs uppercase tracking-wider">
            Book a free 15-min quick chat or 30-min scope call. I&apos;ll map out what to build and how long it&apos;ll take.
          </p>
        </FallingPiece>

        {/* CTA buttons */}
        <div className="mt-10 flex justify-center z-20 relative">
          <FallingPiece {...fp('btn')}>
            <GlassButton 
              size="lg" 
              onClick={onContact} 
              glowColor="rgba(0, 240, 255, 0.3)" 
              className="glass-btn-glow text-cyan hover:text-white relative z-20 cursor-pointer font-bold font-mono text-xs uppercase tracking-widest"
            >
              <Send size={16} /> Let&apos;s Talk
            </GlassButton>
          </FallingPiece>
        </div>

        {/* Email */}
        <div className="mt-8 flex justify-center px-4">
          <FallingPiece {...fp('eml')}>
            <div className="font-mono text-sm bg-panel/80 border border-white/[0.08] rounded-xl px-4 py-2.5 flex items-center justify-center gap-3 flex-wrap pointer-events-auto shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
              <span className="text-zinc-400 text-xs hidden xs:inline">Direct comm-link:</span>
              <a href="mailto:contact@primuez.in" draggable={false} onDragStart={(e) => e.preventDefault()} className="text-amber hover:text-white transition-colors font-semibold">
                contact@primuez.in
              </a>
              <button
                onClick={copyEmail}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-[11px] font-mono uppercase tracking-wider transition-all duration-200 active:scale-95 ${copied ? 'border-cyan text-cyan bg-cyan/20' : 'border-cyan/40 text-cyan bg-cyan/5 hover:bg-cyan/15 hover:border-cyan'}`}
                aria-label="Copy email"
              >
                {copied ? '✓ copied' : 'copy'}
              </button>
            </div>
          </FallingPiece>
        </div>

        {/* Socials — all 8 icons sit cleanly on 1 desktop row */}
        <div className="mt-8 pb-20 md:pb-16 flex flex-wrap justify-center gap-2.5 sm:gap-3 md:gap-4 max-w-xs sm:max-w-lg md:max-w-3xl mx-auto px-4">
          {[
            { id: 'c15', icon: <span className="font-mono font-bold text-base leading-none text-cyan">15</span>, label: '15-Min Quick Chat', href: 'https://cal.com/prime-s/15min', highlight: true },
            { id: 'c30', icon: <span className="font-mono font-bold text-base leading-none text-amber">30</span>, label: '30-Min Scope Call', href: 'https://cal.com/prime-s/30min', highlight: true },
            { id: 's0', icon: <Github size={18} />,    label: 'GitHub',            href: 'https://github.com/primuez' },
            { id: 's2', icon: <Linkedin size={18} />,  label: 'LinkedIn',          href: 'https://www.linkedin.com/in/rahul-kasturiya-796910363' },
            { id: 's3', icon: <Twitter size={18} />,   label: 'X / Twitter',       href: 'https://x.com/Primuez' },
            { id: 's4', icon: <Instagram size={18} />, label: 'Instagram',         href: 'https://www.instagram.com/primuez5' },
            { id: 's5', icon: <span className="font-bold text-base leading-none">k</span>,  label: 'Ko-fi',  href: 'https://ko-fi.com/primuez' },
            { id: 's6', icon: <span className="font-mono font-bold text-xs uppercase tracking-wider text-emerald-400">UW</span>, label: 'Upwork', href: 'https://www.upwork.com/freelancers/~012ee7737a8d40746f' },
          ].map((s) => (
            <FallingPiece key={s.id} {...fp(s.id)}>
              <SocialIcon icon={s.icon} label={s.label} href={s.href} highlight={s.highlight} />
            </FallingPiece>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer aria-label="Site footer" className="border-t border-white/[0.06] bg-bg relative z-10 opacity-100 pointer-events-auto">
        <div className="w-full px-4 sm:px-6 md:px-12 py-12 md:py-16">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-col items-center md:items-start gap-2">
              <span className="font-mono text-cyan text-lg tracking-widest font-bold">
                <ShaderLogoGlow>
                  <LiquidGlassLogo>
                    <ShaderLogo>PRIMUEZ</ShaderLogo>
                  </LiquidGlassLogo>
                </ShaderLogoGlow>
              </span>
              <span className="font-mono text-xs text-text-muted">Forward Deployed AI &amp; Full-Stack Systems</span>
              <a href="mailto:contact@primuez.in" className="font-mono text-xs text-cyan hover:underline mt-1">contact@primuez.in</a>
            </div>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 md:gap-6 font-mono text-xs text-text-muted">
              <a href="/use-cases" className="text-cyan hover:underline transition-colors duration-200">Use Cases</a>
              <a href="/map" className="hover:text-white hover:text-glow-cyan transition-colors duration-200">Node Map</a>
              <a href="https://github.com/primuez" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:text-glow-cyan transition-colors duration-200">GitHub</a>
              <a href="https://youtube.com/@Primuez" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:text-glow-cyan transition-colors duration-200">YouTube</a>
              <a href="https://www.linkedin.com/in/rahul-kasturiya-796910363" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:text-glow-cyan transition-colors duration-200">LinkedIn</a>
            </div>
            <div className="font-mono text-xs text-text-muted/60">
              &copy; 2026 Primuez &middot; Built with intent.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function ContactSection() {
  const { setModalType } = useUI();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="pt-16 md:pt-32 text-center pb-0"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true, amount: 0.05 }}
        style={{ willChange: 'transform, opacity' }}
      >
        <SectionHeader number="12" command="> ./contact --init" title="Connect" center />
        <h2 id="contact-heading" className="sr-only">
          How can you get in touch with Primuez to start an AI systems or full-stack project?
        </h2>

        <GravityCollapse onContact={() => { trackEvent('click_contact_form'); setModalType('form'); }} />
      </motion.div>
    </section>
  );
}

'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useSpring, useTransform, useInView } from 'motion/react';
import { useScrollTarget } from '@/hooks/use-scroll-target';
import { Activity, Layers } from 'lucide-react';
import { SectionHeader } from '@/components/SectionHeader';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { WorkflowCard } from '@/components/projects/WorkflowCard';
import { useIsMobile } from '@/hooks/use-mobile';

import { LiquidGlassTitle } from '@/components/ui/liquid-glass-logo';
import { LiquidGlassParallaxSection } from '@/components/ui/liquid-glass-container';
import { GlassButton } from '@/components/ui/apple-tahoe-liquid-glass-button';
import { useUI } from '@/lib/contexts/UIContext';
import { trackEvent } from '@/lib/analytics';

interface Project {
  name: string;
  url?: string;
  status: string;
  desc: string;
  techDetails: string;
  tags: string[];
  logoUrl?: string;
  bannerUrl?: string;
  colSpan?: string;
  hasCustomBtn?: boolean;
  hasClusterBtn?: boolean;
}

interface ProjectCategory {
  title: string;
  tagline: string;
  projects: Project[];
}

const PROJECT_CATEGORIES: ProjectCategory[] = [
  {
    title: "Full-Stack Products & AI SaaS",
    tagline: "Live, production applications engineered solo: Google OAuth, databases, payment rails & AI engines.",
    projects: [
      {
        name: "PrimuezSure Advisor",
        url: "https://primuezsure.primuez.in",
        status: "Live",
        desc: "Autonomous full-stack insurance intelligence & policy auditing platform with real-time credit balance metering.",
        techDetails: "Engineered solo: Complete user authentication via Google OAuth, PostgreSQL/Supabase database for real-time balance & credit ledger management, automated payment gateway integration, and PDF RAG policy analysis.",
        tags: ["Full-Stack Product", "Google OAuth", "Supabase DB", "Payment Rails", "Vercel", "Solo Built"],
        logoUrl: "/logo-primuezsure.webp"
      },
      {
        name: "InkTwin",
        url: "https://ink-twin.primuez.in",
        status: "Live",
        desc: "Full-stack AI document generation & handwriting canvas engine. Converts arbitrary text and documents into realistic custom handwriting with zero manual effort.",
        techDetails: "Engineered solo: Client-side SVG vectorizer, custom glyph font synthesis engine, PDF generation pipelines, and Gemini multimodal layout services. Deployed globally with sub-second latency.",
        tags: ["Full-Stack AI", "Gemini Multimodal", "Client Vectorizer", "Font Builder", "TypeScript"],
        logoUrl: "/logo-inktwin.png"
      },
      {
        name: "GhostRank SEO Engine",
        url: "https://github.com/Primuez/primuez-seo-vault",
        status: "Built",
        desc: "A self-sustaining headless growth engine running on a Linux VPS. It autonomously polls keywords, invokes LLMs with fallbacks, and deploys pages to a GitHub CDN.",
        techDetails: "Utilizes crontab jobs to trigger keyword research scripts. Orchestrates API fallback logic between Gemini and DeepSeek models, generates markup pages, commits to git, and pushes updates to a CDN.",
        tags: ["Node.js / Bash", "Gemini & DeepSeek", "Git Automation", "Programmatic SEO"]
      }
    ]
  },
  {
    title: "Autonomous AI Agents",
    tagline: "Intelligent cognitive layers that query compliance/legal frameworks and execute stack workflows.",
    projects: [
      {
        name: "Autonomous ITC Guard & Vendor Recovery Suite",
        status: "Production Built",
        desc: "Autonomous tax audit and working capital preservation agent. Reconciles purchase ledgers against GSTR-2B to enforce Section 16(2)(aa) compliance, halts payment to defaulting suppliers, and drafts itemized legal recovery notices.",
        techDetails: "Built in n8n with Gemini 3.8 Flash, fuzzy invoice reconciliation, and penny-rounding tolerance. Queries live vendor GSTIN filings via self-hosted SearXNG, generating CFO audit briefings, withholding schedules, and automated WhatsApp/Email chase notices.",
        tags: ["n8n", "Gemini 3.8 Flash", "GST Section 16(2)(aa)", "SearXNG", "WhatsApp API", "Autonomous Agent"],
        logoUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=200&h=200&q=80"
      },
      {
        name: "Pre-Liquidity Wealth & M&A Advisory Engine",
        status: "Production Built",
        desc: "Autonomous M&A advisory engine for business owners ($2M–$100M ARR) and RIAs. Ingests financial statements to synthesize institutional valuation spreads, comps, and pre-exit estate tax shelters (QSBS, SLAT, GRAT) in 60 seconds.",
        techDetails: "Routes balance sheets and cap tables through Mistral OCR. Couples LangChain deterministic calculators (Rule of 40, concentration risk) with Gemini Pro synthesis. Benchmarks live sector ARR/EBITDA multiples via Composio MCP and SearXNG.",
        tags: ["n8n", "Mistral OCR", "Composio MCP", "LangChain", "M&A Valuation", "SearXNG"],
        logoUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=200&h=200&q=80"
      },
      {
        name: "Autonomous Real Estate Due Diligence & Underwriting Agent",
        status: "Production Built",
        desc: "24/7 autonomous underwriting analyst and speed-to-lead conversion engine for brokerages. Ingests property listings to execute institutional underwriting (NOI, Cap Rate, DSCR, cash flow) and cross-monetizes internal inventory within seconds.",
        techDetails: "Evaluates listing URLs (Zillow/Redfin) via n8n Assistant and self-hosted SearXNG. Runs leveraged debt-service calculations, identifies negative leverage risks, and executes automatic buyer intent scoring (Hot/Warm/Cold) with CRM ingestion.",
        tags: ["n8n", "SearXNG", "Real Estate AI", "Institutional Underwriting", "Speed-to-Lead", "Autonomous Agent"],
        logoUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=200&h=200&q=80"
      },
      {
        name: "Voice AI Agent",
        status: "Production Built",
        desc: "A voice-first agent that listens, reasons, and autonomously executes multi-step tasks across your stack while you keep your hands free.",
        techDetails: "Ties real-time audio WebSockets to TTS and STT engines. Processes incoming commands through n8n tool-calling agents to execute operations across business apps.",
        tags: ["Voice AI", "LLM", "n8n", "Real-Time"],
        logoUrl: "/voice-ai-agent.webp"
      },
      {
        name: "Autonomous Mesh & 24/7 Agent Cluster",
        status: "Production Built — 24/7 Active Mesh",
        desc: "Distributed multi-agent pipeline execution mesh running on Linux VPS with real-time telemetry, auto-recovering webhooks, and sub-second Gemini reasoning nodes.",
        techDetails: "Continuous state vector monitoring, Docker container supervision, and live event queue processing. Tracks live invoice OCR, ERP syncs, and legal routing cycles with 99.9% uptime.",
        tags: ["Multi-Agent Mesh", "Gemini 3.8 Flash", "Docker / VPS", "Real-Time Telemetry", "Autonomous Operations"],
        bannerUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&h=400&q=80",
        colSpan: "md:col-span-2 lg:col-span-3",
        hasClusterBtn: true
      }
    ]
  },
  {
    title: "Custom Automations & Enterprise Systems",
    tagline: "Bespoke integrations connecting ERP platforms, lead pipelines, and physical checkpoints.",
    projects: [
      {
        name: "Invoice Generator",
        status: "Built",
        desc: "Automated system that compiles data and builds professional PDF invoices.",
        techDetails: "Pulls order/delivery data from ERP webhooks, formats it according to GST template specifications, compiles the PDF via dynamic HTML-to-PDF APIs, and routes it to WhatsApp/email.",
        tags: ["n8n", "Node.js", "PDF generation"]
      },
      {
        name: "Odoo Eye Attendance",
        status: "Built",
        desc: "AI-powered camera attendance system that logs check-ins directly into Odoo ERP.",
        techDetails: "Captures face signatures locally on edge cameras, evaluates them using OpenCV, and calls Odoo JSON-RPC API via n8n to log employee attendance in real-time.",
        tags: ["Odoo ERP", "Computer Vision", "n8n", "Python"]
      },
      {
        name: "The Autonomous Enterprise Blueprint",
        status: "Architecture Blueprint — Available to Build",
        desc: "End-to-end automation architecture designed for manufacturing businesses: IndiaMART lead capture → email verification → Odoo CRM → WhatsApp follow-up → order creation → GST reconciliation.",
        techDetails: "Integrates IndiaMART webhook API, Kickbox email validation, Odoo CRM API calls, WhatsApp Evolution API message queues, Odoo manufacturing order triggers, and daily automated GST ledger reconciliation workflows. Presented at Odoo Business Show, Raipur.",
        tags: ["n8n", "Odoo ERP", "GST Automation", "IndiaMART", "Enterprise", "Architecture Blueprint"],
        bannerUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&h=400&q=80",
        colSpan: "md:col-span-2 lg:col-span-3",
        hasCustomBtn: true,
        hasClusterBtn: true
      }
    ]
  }
];

function ProjectCategoryBlock({ category, index, total }: { category: ProjectCategory; index: number; total: number }) {
  const [expanded, setExpanded] = useState(false);
  const isMobile = useIsMobile();
  const { setModalType } = useUI();

  // Track the scroll of this category relative to the viewport
  const { ref: cardRef, scrollYProgress } = useScrollTarget<HTMLDivElement>({
    offset: ["start end", "start start"]
  });

  // Scale down and fade as the card scrolls up under the next cards
  const scale = useTransform(scrollYProgress, [0.75, 1], [1, 0.95]);
  const opacity = useTransform(scrollYProgress, [0.75, 1], [1, 0.88]);
  const filter = useTransform(scrollYProgress, [0.75, 1], ["brightness(1)", "brightness(0.7)"]);

  const yOffset = index * 24; // cascading layout spacing on desktop

  const motionStyle = isMobile ? {} : {
    position: 'sticky' as const,
    top: `${90 + yOffset}px`,
    scale,
    opacity,
    filter
  };

  return (
    <motion.div 
      ref={cardRef}
      style={motionStyle}
      className="border border-white/10 rounded-2xl bg-[#090b11] backdrop-blur-md overflow-hidden transition-all duration-300 hover:border-cyan/30 shadow-[0_20px_50px_rgba(0,0,0,0.6)] mb-8"
    >
      <button 
        onClick={() => setExpanded(!expanded)}
        className="w-full p-6 text-left flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-cyan/5 transition-colors select-none min-h-[80px] cursor-pointer"
      >
        <div>
          <span className="font-mono text-cyan text-[10px] tracking-widest uppercase block mb-1">0{index + 1} // PORTFOLIO CATEGORY</span>
          <h3 className="text-xl font-bold text-white tracking-wide font-sans">{category.title}</h3>
          <p className="text-text-muted text-xs md:text-sm mt-1 leading-relaxed font-sans">{category.tagline}</p>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase text-cyan shrink-0">
          <span>{expanded ? '▼ Hide Projects' : '▶ Show Projects'}</span>
        </div>
      </button>
      
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-white/5 bg-black/25 overflow-hidden"
          >
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.projects.map((project, pIdx) => (
                <div key={pIdx} className={project.colSpan || ''}>
                  <ProjectCard {...project}>
                    {(project.hasCustomBtn || project.hasClusterBtn) && (
                      <div className="mt-4 flex flex-col sm:flex-row gap-3 justify-center">
                        {project.hasCustomBtn && (
                          <GlassButton 
                            size="lg"
                            onClick={() => { trackEvent('click_project_architecture'); setModalType('workflow'); }}
                            glowColor="rgba(0, 240, 255, 0.2)"
                            className="w-full sm:w-auto glass-btn-glow text-cyan hover:text-white relative z-20 cursor-pointer"
                          >
                            <Activity size={18} /> View Interactive Architecture Diagram
                          </GlassButton>
                        )}
                        {project.hasClusterBtn && (
                          <GlassButton 
                            size="lg"
                            onClick={() => { trackEvent('click_project_cluster'); setModalType('cluster'); }}
                            glowColor="rgba(245, 166, 35, 0.2)"
                            className="w-full sm:w-auto glass-btn-glow text-amber hover:text-white relative z-20 cursor-pointer"
                          >
                            <Layers size={18} /> View Active Pipeline Cluster
                          </GlassButton>
                        )}
                      </div>
                    )}
                  </ProjectCard>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export const ProjectsSection: React.FC = () => {
  const { isMobile } = useUI();
  const [favOpen, setFavOpen] = useState(false);

  return (
    <section id="projects" className="pt-16 md:pt-32">
      <LiquidGlassTitle glowColor="rgba(0, 240, 255, 0.25)">
        <SectionHeader number="02" command="> ./projects --what-i-built" title="What I've Actually Built and Shipped" />
      </LiquidGlassTitle>
      
      <p className="text-text-muted mt-4 mb-8 max-w-2xl text-base leading-relaxed font-sans">
        No fake case studies. These are real products and agents I built, own, and run. Expand any category, and toggle details on cards to see full architecture.
      </p>

      <LiquidGlassParallaxSection parallaxDistance={30}>
        {/* Categories Stack with scroll-driven cascading sticky pin on desktop */}
        <div className={`flex flex-col gap-0 mt-8 ${isMobile ? '' : 'pb-[10vh]'}`}>
          {PROJECT_CATEGORIES.map((category, index) => (
            <ProjectCategoryBlock
              key={index}
              category={category}
              index={index}
              total={PROJECT_CATEGORIES.length}
            />
          ))}
        </div>
      </LiquidGlassParallaxSection>

      {/* Credibility Line */}
      <div className="mt-6 text-center">
        <p className="font-mono text-xs text-amber border border-amber/35 bg-amber/5 px-4 py-3 rounded-lg inline-block shadow-[0_0_15px_rgba(245,166,35,0.1)]">
          🛡️ Presented automation architecture publicly at Odoo Business Show, Raipur.
        </p>
      </div>
      
      <div className="mt-12 relative">
        <div>
          <button
            onClick={() => setFavOpen(o => !o)}
            className="w-full flex items-center justify-between py-3 px-4 min-h-[48px] font-mono text-xs uppercase tracking-[0.2em] text-cyan border border-cyan/20 rounded-lg bg-panel/40 hover:bg-cyan/5 transition-colors cursor-pointer"
          >
            <span>▸ MY PERSONAL FAVOURITES</span>
            <span>{favOpen ? '▲' : '▼'}</span>
          </button>
          {favOpen && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-[2000px] mt-6">
              <WorkflowCard
                name="Autonomous ITC Guard & Vendor Chase"
                desc="Enforces GST Section 16(2)(aa) compliance by reconciling purchase ledgers with GSTR-2B. Identifies trapped working capital, locks defaulting vendor payments, and automates legal recovery notices via WhatsApp & Email."
                image="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&h=600&q=80"
                delay={0}
              />
              <WorkflowCard
                name="Pre-Liquidity Wealth & M&A Engine"
                desc="Institutional M&A advisory engine for $2M-$100M ARR founders. Ingests financial statements via Mistral OCR, calculates Rule of 40 & concentration risk, and structures pre-exit tax shelters (QSBS/SLAT/GRAT)."
                image="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&h=600&q=80"
                delay={50}
              />
              <WorkflowCard
                name="Real Estate Underwriting & Lead Engine"
                desc="24/7 autonomous underwriting analyst for brokerages. Computes NOI, Cap Rate, DSCR, and cash flow on property URLs, cross-monetizes internal inventory, and qualifies leads under a 5-minute speed-to-lead rule."
                image="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&h=600&q=80"
                delay={100}
              />
              <WorkflowCard
                name="Daily AI News Agent"
                desc="Gives me signal from the noise, tells me its use cases for AI news both international & national, and generates a TTS voice note of the entire news."
                image="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=800&h=600&q=80"
                delay={150}
                videoUrl="https://youtu.be/mCPMyZor1nw?si=OqMp4jCl0_U9lRPF"
              />
              <WorkflowCard
                name="Personal Jarvis (Updated)"
                desc="For extra daily needs, my updated personal jarvis orchestrates everything I need in a unified environment."
                image="https://images.unsplash.com/photo-1639322537231-2f206e06af84?auto=format&fit=crop&w=800&h=600&q=80"
                delay={100}
              />
              <WorkflowCard
                name="n8n Updates Tester"
                desc="Used for testing new n8n updates. It is the most easy and quick to use workflow."
                image="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&h=600&q=80"
                delay={200}
              />
              <WorkflowCard
                name="Drive & Docs Agent"
                desc="Additional workflow to manage my drives, docs, and emails. Can be sent to WhatsApp and controlled via SAM."
                image="https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=800&h=600&q=80"
                delay={300}
              />
              <WorkflowCard
                name="AI Outreach & Follow-up"
                desc="One of my most complex and useful workflows—from AI cold outreach to strategic follow-ups, automated replies, and all extras."
                image="https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?auto=format&fit=crop&w=800&h=600&q=80"
                delay={400}
              />
              <WorkflowCard
                name="Search MCP & Image Gen"
                desc="My additional searching MCP combined with image generation. Fully automated and can be sent to WhatsApp controlled via SAM."
                image="https://images.unsplash.com/photo-1634152962476-4b8a00e1915c?auto=format&fit=crop&w=800&h=600&q=80"
                delay={500}
              />
              <WorkflowCard
                name="AI Presentation Generator"
                desc="Free Gemma-alternative AI presentation generator capable of creating unlimited presentations. Can be sent to WhatsApp controlled via SAM."
                image="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&h=600&q=80"
                delay={600}
              />
              <WorkflowCard
                name="PrimuezSure Policy Auditor"
                desc="Autonomous health insurance policy auditor. Scans multi-page policy PDFs to expose hidden room-rent sub-limits, disease copays, and claim traps before you file."
                image="https://images.pexels.com/photos/7821937/pexels-photo-7821937.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=600&q=80"
                delay={650}
              />
              <WorkflowCard
                name="HackPulse Radar"
                desc="Resilient autonomous hackathon ingestion pipeline. Ingests 44+ live hackathons with automated schema circuit breakers and deploy guards."
                image="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&h=600&q=80"
                delay={675}
              />
              <WorkflowCard
                name="Multimodal AI Expense Tracker"
                desc="Telegram-first financial logging agent. Ingests audio voice memos, photographed physical receipts, and text notes, parsing GST and categorizing into Google Sheets."
                image="https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=800&h=600&q=80"
                delay={690}
              />
              <WorkflowCard
                name="Voice AI Agent"
                desc="Doesn't just talk — it does the work for you. A voice-first agent that listens, reasons, and autonomously executes multi-step tasks across your stack while you keep your hands free."
                image="/voice-ai-agent.webp"
                delay={700}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

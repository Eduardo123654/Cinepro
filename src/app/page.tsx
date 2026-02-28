"use client";

import { motion } from "framer-motion";
import { ArrowRight, Video, Clapperboard, Sparkles, LayoutTemplate, Users, Share2, MessageSquare, ChevronDown, CheckCircle2, PlaySquare, Scissors } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center overflow-x-hidden relative">
      <HeroSection />
      <ShowcaseSection />
      <FeaturesSection />
      <FAQSection />
      <CtaSection />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative w-full flex flex-col items-center justify-center pt-24 pb-32 px-4">
      {/* Elementos decorativos Cinematográficos */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-muted),_transparent)] opacity-60 pointer-events-none" />
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-accent/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <main className="z-10 flex flex-col items-center text-center max-w-5xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-card/40 border border-border/50 text-sm text-accent-foreground/90 mb-8 backdrop-blur-md shadow-lg shadow-black/20"
        >
          <Sparkles className="w-4 h-4 text-accent" />
          <span className="font-medium tracking-wide">Plataforma Premium para Produtoras de Vídeo</span>
        </motion.div>

        <motion.h1
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6 font-heading leading-tight"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
        >
          O Seu Fluxo de Trabalho <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-rose-500 to-orange-400 drop-shadow-sm">
            Cinematográfico.
          </span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-12 font-light leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          Do pitch à entrega final. Construtor de portfólio inteligente, CRM avançado focado na produção, edição de vídeo em nuvem e distribuição via IA para as redes sociais.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center gap-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        >
          <Link href="/dashboard" className="group flex items-center gap-2 bg-foreground text-background font-medium py-3.5 px-8 rounded-full hover:bg-foreground/90 transition-all duration-300 shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_-15px_rgba(255,255,255,0.5)] hover:scale-105">
            Abrir o Dashboard
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a href="#demo" className="flex items-center gap-2 bg-card/40 backdrop-blur-sm text-foreground border border-border/50 font-medium py-3.5 px-8 rounded-full hover:bg-card/80 transition-all duration-300 hover:border-border">
            Ver Funcionalidades
            <Clapperboard className="w-4 h-4 text-muted-foreground" />
          </a>
        </motion.div>
      </main>
    </section>
  )
}

function ShowcaseSection() {
  return (
    <section id="demo" className="w-full max-w-6xl mx-auto px-4 py-20 relative z-10">
      {/* Interface Decorativa de Vídeo Inferior */}
      <motion.div
        className="relative w-full h-[400px] sm:h-[600px] bg-card/60 backdrop-blur-xl rounded-[2.5rem] border border-border/50 shadow-[0_20px_60px_-15px_rgba(229,9,20,0.15)] overflow-hidden flex flex-col"
        initial={{ y: 100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />
        <div className="w-full h-12 border-b border-border/40 flex items-center px-6 gap-3 bg-black/40">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-border/80" />
            <div className="w-3 h-3 rounded-full bg-border/80" />
            <div className="w-3 h-3 rounded-full bg-border/80" />
          </div>
          <div className="mx-auto flex items-center gap-2 bg-background/50 px-4 py-1 rounded-full text-xs text-muted-foreground font-mono">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            cinesaas.app/dashboard
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center relative group">
          <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-500" />

          {/* Elementos Flutuantes da UI (Mock) */}
          <motion.div
            className="absolute top-10 left-10 bg-card/80 backdrop-blur-md p-4 rounded-2xl border border-border/50 shadow-2xl flex items-center gap-4"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <p className="text-sm font-semibold">Render Finalizado</p>
              <p className="text-xs text-muted-foreground">O clipe "Cena 04" foi exportado.</p>
            </div>
          </motion.div>

          <motion.div
            className="absolute bottom-10 right-10 bg-card/80 backdrop-blur-md p-4 rounded-2xl border border-border/50 shadow-2xl flex flex-col gap-2 max-w-[250px]"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          >
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-xs font-bold text-purple-400">IA Social Gerou:</span>
            </div>
            <p className="text-sm font-medium">"Top 3 Técnicas de Iluminação para Clipes (Carrossel)"</p>
            <div className="w-full h-1 bg-border rounded-full mt-2 overflow-hidden">
              <div className="w-[80%] h-full bg-purple-500 rounded-full" />
            </div>
          </motion.div>

          <div className="w-24 h-24 rounded-full bg-accent/90 text-accent-foreground flex items-center justify-center z-10 shadow-[0_0_50px_rgba(229,9,20,0.6)] cursor-pointer hover:scale-110 transition-transform duration-300 backdrop-blur-md">
            <Video className="w-10 h-10 ml-1" />
          </div>
        </div>
      </motion.div>
    </section>
  )
}

function FeaturesSection() {
  return (
    <section className="w-full pt-20 pb-32 px-4 relative z-10 bg-black/40">
      <div className="max-w-6xl mx-auto space-y-32">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Tudo o que uma produtora <br /> moderna precisa.</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Diga adeus a dezenas de abas abertas. Combinamos as melhores ferramentas de criação e gestão em um único ecossistema elegante.</p>
        </div>

        {/* Feature 1: Propostas */}
        <FeatureShowcase
          title="Construtor de Propostas Premium"
          desc="Crie apresentações comerciais com visual de streaming (Netflix). Impressione com carrosséis dinâmicos, vídeos integrados e feche orçamentos de alto valor com proteção por senha e domínio próprio."
          icon={<Sparkles className="w-8 h-8 text-amber-500" />}
          align="left"
          preview={
            <div className="w-full h-full bg-[#0a0a0a] border border-border/50 rounded-2xl overflow-hidden relative flex flex-col font-sans">
              <div className="h-10 bg-black/80 border-b border-border/40 flex items-center px-4 gap-3">
                <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-border/80" /><div className="w-2.5 h-2.5 rounded-full bg-border/80" /><div className="w-2.5 h-2.5 rounded-full bg-border/80" /></div>
                <div className="text-[10px] bg-background/50 px-3 py-1 rounded-md text-amber-500/80 font-mono flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-[pulse_2s_ease-in-out_infinite]" />
                  proposta.guidalzoto.com.br
                </div>
              </div>
              <div className="flex-1 bg-[url('https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?q=80&w=2071&auto=format&fit=crop')] bg-cover relative flex flex-col justify-end p-6">
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent" />
                <div className="relative z-10 space-y-4">
                  <div>
                    <span className="bg-rose-600 text-[8px] font-bold px-2 py-1 uppercase rounded tracking-wider text-white">Confidencial</span>
                    <h4 className="text-xl md:text-2xl font-bold font-heading mt-2 text-white">Projeto Comercial 2025</h4>
                  </div>

                  {/* Mock do Carrossel */}
                  <div className="flex gap-3 overflow-hidden">
                    <div className="w-24 h-32 md:w-32 md:h-44 bg-zinc-900 rounded-xl border border-white/10 shrink-0 bg-[url('https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=200&auto=format&fit=crop')] bg-cover" />
                    <div className="w-24 h-32 md:w-32 md:h-44 bg-zinc-900 rounded-xl border border-white/10 shrink-0 bg-[url('https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=200&auto=format&fit=crop')] bg-cover" />
                    <div className="w-24 h-32 md:w-32 md:h-44 bg-zinc-900 rounded-xl border border-white/10 shrink-0 opacity-50 bg-[url('https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=200&auto=format&fit=crop')] bg-cover" />
                  </div>
                </div>

                {/* Botão Flutuante de Aprovar */}
                <div className="absolute bottom-6 right-6 bg-gradient-to-r from-emerald-500 to-emerald-400 text-white p-3 px-4 rounded-xl shadow-[0_10px_30px_rgba(16,185,129,0.3)] flex items-center gap-2 font-bold text-xs animate-bounce">
                  <CheckCircle2 className="w-4 h-4" />
                  R$ 15.000
                </div>
              </div>
            </div>
          }
        />

        {/* Feature 2: CRM */}
        <FeatureShowcase
          title="CRM Kanban para Audiovisual"
          desc="Acompanhe desde a captação do Lead até a Entrega Final em um board interativo. Envie propostas, aprove cortes e cobre clientes sem sair da plataforma."
          icon={<Users className="w-8 h-8 text-emerald-400" />}
          align="right"
          preview={
            <div className="w-full h-full bg-card/60 backdrop-blur-md border border-border/50 rounded-2xl overflow-hidden p-6 flex flex-col gap-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-bold text-emerald-400">Board de Produção</span>
                <span className="text-xs text-muted-foreground bg-muted p-1 rounded">2 Ativos</span>
              </div>
              <div className="flex gap-4 h-full">
                <div className="flex-1 bg-black/40 rounded-xl border border-border/40 p-3 space-y-3">
                  <div className="text-[10px] font-bold text-muted-foreground uppercase">Em Edição (1)</div>
                  <div className="bg-card border border-border/50 p-3 rounded-lg shadow-lg">
                    <div className="w-full h-20 bg-[url('https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=2000&auto=format&fit=crop')] bg-cover rounded-md mb-2 opacity-80" />
                    <div className="text-xs font-bold">Clipe Banda X</div>
                    <div className="text-[10px] text-muted-foreground mt-1">Status: Color Grading</div>
                  </div>
                </div>
                <div className="flex-1 bg-black/40 rounded-xl border border-border/40 p-3 space-y-3 opacity-60">
                  <div className="text-[10px] font-bold text-muted-foreground uppercase">Aprovação (0)</div>
                  <div className="h-20 border-2 border-dashed border-border/50 rounded-lg flex items-center justify-center text-xs text-muted-foreground/50">Vazio</div>
                </div>
              </div>
            </div>
          }
        />

        {/* Feature 3: Social IA */}
        <FeatureShowcase
          title="Motor de Geração Social"
          desc="Não tem tempo para postar? Nossa IA analisa seu estilo, cria cronogramas, escreve roteiros e gera Capas de Reels e Carrosséis 100% prontos com design premium."
          icon={<Share2 className="w-8 h-8 text-blue-400" />}
          align="left"
          preview={
            <div className="w-full h-full bg-card/60 backdrop-blur-md border border-border/50 rounded-2xl overflow-hidden p-6 flex items-center justify-center">
              <div className="w-[80%] h-[120%] bg-background rounded-2xl border border-border/50 shadow-2xl skew-y-6 rotate-3 relative overflow-hidden group">
                {/* Simulação de feed insta */}
                <div className="h-12 border-b border-border/50 flex items-center px-4 gap-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-yellow-400 via-rose-500 to-purple-500 p-[1px]"><div className="w-full h-full bg-black rounded-full" /></div>
                  <span className="text-[10px] font-bold">@produtora.pro</span>
                </div>
                <div className="h-48 bg-[url('https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=1974&auto=format&fit=crop')] bg-cover flex items-center justify-center">
                  <div className="bg-black/60 backdrop-blur-sm border border-white/20 px-3 py-1.5 rounded-full flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-white" />
                    <span className="text-[10px] text-white font-medium">Post Gerado por IA</span>
                  </div>
                </div>
                <div className="p-3">
                  <div className="w-full h-2 bg-muted rounded-full mb-2" />
                  <div className="w-2/3 h-2 bg-muted rounded-full" />
                </div>
              </div>
            </div>
          }
        />

        {/* Feature 4: Editor */}
        <FeatureShowcase
          title="Editor de Vídeo NLE em Nuvem"
          desc="Envie brutos pesados, deixe a IA fazer cortes automáticos em silêncios, tratar a cor e detectar cenas. Exporte em XML/EDL direto para o DaVinci Resolve."
          icon={<Clapperboard className="w-8 h-8 text-purple-400" />}
          align="right"
          preview={
            <div className="w-full h-full bg-card/60 backdrop-blur-md border border-border/50 rounded-2xl overflow-hidden flex flex-col">
              <div className="flex-1 bg-black/80 flex items-center justify-center relative">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center bg-white/5"><PlaySquare className="w-5 h-5 opacity-50 ml-1" /></div>
              </div>
              <div className="h-28 bg-muted/30 border-t border-border/50 p-4">
                <div className="flex gap-2 h-6 mb-2 text-[10px] font-mono text-muted-foreground items-end">
                  <span>00:00:00</span>
                </div>
                <div className="w-full h-8 bg-black/50 rounded-lg relative overflow-hidden flex gap-1 p-1">
                  <div className="h-full w-[20%] bg-blue-500/50 rounded" />
                  <div className="h-full w-[10%] bg-transparent flex items-center justify-center"><Scissors className="w-3 h-3 text-rose-500" /></div>
                  <div className="h-full w-[40%] bg-blue-500/50 rounded border-l-2 border-purple-500" />
                </div>
              </div>
            </div>
          }
        />
      </div>
    </section>
  )
}

function FeatureShowcase({ title, desc, icon, preview, align }: { title: string, desc: string, icon: React.ReactNode, preview: React.ReactNode, align: "left" | "right" }) {
  return (
    <motion.div
      className={`flex flex-col ${align === "left" ? "md:flex-row" : "md:flex-row-reverse"} gap-12 items-center`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      {/* Texto */}
      <div className="w-full md:w-1/2 space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-card border border-border/50 flex items-center justify-center shadow-lg">
          {icon}
        </div>
        <h3 className="text-3xl font-bold font-heading leading-tight">{title}</h3>
        <p className="text-lg text-muted-foreground leading-relaxed">{desc}</p>
      </div>
      {/* Preview Area */}
      <div className="w-full md:w-1/2 h-[350px] relative">
        <div className={`absolute inset-0 bg-gradient-to-tr ${align === "left" ? "from-accent/20 to-purple-500/20" : "from-emerald-500/20 to-blue-500/20"} rounded-3xl blur-3xl opacity-30 -z-10`} />
        {preview}
      </div>
    </motion.div>
  )
}

function FAQSection() {
  return (
    <section className="w-full max-w-4xl mx-auto px-4 py-32 relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-heading font-bold mb-4">Dúvidas Frequentes</h2>
        <p className="text-muted-foreground">Tudo o que você precisa saber sobre a plataforma.</p>
      </div>

      <div className="space-y-4">
        <FAQItem
          question="A plataforma substitui editores tradicionais como Premiere ou DaVinci?"
          answer="Não. O Reset.System não visa substituir ferramentas locais de alta precisão. Nosso Editor IA cria os primeiros cortes (assembly edits), remove silêncios e prepara toda a base para que você exporte o XML para o DaVinci Resolve e apenas finalize a arte."
        />
        <FAQItem
          question="Como funciona o Chatbot IA do meu site?"
          answer="O chatbot lê automaticamente os textos e projetos do seu portfólio. Quando um cliente acessa seu site e faz perguntas como 'Qual o valor base para clipes?', o bot usa a sua inteligência predefinida e tenta agendar uma reunião comercial imediatamente no CRM."
        />
        <FAQItem
          question="A geração de posts com design premium cria as imagens de verdade?"
          answer="Sim! O Motor de IA não só escreve as legendas e roteiros, mas também utiliza algoritmos de processamento visual para gerar arquivos formatados (Carrosséis ou Posters verticais) prontos para postar no Instagram e TikTok, poupando seu tempo de design."
        />
        <FAQItem
          question="Posso usar meu próprio domínio no portfólio?"
          answer="Absolutamente. Todos os planos permitem que você aponte o seu domínio customizado (ex: suaprodutora.com.br) para o nosso sistema, mantendo sua marca impecável."
        />
      </div>
    </section>
  )
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-border/50 bg-card/30 rounded-2xl overflow-hidden backdrop-blur-sm transition-colors hover:bg-card/50">
      <button
        className="w-full px-6 py-5 text-left flex items-center justify-between font-semibold text-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        {question}
        <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden"
      >
        <div className="px-6 pb-5 pt-0 text-muted-foreground leading-relaxed">
          {answer}
        </div>
      </motion.div>
    </div>
  )
}

function CtaSection() {
  return (
    <section className="w-full px-4 py-32 relative z-10 border-t border-border/30 bg-gradient-to-b from-transparent to-black/80">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6">Eleve o nível da sua Produtora.</h2>
        <p className="text-xl text-muted-foreground mb-10">Junte-se às produtoras de alta performance que gerenciam, editam e conquistam clientes em nossa plataforma.</p>
        <Link href="/dashboard" className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-bold text-lg py-4 px-10 rounded-full hover:bg-accent/90 transition-all shadow-[0_0_50px_-10px_rgba(229,9,20,0.5)] hover:scale-105">
          Comece Seu Teste Grátis
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </section>
  )
}

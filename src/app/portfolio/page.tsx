"use client";

import { motion } from "framer-motion";
import { Play, Info, VolumeX, MessageSquare, ChevronRight, CheckCircle2, FileText, ArrowRight, Video, Sparkles, Lock } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function PortfolioSite() {
    const [mounted, setMounted] = useState(false);
    const [isLocked, setIsLocked] = useState(true);
    const [passInput, setPassInput] = useState("");

    // Valores Iniciais Seguros
    const [config, setConfig] = useState({
        heroTitle: "AURORA BOREAL",
        heroSubtitle: "Clipe musical internacional filmado em 8K na Islândia para o novo álbum do Artista X.",
        heroBackground: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=2000",
        aboutText: "Com mais de 10 anos de experiência, a CINE.PRO se especializou em arrancar emoções profundas através das lentes. Usamos equipamentos de cinema (ARRI, RED) aliados à genialidade criativa para contar a sua história."
    });

    const [projects, setProjects] = useState<any[]>([]);

    useEffect(() => {
        // Puxar edições do Construtor de Sites (LocalStorage)
        const savedConfig = localStorage.getItem('cinesaas_portfolio_config');
        const savedProjects = localStorage.getItem('cinesaas_portfolio_projects');

        if (savedConfig) setConfig(JSON.parse(savedConfig));
        if (savedProjects) setProjects(JSON.parse(savedProjects));

        setMounted(true);
    }, []);

    if (!mounted) return null;

    if (isLocked) {
        return (
            <div className="min-h-screen bg-[#141414] text-white flex flex-col items-center justify-center p-4">
                <div className="max-w-md w-full text-center space-y-6">
                    <div className="w-16 h-16 bg-rose-600/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Lock className="w-8 h-8 text-rose-500" />
                    </div>
                    <h1 className="text-3xl font-heading font-bold text-white mb-2">Acesso Restrito</h1>
                    <p className="text-muted-foreground text-sm mb-8 text-white/70">
                        Este portfólio exclusivo é protegido por senha.
                    </p>
                    <div className="flex gap-2 text-left">
                        <input
                            type="password"
                            placeholder="Digite a senha..."
                            className="flex-1 bg-black border border-white/20 rounded-lg px-4 py-3 text-white focus:border-rose-500 focus:outline-none focus:ring-1 focus:ring-rose-500"
                            value={passInput}
                            onChange={(e) => setPassInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    if (passInput === 'guidalzoto') setIsLocked(false);
                                    else alert('Senha incorreta!');
                                }
                            }}
                        />
                        <button
                            onClick={() => {
                                if (passInput === 'guidalzoto') setIsLocked(false);
                                else alert('Senha incorreta!');
                            }}
                            className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                        >
                            Entrar
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#141414] text-white selection:bg-rose-500 overflow-x-hidden">
            {/* Navbar simplificada tipo Netflix */}
            <nav className="fixed top-0 w-full z-50 bg-gradient-to-b from-black/80 to-transparent flex items-center px-4 md:px-12 py-5 transition-all duration-300">
                <h1 className="text-2xl font-bold font-heading text-rose-500 tracking-wider">CINE.PRO</h1>
                <div className="hidden md:flex items-center gap-6 ml-10 text-sm font-medium text-white/80">
                    <a href="#" className="hover:text-white transition-colors">Início</a>
                    <a href="#trabalhos" className="hover:text-white transition-colors">Trabalhos</a>
                    <a href="#sobre" className="hover:text-white transition-colors">A Produtora</a>
                    <a href="#orcamento" className="hover:text-white transition-colors">Orçamento c/ IA</a>
                </div>
            </nav>

            {/* Hero Banner (Tipo Netflix Cover) */}
            <section className="relative w-full h-[85vh] md:h-[95vh] flex items-end pb-24 md:pb-32 px-4 md:px-12">
                {/* Background dinâmico (Renderiza Vídeo se for mp4, caso contrário, Imagem) */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-black/40 z-10" />
                    <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-[#141414] to-transparent z-10" />
                    {config.heroBackground.includes('.mp4') ? (
                        <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover scale-105"
                            src={config.heroBackground}
                        />
                    ) : (
                        <img
                            src={config.heroBackground}
                            alt="Hero Background"
                            className="w-full h-full object-cover"
                        />
                    )}
                </div>

                <div className="relative z-20 max-w-3xl">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                        <div className="flex items-center gap-2 mb-4">
                            <span className="bg-rose-600 font-bold text-[10px] px-2 py-0.5 rounded-sm">TOP 1</span>
                            <span className="text-xl md:text-2xl font-bold drop-shadow-lg text-white/90 font-mono">LANÇAMENTO</span>
                        </div>

                        {/* Título e Subtítulo Dinâmicos vindos do Editor */}
                        <h1 className="text-6xl md:text-8xl font-black heading-font tracking-tighter mb-4 text-white drop-shadow-2xl uppercase">
                            {config.heroTitle}
                        </h1>

                        <p className="text-lg md:text-xl text-white/90 drop-shadow-lg max-w-lg mb-8 font-medium">
                            {config.heroSubtitle}
                        </p>

                        <div className="flex flex-col sm:flex-row items-center gap-4">
                            <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-black px-8 py-3 md:py-4 rounded font-bold text-lg md:text-xl hover:bg-white/80 transition-colors">
                                <Play className="w-6 h-6 fill-current" />
                                Assistir Showreel
                            </button>
                            <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gray-500/50 backdrop-blur-md text-white border border-gray-500/30 px-8 py-3 md:py-4 rounded font-bold text-lg md:text-xl hover:bg-gray-500/70 transition-colors">
                                <Info className="w-6 h-6" />
                                Mais Informações
                            </button>
                        </div>
                    </motion.div>
                </div>

                {/* Badge Idade/Som */}
                <div className="absolute right-0 bottom-32 z-20 flex items-center">
                    <button className="w-12 h-12 border border-white/50 rounded-full flex items-center justify-center mr-4 bg-black/20 hover:bg-white/10 backdrop-blur-sm transition-colors">
                        <VolumeX className="w-6 h-6 text-white" />
                    </button>
                    <div className="bg-black/40 backdrop-blur-sm border-l-4 border-white pl-4 pr-12 py-2 text-xl font-bold">
                        4K
                    </div>
                </div>
            </section>

            {/* Trilhos de Trabalhos Dinâmicos baseados no Construtor */}
            <section id="trabalhos" className="relative z-20 pb-20 -mt-10 px-4 md:px-12 space-y-12">
                {projects.length > 0 ? (
                    <NetflixRow title="Projetos em Destaque" works={projects} />
                ) : (
                    <NetflixRow title="Em Alta" works={[
                        { id: 1, title: "Comercial Nike", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop" },
                        { id: 2, title: "Clipe Artista Y", img: "https://images.unsplash.com/photo-1493225457124-a1a2a5f0f4cd?q=80&w=2070&auto=format&fit=crop" },
                        { id: 3, title: "Casamento Ibiza", img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop" },
                        { id: 4, title: "Doc. Natureza", img: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2074&auto=format&fit=crop" },
                        { id: 5, title: "Spot Spotify", img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1974&auto=format&fit=crop" },
                    ]} />
                )}
            </section>

            {/* Sobre a Produtora */}
            <section id="sobre" className="border-t border-white/10 px-4 md:px-12 py-24 bg-gradient-to-b from-[#141414] to-black">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-5xl font-bold mb-8">Nossa Visão Cinematográfica</h2>
                    <p className="text-lg md:text-2xl text-white/70 leading-relaxed font-light mb-12">
                        {config.aboutText}
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-white/10 py-12">
                        <div className="flex flex-col items-center">
                            <span className="text-4xl font-bold text-rose-500 mb-2">250+</span>
                            <span className="text-sm text-white/50 uppercase tracking-widest">Projetos</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-4xl font-bold text-rose-500 mb-2">15</span>
                            <span className="text-sm text-white/50 uppercase tracking-widest">Prêmios</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-4xl font-bold text-rose-500 mb-2">4K</span>
                            <span className="text-sm text-white/50 uppercase tracking-widest">Resolução Base</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-4xl font-bold text-rose-500 mb-2">10</span>
                            <span className="text-sm text-white/50 uppercase tracking-widest">Países</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Questionário Lead / AI (Coração da Alta Conversão) */}
            <section id="orcamento" className="px-4 md:px-12 py-24 bg-black relative overflow-hidden">
                <div className="absolute top-0 right-[-10%] w-[600px] h-[600px] bg-rose-600/10 blur-[150px] rounded-full pointer-events-none" />

                <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-16 items-center relative z-10">
                    <div className="flex-1 space-y-6">
                        <h2 className="text-4xl md:text-6xl font-black heading-font tracking-tight mb-4">
                            Pronto para dar o play?
                        </h2>
                        <p className="text-xl text-white/70">
                            Responda algumas perguntas rápidas e nossa Inteligência Artificial vai te entregar em poucos segundos <strong className="text-white">3 ideias de roteiro exclusivas</strong> e um orçamento base na sua tela.
                        </p>

                        <ul className="space-y-4 pt-6">
                            <li className="flex items-center gap-3 text-lg"><CheckCircle2 className="w-6 h-6 text-rose-500" /> Ideias validáveis para conversão</li>
                            <li className="flex items-center gap-3 text-lg"><CheckCircle2 className="w-6 h-6 text-rose-500" /> Sugestões de referências visuais</li>
                            <li className="flex items-center gap-3 text-lg"><CheckCircle2 className="w-6 h-6 text-rose-500" /> Agendamento imediato com produtor</li>
                        </ul>
                    </div>

                    <div className="flex-1 w-full relative">
                        <div className="absolute inset-0 bg-gradient-to-tr from-rose-600/30 to-purple-600/30 blur-2xl rounded-[3rem] -z-10" />
                        <div className="bg-[#18181b] border border-white/10 rounded-3xl overflow-hidden h-[600px] shadow-2xl flex flex-col">
                            {/* Reaproveitamos o componente de Chatbot Interativo que foi criado para o Social AI */}
                            {/* Isso demonstra o reaproveitamento de componentes e integração funcional */}
                            <div className="p-4 border-b border-white/5 flex items-center gap-3">
                                <span className="flex w-3 h-3 rounded-full bg-rose-500" />
                                <span className="font-semibold text-sm">Consultor de Ideias IA</span>
                            </div>
                            <div className="flex-1 overflow-hidden p-2">
                                {/* Ajustando o wrapper do componente para ficar bonito num tema dark */}
                                <div className="h-full w-full rounded-2xl overflow-hidden bg-black/40">
                                    <ClientQuestionnaire />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="py-12 text-center text-white/30 border-t border-white/10 bg-[#141414] text-sm">
                <p>Criado com Reset.System • A Plataforma Definitiva para Produtoras</p>
            </footer>
        </div>
    );
}

// Componente Netflix Row (Trilho)
function NetflixRow({ title, works }: { title: string, works: { id: number, title: string, img: string }[] }) {
    return (
        <div className="w-full">
            <h3 className="text-xl md:text-2xl font-bold mb-4 text-white/90">{title}</h3>
            <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-hide snap-x">
                {works.map((w, i) => (
                    <motion.div
                        key={w.id}
                        className="flex-shrink-0 w-[240px] md:w-[300px] aspect-video relative rounded-md overflow-hidden cursor-pointer group snap-center"
                        whileHover={{ scale: 1.05, zIndex: 10 }}
                        transition={{ duration: 0.3 }}
                    >
                        <img src={w.img} alt={w.title} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                            <span className="font-bold text-lg mb-2">{w.title}</span>
                            <div className="flex items-center gap-2">
                                <button className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:bg-white/80 transition-colors">
                                    <Play className="w-4 h-4 ml-0.5 fill-current" />
                                </button>
                                <button className="w-8 h-8 rounded-full border border-white/50 text-white flex items-center justify-center hover:bg-white/20 transition-colors">
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

function Plus({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14" /><path d="M12 5v14" /></svg>
    )
}

// Uma versão específica do Questionário para o Cliente (Lead) preencher no Portfólio
function ClientQuestionnaire() {
    const [step, setStep] = useState(0);
    const [isGenerating, setIsGenerating] = useState(false);

    const questions = [
        {
            title: "Qual o seu principal objetivo com o vídeo?",
            options: ["Aumentar Vendas/Conversão", "Posicionamento de Marca", "Registrar um Evento", "Vídeo de Treinamento"]
        },
        {
            title: "Onde o vídeo será exibido predominantemente?",
            options: ["Instagram / TikTok (Reels)", "Site da Empresa", "YouTube", "Apresentações Fechadas"]
        },
        {
            title: "Qual a estimativa de verba disponível?",
            options: ["Até R$ 5.000", "Entre R$ 5k e R$ 10k", "Entre R$ 10k e R$ 30k", "Acima de R$ 30k"]
        }
    ];

    const handleNext = () => {
        if (step < questions.length - 1) {
            setStep(prev => prev + 1);
        } else {
            setIsGenerating(true);
            setTimeout(() => {
                setStep(4);
                setIsGenerating(false);
            }, 3000);
        }
    };

    return (
        <div className="flex flex-col h-full bg-transparent">
            {/* Área Principal */}
            <div className="flex-1 p-5 overflow-y-auto space-y-5">

                {/* Mensagem Inicial da IA */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-rose-600 flex items-center justify-center flex-shrink-0">
                        <Sparkles className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-[#27272a] border border-white/5 p-3 rounded-2xl rounded-tl-sm text-sm text-white/90 shadow-sm leading-relaxed">
                        Oi! Eu sou a assistente criativa da produtora. Vou te ajudar a estruturar sua ideia de vídeo de forma 100% autônoma e gratuita aqui mesmo.
                    </div>
                </motion.div>

                {/* Fluxo */}
                <div className="space-y-4">
                    {step < questions.length ? (
                        <motion.div
                            key={`q-${step}`}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex gap-3"
                        >
                            <div className="w-8 h-8 rounded-full bg-rose-600 flex items-center justify-center flex-shrink-0">
                                <Sparkles className="w-4 h-4 text-white" />
                            </div>
                            <div className="bg-[#18181b] border border-white/10 p-4 rounded-2xl text-sm shadow-sm space-y-3 w-full">
                                <p className="font-medium text-white">{questions[step].title}</p>
                                <div className="flex flex-col gap-2 pt-2">
                                    {questions[step].options.map((opt, i) => (
                                        <button
                                            key={i}
                                            onClick={handleNext}
                                            className="w-full text-left px-5 py-3 bg-[#27272a] hover:bg-rose-600/20 hover:text-rose-400 border border-transparent hover:border-rose-500/30 rounded-xl transition-all text-sm font-medium"
                                        >
                                            {opt}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ) : isGenerating ? (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center h-full py-20 space-y-4">
                            <div className="w-12 h-12 rounded-full border-2 border-rose-600 border-t-transparent animate-spin" />
                            <p className="text-sm font-medium text-white/60 animate-pulse">Cruzando referências visuais e elaborando ideias comerciais...</p>
                        </motion.div>
                    ) : (
                        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-4">
                            <div className="flex items-center gap-2 text-rose-500 font-semibold mb-2">
                                <CheckCircle2 className="w-5 h-5" />
                                Roteiro Criativo Montado!
                            </div>

                            <div className="bg-[#27272a] border border-white/10 rounded-2xl p-5 hover:border-rose-500/50 transition-colors">
                                <div className="flex items-center gap-2 text-xs font-bold text-rose-400 mb-4 px-2 py-1 bg-rose-600/10 rounded w-fit">
                                    <Video className="w-4 h-4" /> Proposta Premium
                                </div>
                                <h4 className="font-heading font-bold text-lg mb-2 text-white">Documentário Dinâmico de Vendas</h4>
                                <p className="text-sm text-white/70 mb-4 leading-relaxed">Vídeo com estética premium voltada para conversão, mostrando a história por trás do seu serviço. Inclui diárias de gravação em 4K e edição rítmica.</p>
                                <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-2">
                                    <span className="text-sm font-medium">Orçamento Estimado:</span>
                                    <span className="font-bold text-rose-500">R$ 4.500 - R$ 6.200</span>
                                </div>
                            </div>

                            <button className="w-full flex items-center justify-center gap-2 bg-rose-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-rose-700 transition-colors mt-4">
                                <MessageSquare className="w-5 h-5 fill-white/20" /> Falar com Diretor no WhatsApp
                            </button>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    )
}

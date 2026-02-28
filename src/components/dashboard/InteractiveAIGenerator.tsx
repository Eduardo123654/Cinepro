"use client";

import { useState } from "react";
import { Sparkles, ArrowRight, Video, FileText, CheckCircle2, ChevronDown, Copy, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function InteractiveAIGenerator() {
    const [step, setStep] = useState(0);
    const [isGenerating, setIsGenerating] = useState(false);
    const [answers, setAnswers] = useState<string[]>([]);
    const [copiedScript, setCopiedScript] = useState<number | null>(null);

    // Simulação do Fluxo de Perguntas
    const questions = [
        {
            title: "Qual o foco da sua produtora hoje?",
            options: ["Vídeos Corporativos", "Clipes Musicais", "Casamentos", "Publicidade/Ads"]
        },
        {
            title: "Que tipo de cliente você quer atrair?",
            options: ["Noivas de Alto Padrão", "Agências de Marketing", "Artistas e Músicos", "Pequenas Empresas"]
        },
        {
            title: "Qual o seu formato preferido?",
            options: ["Reels Acelerados", "Carrosséis Educativos", "Bastidores (Vlogs)", "Depoimentos de Clientes"]
        }
    ];

    const handleNext = (opt: string) => {
        const newAnswers = [...answers, opt];
        setAnswers(newAnswers);

        if (step < questions.length - 1) {
            setStep(prev => prev + 1);
        } else {
            setIsGenerating(true);
            setTimeout(() => {
                setStep(4); // Vai para o resultado Final
                setIsGenerating(false);
            }, 3000);
        }
    };

    const handleCopy = (id: number, text: string) => {
        navigator.clipboard.writeText(text);
        setCopiedScript(id);
        setTimeout(() => setCopiedScript(null), 2000);
    };

    const getDynamicScripts = () => {
        const focus = answers[0] || "Audiovisual";
        const client = answers[1] || "Clientes em Potencial";
        const format = answers[2] || "Vídeos Curtos";

        return [
            {
                id: 1,
                type: format.includes("Carrossel") ? "Carrossel" : "Reels",
                icon: format.includes("Carrossel") ? <FileText className="w-4 h-4" /> : <Video className="w-4 h-4" />,
                title: `Os maiores erros ao contratar para ${focus}`,
                hook: `Descubra por que a maioria de ${client} falha na escolha e como evitar isso.`,
                body: `Seja na pré-produção ou gravação, a escolha de uma boa produtora faz toda a diferença. Ao focar em ${focus}, nosso objetivo principal é garantir um resultado de cinema. Neste ${format.toLowerCase()}, vamos te mostrar os bastidores e como entregamos o pacote completo.`
            },
            {
                id: 2,
                type: "Capa de Reels",
                icon: <Video className="w-4 h-4" />,
                title: `Como faturamos alto com ${client}`,
                hook: `O segredo revelado: Como nossos projetos de ${focus} chamam a atenção do mercado.`,
                body: `Já imaginou elevar o nível da sua comunicação visual? Nós aplicamos técnicas de alta conversão de Hollywood direto para atrair ${client}. Confiram nossos cortes rápidos focados em retenção!`
            }
        ];
    };

    return (
        <div className="flex flex-col h-full bg-black/20">
            {/* Header do Chat */}
            <div className="bg-card/90 backdrop-blur-md border-b border-border/50 p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-emerald-500" />
                </div>
                <div>
                    <h3 className="font-semibold text-sm">CineBrain IA</h3>
                    <p className="text-[10px] text-emerald-400 font-medium">Online • Roteirista Chefe</p>
                </div>
            </div>

            {/* Área Principal */}
            <div className="flex-1 p-5 overflow-y-auto space-y-4 scrollbar-hide">

                {/* Mensagens Fixas da IA */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0 mt-1">
                        <Sparkles className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-card/90 border border-border/50 p-3.5 rounded-2xl rounded-tl-sm text-sm shadow-sm leading-relaxed">
                        Olá! Estou pronto para planejar seu calendário. Vou fazer algumas perguntas rápidas para entender sua marca e criar roteiros altamente persuasivos.
                    </div>
                </motion.div>

                {/* Switch de Fluxo */}
                <AnimatePresence mode="wait">
                    {step < questions.length ? (
                        <motion.div
                            key={`q-${step}`}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="flex gap-3 mt-4"
                        >
                            <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0 mt-1">
                                <Sparkles className="w-4 h-4 text-white" />
                            </div>
                            <div className="bg-card/90 border border-border/50 p-4 rounded-2xl rounded-tl-sm text-sm shadow-sm space-y-3 w-full">
                                <p className="font-bold text-base leading-snug">{questions[step].title}</p>
                                <div className="flex flex-col gap-2 pt-2">
                                    {questions[step].options.map((opt, i) => (
                                        <button
                                            key={i}
                                            onClick={() => handleNext(opt)}
                                            className="w-full text-left px-4 py-3 bg-muted/30 hover:bg-emerald-500/10 text-foreground hover:text-emerald-400 border border-border/50 hover:border-emerald-500/30 rounded-xl transition-all text-sm font-medium"
                                        >
                                            {opt}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ) : isGenerating ? (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center h-full py-20 space-y-5">
                            <div className="relative">
                                <div className="w-16 h-16 rounded-full border-4 border-emerald-500/20 border-t-emerald-500 animate-spin" />
                                <Sparkles className="w-6 h-6 text-emerald-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                            </div>
                            <div className="text-center space-y-1">
                                <h4 className="font-bold text-lg">Gerando Inteligência Visual...</h4>
                                <p className="text-sm font-medium text-muted-foreground animate-pulse">Cruzando dados de retenção e formatos para o seu ICP.</p>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-4 pt-2">
                            <div className="flex items-center gap-2 text-emerald-500 bg-emerald-500/10 px-4 py-2 rounded-xl font-semibold mb-4 w-fit border border-emerald-500/20">
                                <CheckCircle2 className="w-5 h-5" />
                                {getDynamicScripts().length} Roteiros Estratégicos Gerados
                            </div>

                            {getDynamicScripts().map((script) => (
                                <ScriptCard key={script.id} script={script} copied={copiedScript === script.id} onCopy={handleCopy} />
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>

            </div>

            {/* Footer Input Falso */}
            <div className="p-4 border-t border-border/50 bg-card/80 backdrop-blur-md">
                <div className="w-full bg-background border border-border/60 rounded-full px-5 py-3 flex items-center justify-between shadow-inner">
                    <span className="text-sm text-muted-foreground/60 font-medium">A IA está conduzindo o onboarding...</span>
                    <button className="w-8 h-8 bg-muted rounded-full flex items-center justify-center opacity-50 cursor-not-allowed">
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    )
}

function ScriptCard({ script, copied, onCopy }: { script: any, copied: boolean, onCopy: (id: number, text: string) => void }) {
    const [isOpen, setIsOpen] = useState(false);

    const fullText = `Título: ${script.title}\n\nHook (0-3s): ${script.hook}\n\nCorpo/Retenção: ${script.body}`;

    return (
        <div className="bg-card border border-border/50 rounded-2xl overflow-hidden hover:border-emerald-500/40 transition-colors">
            <div
                className="p-4 cursor-pointer flex flex-col gap-3"
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="flex items-center justify-between">
                    <div className={`flex items-center gap-2 text-xs font-bold px-2.5 py-1 rounded-md ${script.type.includes("Carrossel") ? 'bg-rose-500/10 text-rose-500' : 'bg-blue-500/10 text-blue-500'}`}>
                        {script.icon} {script.type}
                    </div>
                    <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-300 ${isOpen ? "rotate-180 text-emerald-500" : ""}`} />
                </div>

                <div>
                    <h4 className="font-heading font-bold text-base mb-1.5 leading-tight">{script.title}</h4>
                    <p className="text-sm text-muted-foreground line-clamp-1">{script.hook}</p>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="p-4 pt-0 border-t border-border/50 mt-2 bg-muted/10 space-y-4">
                            <div className="mt-4">
                                <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest block mb-1">Gancho Mestre (0-3 seg)</span>
                                <p className="text-sm bg-black/40 p-3 rounded-xl border border-border/50 text-foreground/90 leading-relaxed font-medium italic">
                                    "{script.hook}"
                                </p>
                            </div>

                            <div>
                                <span className="text-xs font-bold text-blue-400 uppercase tracking-widest block mb-1">Corpo / Retenção</span>
                                <p className="text-sm bg-card p-3 rounded-xl border border-border/50 text-muted-foreground leading-relaxed">
                                    {script.body}
                                </p>
                            </div>

                            <button
                                onClick={(e) => { e.stopPropagation(); onCopy(script.id, fullText); }}
                                className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-medium text-sm transition-all border ${copied ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-muted hover:bg-muted/80 border-transparent text-foreground'}`}
                            >
                                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                {copied ? 'Copiado para a área de transferência!' : 'Copiar Roteiro Completo'}
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

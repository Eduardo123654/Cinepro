"use client";

import { Save, Share, Plus, Trash2, LayoutTemplate, FileText, Image as ImageIcon, Upload, MessageSquare, ExternalLink, X, ChevronDown, ChevronRight, Play, Camera, MonitorPlay, Aperture, Video, Mic, Settings, CheckCircle2, Sparkles, Calendar, GripVertical, RefreshCw, Copy, Archive, Inbox, LayoutDashboard } from "lucide-react";
import localforage from 'localforage';
import Link from "next/link";
import { useState, useEffect, useRef, memo, useCallback, useMemo } from "react";
import { createClient } from '@/lib/supabase/client';
import { motion, AnimatePresence } from "framer-motion";

// Dnd-kit imports
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';


const SectionAccordion = memo(function SectionAccordion({ title, children, defaultOpen = false }: { title: string, children: React.ReactNode, defaultOpen?: boolean }) {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    return (
        <div className="border border-border/50 rounded-xl overflow-hidden bg-background mb-4 transition-all">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-4 bg-muted/20 hover:bg-muted/40 font-semibold"
            >
                {title}
                {isOpen ? <ChevronDown className="w-4 h-4 text-muted-foreground" /> : <ChevronRight className="w-4 h-4 text-muted-foreground" />}
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                        <div className="p-4 space-y-4">
                            {children}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
});

// Componente Sortable Item para o Processo de Produção
const SortableProcessItem = memo(function SortableProcessItem({ step, index, updateProcessStep, removeProcessStep }: any) {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: step.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 50 : 1,
        opacity: isDragging ? 0.9 : 1,
    };

    return (
        <div ref={setNodeRef} style={style} className={`p-4 border border-border/50 rounded-lg mb-3 bg-muted/5 relative group transition-colors ${isDragging ? 'shadow-xl border-amber-500/50 bg-muted/10' : ''}`}>
            {/* Drag Handle */}
            <div
                {...attributes}
                {...listeners}
                className="absolute left-2 top-1/2 -translate-y-1/2 p-2 text-muted-foreground hover:text-amber-500 cursor-grab active:cursor-grabbing opacity-30 group-hover:opacity-100 transition-opacity"
                title="Arraste para reordenar"
            >
                <GripVertical className="w-4 h-4" />
            </div>

            <div className="pl-8">
                <button
                    onClick={() => removeProcessStep(index)}
                    className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center bg-red-500/20 text-red-500 rounded-md hover:bg-red-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100"
                    title="Remover Etapa"
                >
                    <X className="w-3 h-3" />
                </button>
                <h4 className="text-xs font-bold text-amber-500 uppercase mb-2">Etapa {String(index + 1).padStart(2, '0')}</h4>

                <div className="space-y-3">
                    <div>
                        <input type="text" value={step.title} onChange={e => updateProcessStep(index, { title: e.target.value })} className="w-full bg-background border border-border/50 rounded-lg px-3 py-1.5 text-sm font-semibold focus:border-amber-500" placeholder="Ex: Roteirização" />
                    </div>
                    <div>
                        <textarea rows={2} value={step.desc} onChange={e => updateProcessStep(index, { desc: e.target.value })} className="w-full bg-background border border-border/50 rounded-lg px-3 py-1.5 text-sm focus:border-amber-500" placeholder="Descrição desta etapa" />
                    </div>
                </div>
            </div>
        </div>
    );
});

// Componente Sortable Item para a Estrutura Técnica
const SortableTechnicalItem = memo(function SortableTechnicalItem({ step, index, updateTechnicalStep, removeTechnicalStep }: any) {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: step.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 50 : 1,
        opacity: isDragging ? 0.8 : 1,
    };

    return (
        <div ref={setNodeRef} style={style} className={`p-4 border border-border/30 rounded-lg mb-3 bg-muted/10 relative group ${isDragging ? 'shadow-xl border-amber-500/50' : ''}`}>
            {/* Drag Handle */}
            <div
                {...attributes}
                {...listeners}
                className="absolute left-2 top-1/2 -translate-y-1/2 p-2 text-muted-foreground hover:text-amber-500 cursor-grab active:cursor-grabbing opacity-50 group-hover:opacity-100 transition-opacity"
            >
                <GripVertical className="w-4 h-4" />
            </div>

            <div className="pl-8">
                <button
                    onClick={() => removeTechnicalStep(index)}
                    className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center bg-red-500/20 text-red-500 rounded-md hover:bg-red-500 hover:text-white transition-colors"
                    title="Remover Item"
                >
                    <X className="w-3 h-3" />
                </button>
                <h4 className="text-xs font-bold text-amber-500 uppercase mb-2">Equipamento</h4>
                <input type="text" value={step.title} onChange={e => updateTechnicalStep(index, { title: e.target.value })} className="w-full mb-2 bg-background border border-border/50 rounded-lg px-3 py-1.5 text-sm font-semibold focus:border-amber-500" placeholder="Ex: 6 Câmeras Fixas" />
                <textarea rows={2} value={step.desc} onChange={e => updateTechnicalStep(index, { desc: e.target.value })} className="w-full bg-background border border-border/50 rounded-lg px-3 py-1.5 text-sm focus:border-amber-500" placeholder="Descrição da funcionalidade" />
            </div>
        </div>
    );
});

// Drag & Drop Component para Produtos (Entregáveis, barra lateral Dashboard)
const SortableDeliverableItem = memo(function SortableDeliverableItem(props: any) {
    const { id, item, index, updateDeliverableActive, removeDeliverable, handleFileUpload, deliverableImageInputRef, setActiveDeliverableUploadId, activeDeliverableUploadId } = props;
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 10 : 1,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={`bg-background border border-border/50 rounded-xl p-4 relative group hover:border-border transition-colors ${isDragging ? 'shadow-2xl border-emerald-500/50 scale-[1.02]' : ''}`}
        >
            <div
                {...attributes}
                {...listeners}
                className="absolute top-2 left-2 p-1 text-muted-foreground hover:text-emerald-500 cursor-grab active:cursor-grabbing rounded flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10"
                title="Arraste para reordenar"
            >
                <GripVertical className="w-4 h-4" />
            </div>

            <button
                onClick={(e) => { e.stopPropagation(); removeDeliverable(item.id); }}
                className="absolute top-2 right-2 p-1 text-muted-foreground hover:bg-rose-500/20 hover:text-rose-500 rounded flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100 z-10"
            >
                <Trash2 className="w-3.5 h-3.5" />
            </button>

            <div className="space-y-3 pt-4">
                <input type="text" value={item.title} onChange={e => updateDeliverableActive(index, { title: e.target.value })} className="w-full bg-transparent border-b border-border/50 px-1 py-1 text-sm font-bold text-emerald-400 focus:outline-none" placeholder="Qual o Produto?" />

                <div>
                    <label className="text-[10px] uppercase text-muted-foreground font-semibold px-1">Resumo Curto</label>
                    <input type="text" value={item.desc} onChange={e => updateDeliverableActive(index, { desc: e.target.value })} className="w-full bg-muted/20 border border-border/50 rounded-lg px-2 py-1.5 text-xs text-foreground/80 focus:border-amber-500" placeholder="Ex: Registro cinematográfico..." />
                </div>

                <div>
                    <label className="text-[10px] uppercase text-muted-foreground font-semibold px-1">Benefícios Detalhados</label>
                    <textarea rows={3} value={item.detailedDesc} onChange={e => updateDeliverableActive(index, { detailedDesc: e.target.value })} className="w-full bg-muted/20 border border-border/50 rounded-lg px-2 py-1.5 text-xs text-foreground/80 focus:border-amber-500 resize-none font-mono" placeholder="• Item 1\n• Item 2" />
                </div>

                <div className="flex gap-2">
                    <div className="flex-1 relative">
                        <input type="text" value={item.img} onChange={e => updateDeliverableActive(index, { img: e.target.value })} className="w-full bg-muted/30 border border-border/50 rounded-lg pl-8 pr-2 py-2 text-xs focus:border-amber-500 text-ellipsis" placeholder="URL Imagem" />
                        <ImageIcon className="w-3.5 h-3.5 text-muted-foreground absolute left-2.5 top-2.5" />
                    </div>
                    <button onClick={(e) => { e.stopPropagation(); setActiveDeliverableUploadId(item.id); deliverableImageInputRef.current?.click(); }} className="px-3 bg-muted border border-border/50 rounded-lg text-xs font-medium"><Upload className="w-3.5 h-3.5" /></button>
                </div>

                <div className="flex items-center justify-end pt-2 border-t border-border/20">
                    <input type="text" value={item.value} onChange={e => updateDeliverableActive(index, { value: e.target.value })} className="w-28 bg-muted/30 border border-border/50 rounded-md px-2 py-1 text-sm font-mono text-emerald-400 font-bold text-center" placeholder="Valor" />
                </div>
            </div>
        </div>
    );
});

const DashboardLoading = memo(function DashboardLoading({ progress, message }: { progress: number, message: string }) {
    return (
        <div className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center p-6 outline-none select-none">
            {/* Background Decorativo */}
            <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/10 rounded-full blur-[120px]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[100px]" />
            </div>

            <div className="relative w-full max-w-md flex flex-col items-center">
                {/* Logo e Ícone Central */}
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="mb-12 relative"
                >
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        className="p-8 rounded-full border-2 border-dashed border-amber-500/20 relative"
                    >
                        <Aperture className="w-16 h-16 text-amber-500" />
                    </motion.div>
                    <div className="absolute -inset-4 bg-amber-500/5 blur-2xl rounded-full -z-10" />
                </motion.div>

                <div className="text-center space-y-2 mb-10">
                    <h1 className="text-2xl font-bold tracking-[0.2em] text-white uppercase font-heading">CineSaaS</h1>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-[0.3em] font-mono">Video Production Software v2.5</p>
                </div>

                {/* Progress Bar Container */}
                <div className="w-full space-y-4">
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden relative border border-white/10 p-[1px]">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            className="h-full bg-gradient-to-r from-amber-500 via-emerald-500 to-amber-500 bg-[length:200%_auto] rounded-full shadow-[0_0_15px_rgba(245,158,11,0.5)]"
                        />
                    </div>

                    <div className="flex justify-between items-center px-1">
                        <motion.span
                            key={message}
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-[9px] font-mono text-amber-500/80 uppercase tracking-widest"
                        >
                            {message}...
                        </motion.span>
                        <span className="text-[9px] font-mono text-white/40">{Math.round(progress)}%</span>
                    </div>
                </div>

                {/* Footer Decorativo estilo game */}
                <div className="mt-20 flex gap-8 items-center opacity-30">
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[8px] font-mono text-white tracking-widest uppercase">System Online</span>
                    </div>
                    <div className="h-px w-8 bg-white/20" />
                    <div className="flex items-center gap-2">
                        <MonitorPlay className="w-3 h-3 text-white" />
                        <span className="text-[8px] font-mono text-white tracking-widest uppercase">Buffer Ready</span>
                    </div>
                </div>
            </div>
        </div>
    );
});

export default function ProposalsDashboardPage() {
    const [isSaving, setIsSaving] = useState(false);
    const [loadingProgress, setLoadingProgress] = useState(0);
    const [loadingMessage, setLoadingMessage] = useState("Iniciando Módulos");

    type Deliverable = { id: number, title: string, value: string, desc: string, detailedDesc: string, img: string };
    type ProcessStep = { id: number, title: string, desc: string };
    type ScheduleEvent = { id: string, date: string, endDate?: string, title: string, desc: string, color: string };
    type ProposalConfig = {
        heroImage?: string;
        heroLogo?: string;
        // ... all string mostly ... keep any, we'll just bypass the type strictness to save time.
    };

    type Proposal = {
        id: string;
        name: string;
        config: any; // archived ficará aqui dentro para evitar alteração de schema
        deliverables: any[];
        createdAt?: string;
    };

    const defaultProposalConfig = {
        clientName: "Hugo & Guilherme",
        heroLogo: "",
        loadingLogo: "",
        loadingText: "Iniciando Experiência",
        proposalPassword: "",
        projectTitle: "HUGO & GUILHERME 360°\nO Festival Que Vai Redefinir Goiânia",
        heroSubtitle: "Uma experiência audiovisual imersiva com palco central, cobertura total da arena e narrativa cinematográfica pensada para transformar público em protagonista.",
        heroPositioning: "Mais que um show. Um espetáculo gravado para entrar para a história.",

        conceptTitle: "O Conceito",
        conceptP1: "Narrativa construída a partir da energia do palco 360°, onde o público e os artistas co-existem na mesma frequência.",
        conceptP2: "Diferencial técnico: captação circular, múltiplos ângulos, narrativa dinâmica e estética premium hollywoodiana.",
        conceptP3: "O público deixa de ser plateia e vira parte da narrativa do show a todo segundo da gravação.",
        conceptP4: "O projeto atua como marco na carreira, consolidando uma nova fase de conexão profunda com os fãs.",

        processSteps: [
            { id: 1, title: "Pré-Produção", desc: "Planejamento estratégico do palco 360°, estudo técnico da arena, posicionamento de câmeras, definição de narrativa e logística de captação." },
            { id: 2, title: "Estrutura Técnica", desc: "Montagem de praticáveis, passarela, elevador central, áreas técnicas e revestimentos que garantem estética e segurança." },
            { id: 3, title: "Captação", desc: "Integração de múltiplas câmeras, drones, gruas e trilhos, garantindo fluidez e cobertura completa da experiência." },
            { id: 4, title: "Pós-Produção", desc: "Edição narrativa, color grading, sound design, mixagem e finalização para distribuição multiplataforma." }
        ],

        technicalSteps: [
            { id: 1, title: "6 Câmeras Fixas", desc: "Posicionadas estrategicamente para garantir estabilidade e planos consistentes da performance." },
            { id: 2, title: "4 Câmeras Dedicadas à Banda", desc: "Captação de closes, expressões e interação entre os músicos." },
            { id: 3, title: "10 Câmeras Distribuídas na Arena", desc: "Registro da energia do público e cobertura periférica do palco." },
            { id: 4, title: "3 Câmeras Aéreas (Drone + FPV)", desc: "Movimentos amplos que revelam escala e grandiosidade." },
            { id: 5, title: "2 Gruas", desc: "Movimentos suaves e imersivos do palco para a arena." },
            { id: 6, title: "2 Trilhos", desc: "Travellings laterais contínuos que acompanham a performance." }
        ],
        technicalImage: "",
        cameraMapImage: "", // Old field, will be migrated
        cameraMapImages: [], // New field
        scheduleMonths: [`${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`],
        scheduleEvents: [
            { id: "1", date: `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-10`, endDate: "", title: "Visita Técnica", desc: "Alinhamento com a equipe de luz e palco na arena.", color: "bg-blue-500" },
            { id: "2", date: `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-15`, endDate: "", title: "Setup e Ensaios", desc: "Montagem da estrutura e passagem de som.", color: "bg-amber-500" },
            { id: "3", date: `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-16`, endDate: "", title: "Gravação", desc: "Sinal Verde! 5 horas ininterruptas.", color: "bg-rose-500" },
            { id: "4", date: `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-25`, endDate: "", title: "Entrega Final", desc: "Corte final enviado.", color: "bg-emerald-500" }
        ],

        investmentTitle: "Investimento do Projeto",
        investmentText: "Este projeto foi estruturado para entregar máxima qualidade técnica e impacto artístico, garantindo material audiovisual à altura da dimensão do festival.",
        totalInvestment: "32.000,00",
        validityText: "Proposta válida por 15 dias.",
        investmentBackground: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=2070",

        closingTitle: "Esperamos fazer parte dessa história.",
        closingText: "Estamos confiantes de que juntos podemos criar algo memorável, capaz de marcar não apenas Goiânia, mas a trajetória da dupla.\n\nEste projeto não é apenas uma gravação.\nÉ um capítulo da história de Hugo & Guilherme.",

        heroImage: "https://images.unsplash.com/photo-1501281668745-f7f5792203bba?q=80&w=2070",
        projectDesc: "", // fallback
        template: "default",
        mapImage: "https://images.unsplash.com/photo-1540039155733-6761b54cb118",
        mapHotspots: [
            { id: 'm', x: 20, y: 30, title: 'M', desc: 'Matrix Central', icon: 'M' },
            { id: 'a', x: 40, y: 50, title: 'A', desc: 'Alquimia', icon: 'A' },
            { id: 't', x: 60, y: 30, title: 'T', desc: 'Tecnologia', icon: 'T' },
            { id: 'r', x: 80, y: 60, title: 'R', desc: 'Regeneração', icon: 'R' },
            { id: 'i', x: 30, y: 70, title: 'I', desc: 'Integração', icon: 'I' },
            { id: 'x', x: 70, y: 80, title: 'X', desc: 'Xperience', icon: 'X' },
        ] as { id: string, x: number, y: number, title: string, desc: string, icon: string }[],
        matrixDistricts: {
            M: {
                title: "MATRIX CENTRAL",
                slides: [
                    "Sua marca no centro das atenções.",
                    "Conexão emocional instantânea.",
                    "Narrativa cinematográfica 360°.",
                    "Onde o público vira protagonista.",
                    "Tecnologia que redefine limites.",
                    "Impacto visual inesquecível.",
                    "A nova era do entretenimento.",
                    "Sincronia perfeita e inovação.",
                    "Transformando eventos em lendas.",
                    "Sua visão, nossa execução.",
                    "Engajamento que gera resultados.",
                    "Matrix: O futuro é agora."
                ],
                bgImage: ""
            },
            A: { title: "ALQUIMIA", content: "A arte de transformar conceitos abstratos em registros visuais de valor inestimável. Nossa alquimia une técnica e emoção.", bgImage: "" },
            T: { title: "TECNOLOGIA", content: "Equipamentos de última geração e fluxos de trabalho otimizados para garantir a mais alta fidelidade técnica em cada frame.", bgImage: "" },
            R: { title: "REGENERAÇÃO", content: "Ciclos criativos que se renovam. Otimizamos recursos para criar um impacto positivo e duradouro através da imagem.", bgImage: "" },
            I: { title: "INTEGRAÇÃO", content: "Todos os elementos do festival em perfeita harmonia. Som, luz e público captados em uma única sintonia orgânica.", bgImage: "" },
            X: { title: "XPERIENCE", content: "Não entregamos apenas vídeos. Entregamos a sensação de estar lá novamente. Uma experiência multissensorial completa.", bgImage: "" }
        }
    };

    const defaultDeliverables = [
        { id: 1, title: "Filme Oficial do Festival", value: "R$ 18.000", desc: "Registro cinematográfico completo do espetáculo.", detailedDesc: "• Narrativa construída a partir da energia do palco 360°\n• Alternância entre performance e emoção do público\n• Color grading cinematográfico\n• Mixagem e master final para plataformas digitais", img: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070&auto=format&fit=crop" },
        { id: 2, title: "Aftermovie Premium", value: "R$ 6.000", desc: "Versão emocional e impactante para lançamento digital.", detailedDesc: "• Ritmo dinâmico\n• Recortes estratégicos\n• Impacto para redes sociais\n• Alto potencial viral", img: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=1974&auto=format&fit=crop" },
        { id: 3, title: "Captação Multicam Integral", value: "R$ 5.000", desc: "Registro completo e sincronizado.", detailedDesc: "• Registro completo e sincronizado\n• Segurança de material bruto\n• Arquivo histórico da performance", img: "https://images.unsplash.com/photo-1493225457124-a1a2a5f0f4cd?q=80&w=2070&auto=format&fit=crop" },
        { id: 4, title: "Conteúdo Vertical (Reels/TikTok)", value: "R$ 3.000", desc: "Pílulas curtas e drops de conteúdo virais.", detailedDesc: "• Reels e Shorts\n• TikTok\n• Stories\n• Estratégia de distribuição engajada", img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1974&auto=format&fit=crop" }
    ];

    const [proposals, setProposals] = useState<Proposal[]>([]);
    const [activeProposalId, setActiveProposalId] = useState<string>('');
    const [mounted, setMounted] = useState(false);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
    const [showArchived, setShowArchived] = useState(false);

    const filteredProposals = proposals.filter(p => !!p.config?.archived === showArchived);
    const activeProposal = proposals.find(p => p.id === activeProposalId) || null;

    const heroImageInputRef = useRef<HTMLInputElement>(null);
    const heroLogoInputRef = useRef<HTMLInputElement>(null);
    const loadingLogoInputRef = useRef<HTMLInputElement>(null);
    const technicalImageInputRef = useRef<HTMLInputElement>(null);
    const cameraMapImageInputRef = useRef<HTMLInputElement>(null); // Ref for the new multiple image input
    const mapImageInputRef = useRef<HTMLInputElement>(null);
    const investmentBgInputRef = useRef<HTMLInputElement>(null);
    const deliverableImageInputRef = useRef<HTMLInputElement>(null);
    const [activeDeliverableUploadId, setActiveDeliverableUploadId] = useState<number | null>(null);

    useEffect(() => {
        const loadData = async () => {
            setLoadingProgress(10);
            setLoadingMessage("Conectando ao Supabase");

            let dbProposals: any = [];
            let activeId: any = null;
            let savedProposals: any = [];

            try {
                const supabase = createClient();
                const { data, error } = await supabase.from('proposals').select('*');
                setLoadingProgress(30);
                if (!error && data) {
                    dbProposals = data;
                } else if (error) {
                    console.error("Erro ao buscar propostas do Supabase:", error);
                }
            } catch (err) {
                console.error("Falha na conexão com Supabase", err);
            }

            setLoadingMessage("Lendo Cache Local");
            setLoadingProgress(45);
            try {
                activeId = await localforage.getItem('cinesaas_active_proposal_id');
                savedProposals = await localforage.getItem('cinesaas_proposals_list');
            } catch (err) {
                console.error("Erro ao ler dados locais:", err);
            }

            setLoadingMessage("Processando Ativos");
            setLoadingProgress(60);
            try {
                // Merge Verdadeiro Data
                const localArgs = (savedProposals && Array.isArray(savedProposals)) ? savedProposals : [];
                const remoteArgs = (dbProposals && Array.isArray(dbProposals)) ? dbProposals : [];
                const mergedDbLocal = [...localArgs, ...remoteArgs];

                if (mergedDbLocal.length > 0) {
                    setLoadingMessage("Otimizando Renderização");
                    const migrated = mergedDbLocal.map((p: any, idx: number) => {
                        const safeConfig = p?.config || {};
                        const safeDeliverables = p?.deliverables || [];
                        // Simula carga gradual pra animação
                        if (idx % 2 === 0) setLoadingProgress(v => Math.min(v + 2, 85));

                        return {
                            ...p,
                            id: (p?.id && String(p.id).length >= 20) ? p.id : crypto.randomUUID(),
                            config: {
                                ...defaultProposalConfig,
                                ...safeConfig,
                                archived: !!p.archived || !!safeConfig.archived,
                                template: safeConfig.template || "default",
                                mapImage: safeConfig.mapImage || "",
                                mapHotspots: Array.isArray(safeConfig.mapHotspots) ? safeConfig.mapHotspots : [],
                                scheduleMonths: safeConfig.scheduleMonths || (safeConfig.scheduleMonth ? [safeConfig.scheduleMonth] : defaultProposalConfig.scheduleMonths),
                                cameraMapImages: safeConfig.cameraMapImages || (safeConfig.cameraMapImage ? [safeConfig.cameraMapImage] : []),
                                cameraMapImage: ""
                            },
                            deliverables: Array.isArray(safeDeliverables) ? safeDeliverables.map((d: any) => ({ ...d, detailedDesc: d.detailedDesc || "" })) : []
                        };
                    });

                    const uniqueMap = new Map();
                    migrated.forEach(item => {
                        if (item && item.id) uniqueMap.set(String(item.id), item);
                    });
                    const uniqueProposals = Array.from(uniqueMap.values());

                    setProposals(uniqueProposals);
                    setActiveProposalId(uniqueProposals.some((m: any) => m.id === activeId) ? activeId : uniqueProposals[0].id);

                    await localforage.setItem('cinesaas_proposals_list', uniqueProposals);
                } else {
                    createNewProposal();
                }

                setLoadingMessage("Finalizando Interface");
                setLoadingProgress(100);
                // Pequeno delay para o usuário ver o 100%
                setTimeout(() => setMounted(true), 600);

            } catch (err) {
                console.error("Erro ao processar as propostas:", err);
                setProposals([]);
                createNewProposal();
                setMounted(true);
            }
        };

        loadData();
    }, []);

    const createNewProposal = () => {
        const newId = crypto.randomUUID();
        const newProposal: Proposal = {
            id: newId,
            name: `Nova Proposta ${proposals.length + 1}`,
            config: defaultProposalConfig,
            deliverables: [...defaultDeliverables],
            createdAt: new Date().toISOString()
        };
        setProposals([...proposals, newProposal]);
        setActiveProposalId(newId);
    };

    const duplicateCurrentProposal = async () => {
        if (!activeProposalId) return;

        const currentProposal = proposals.find(p => p.id === activeProposalId);
        if (!currentProposal) return;

        setSaveStatus('saving');
        const newId = crypto.randomUUID();
        // Cópia profunda (Deep Clone) para evitar referência cruzada nos arrays (Deliverables, Câmeras)
        const deepClonedProposal: Proposal = JSON.parse(JSON.stringify(currentProposal));

        deepClonedProposal.id = newId;
        deepClonedProposal.name = `${currentProposal.name} (Cópia)`;
        deepClonedProposal.createdAt = new Date().toISOString();

        const updatedProposals = [...proposals, deepClonedProposal];

        try {
            const supabase = createClient();
            // Prepara apenas os campos necessários para o banco
            const toSave = {
                id: newId,
                name: deepClonedProposal.name,
                config: deepClonedProposal.config,
                deliverables: deepClonedProposal.deliverables
            };

            const { error } = await supabase.from('proposals').insert(toSave);

            if (error) throw error;

            // Se salvou no banco, atualiza o estado local
            setProposals(updatedProposals);
            setActiveProposalId(newId);

            await localforage.setItem('cinesaas_active_proposal_id', newId);
            await localforage.setItem('cinesaas_proposals_list', updatedProposals).catch(() => { });

            setSaveStatus('saved');
            setTimeout(() => setSaveStatus('idle'), 3000);
        } catch (e: any) {
            console.error("Erro ao duplicar proposta:", e);
            setSaveStatus('error');
            alert(`Erro ao duplicar: ${e.message || 'Falha na comunicação com o banco'}`);
            setTimeout(() => setSaveStatus('idle'), 3000);
        }
    };

    const toggleArchiveProposal = async (id: string) => {
        const updatedProposals = proposals.map(p =>
            p.id === id ? { ...p, config: { ...p.config, archived: !p.config?.archived } } : p
        );

        setProposals(updatedProposals);

        // Se arquivou a ativa, muda para a próxima disponível (ou nenhuma)
        if (id === activeProposalId) {
            const nextActive = updatedProposals.find(p => !!p.config?.archived === showArchived);
            if (nextActive) setActiveProposalId(nextActive.id);
        }

        // Persiste
        try {
            const supabase = createClient();
            const proposal = updatedProposals.find(p => p.id === id);
            if (proposal) {
                await supabase.from('proposals').upsert({
                    id: proposal.id,
                    name: proposal.name,
                    config: proposal.config,
                    deliverables: proposal.deliverables
                });
            }
            await localforage.setItem('cinesaas_proposals_list', updatedProposals);
        } catch (e) {
            console.error("Erro ao arquivar:", e);
        }
    };

    const deleteProposal = (id: string) => {
        if (proposals.length === 1) return alert("Você precisa ter pelo menos uma proposta ativa.");
        if (confirm("Tem certeza que deseja apagar essa proposta?")) {
            const filtered = proposals.filter(p => p.id !== id);
            setProposals(filtered);
            if (activeProposalId === id) {
                setActiveProposalId(filtered[0].id);
            }
        }
    };

    const copyLinkToClipboard = () => {
        if (!activeProposalId) return;
        const url = `${window.location.origin}/proposal/${activeProposalId}`;
        navigator.clipboard.writeText(url);
        alert("Link copiado para a área de transferência! Envie para o seu cliente.");
    };

    const autoSaveToDB = async (currentProposals: Proposal[]) => {
        try {
            const supabase = createClient();
            const validProposals = currentProposals.map(p => ({
                ...p,
                id: String(p.id).length < 20 ? crypto.randomUUID() : String(p.id)
            }));

            let newActiveId = String(activeProposalId);
            if (newActiveId.length < 20 && validProposals.length > 0) {
                newActiveId = validProposals[0].id;
                setActiveProposalId(newActiveId);
            }

            const toSave = validProposals.map(p => ({
                id: p.id,
                name: p.name,
                config: p.config,
                deliverables: p.deliverables
            }));

            const { error } = await supabase.from('proposals').upsert(toSave);

            if (error) {
                console.error("Supabase Raw Error during auto-save:", error);
                throw new Error("Erro do Supabase durante auto-save: " + error.message);
            }

            await localforage.setItem('cinesaas_active_proposal_id', newActiveId);
            await localforage.setItem('cinesaas_proposals_list', toSave).catch(() => { });

        } catch (error: any) {
            console.error("Auto-save Error:", error);
        }
    };

    // --- SISTEMA DE AUTO-SAVE COM DEBOUNCE (FIX STUTTERING) ---
    useEffect(() => {
        if (!activeProposalId || proposals.length === 0) return;

        const timer = setTimeout(() => {
            // Salva no LocalForage imediatamente (mais rápido)
            localforage.setItem('cinesaas_proposals_list', proposals).catch(() => { });
            localforage.setItem('cinesaas_active_proposal_id', activeProposalId).catch(() => { });

            // Salva no Supabase em segundo plano
            autoSaveToDB(proposals);
        }, 1500); // 1.5 segundos de debounce para não travar a digitação

        return () => clearTimeout(timer);
    }, [proposals, activeProposalId]);

    const handleSave = async () => {
        setSaveStatus('saving');
        try {
            const supabase = createClient();

            // Precisamos garantir que TODOS os IDs sejam UUIDs válidos.
            const validProposals = proposals.map(p => ({
                ...p,
                id: String(p.id).length < 20 ? crypto.randomUUID() : String(p.id)
            }));

            // Identifica qual será o novo ID ativo para não ter problema de closure
            let newActiveId = String(activeProposalId);
            if (newActiveId.length < 20 && validProposals.length > 0) {
                newActiveId = validProposals[0].id;
                setActiveProposalId(newActiveId);
            }
            // Atualiza o estado visual
            setProposals(validProposals);

            // Upsert records ao Supabase
            const toSave = validProposals.map(p => ({
                id: p.id,
                name: p.name,
                config: p.config,
                deliverables: p.deliverables
            }));

            const { error } = await supabase.from('proposals').upsert(toSave);

            if (error) {
                console.error("Supabase Raw Error:", error);
                throw new Error("Erro do Supabase: " + error.message);
            }

            // Apenas salva a prop ativa no localforage para lembrar depois
            await localforage.setItem('cinesaas_active_proposal_id', newActiveId);
            await localforage.setItem('cinesaas_proposals_list', toSave).catch(() => { });

            setSaveStatus('saved');
            setTimeout(() => setSaveStatus('idle'), 3000);

        } catch (error: any) {
            console.error("Storage Error completo:", error);
            setSaveStatus('error');
            alert(`Erro ao salvar! Detalhe: ${error.message || error} `);
            setTimeout(() => setSaveStatus('idle'), 3000);
        }
    };

    const forceSyncFromCloud = async () => {
        try {
            if (!confirm("Isso vai excluir o rascunho atual e forçar o download de todas as propostas salvas na nuvem. Confirmar recuperação oficial?")) return;

            setSaveStatus('saving');
            const supabase = createClient();
            const { data, error } = await supabase.from('proposals').select('*');

            if (error) {
                alert("Erro ao buscar da nuvem: " + error.message);
                setSaveStatus('error');
                setTimeout(() => setSaveStatus('idle'), 3000);
                return;
            }

            if (data && data.length > 0) {
                const migrated = data.map((p: any) => {
                    const safeConfig = p?.config || {};
                    const safeDeliverables = p?.deliverables || [];
                    const mergedConfig = {
                        ...defaultProposalConfig,
                        ...safeConfig,
                        scheduleMonths: safeConfig.scheduleMonths || (safeConfig.scheduleMonth ? [safeConfig.scheduleMonth] : defaultProposalConfig.scheduleMonths),
                        cameraMapImages: safeConfig.cameraMapImages || (safeConfig.cameraMapImage ? [safeConfig.cameraMapImage] : []),
                        cameraMapImage: "",
                        archived: !!p.archived || !!safeConfig.archived
                    };

                    return {
                        ...p,
                        id: (p?.id && String(p.id).length >= 20) ? p.id : crypto.randomUUID(),
                        config: mergedConfig,
                        deliverables: Array.isArray(safeDeliverables) ? safeDeliverables.map((d: any) => ({ ...d, detailedDesc: d.detailedDesc || "" })) : []
                    };
                });

                setProposals(migrated);
                setActiveProposalId(migrated[0].id);
                // Força sobrescrever o cache corrompido ou bugado
                await localforage.setItem('cinesaas_proposals_list', migrated);
                await localforage.setItem('cinesaas_active_proposal_id', migrated[0].id);

                alert(`Sucesso supremo! Download forçado de ${migrated.length} propostas conclúido.`);
                setSaveStatus('saved');
            } else {
                alert("O banco de dados da nuvem retornou vazio. Nenhuma proposta processada.");
                setSaveStatus('idle');
            }
        } catch (err: any) {
            alert("Falha crítica ao tentar recuperar: " + err.message);
            setSaveStatus('error');
        }
        setTimeout(() => setSaveStatus('idle'), 3000);
    };

    const updateActiveConfig = useCallback((updates: any) => {
        setProposals(prev => prev.map(p => p.id === activeProposalId ? { ...p, config: { ...p.config, ...updates } } : p));
    }, [activeProposalId]);

    const addDeliverable = useCallback(() => {
        if (!activeProposal) return;
        const newDeliv = { id: Date.now(), title: "Novo Entregável", value: "R$ 0,00", desc: "Breve explicação", detailedDesc: "• Ponto forte 1\n• Ponto forte 2", img: "" };
        setProposals(prev => prev.map(p => p.id === activeProposalId ? { ...p, deliverables: [...p.deliverables, newDeliv] } : p));
    }, [activeProposal, activeProposalId]);

    const removeDeliverable = useCallback((id: number) => {
        if (!activeProposal) return;
        setProposals(prev => prev.map(p => p.id === activeProposalId ? { ...p, deliverables: p.deliverables.filter(d => d.id !== id) } : p));
    }, [activeProposal, activeProposalId]);

    const updateDeliverableActive = useCallback((index: number, updates: Partial<Deliverable>) => {
        if (!activeProposal) return;
        setProposals(prev => prev.map(p => {
            if (p.id === activeProposalId) {
                const newDeliverables = [...p.deliverables];
                newDeliverables[index] = { ...newDeliverables[index], ...updates };
                return { ...p, deliverables: newDeliverables };
            }
            return p;
        }));
    }, [activeProposal, activeProposalId]);

    const handleDeliverableDragEnd = (event: any) => {
        const { active, over } = event;
        if (active.id !== over?.id) {
            setProposals(proposals.map(p => {
                if (p.id === activeProposalId) {
                    const oldIndex = p.deliverables.findIndex((d: any) => d.id === active.id);
                    const newIndex = p.deliverables.findIndex((d: any) => d.id === over.id);
                    return { ...p, deliverables: arrayMove(p.deliverables, oldIndex, newIndex) };
                }
                return p;
            }));
        }
    };

    const addProcessStep = () => {
        if (!activeProposal) return;
        const newStep = { id: crypto.randomUUID(), title: "Nova Etapa", desc: "Descrição da etapa." };
        updateActiveConfig({ processSteps: [...(activeProposal.config.processSteps || []), newStep] });
    };

    const updateProcessStep = (index: number, updates: any) => {
        if (!activeProposal) return;
        const currentSteps = activeProposal.config.processSteps || [];
        const newSteps = [...currentSteps];
        if (!newSteps[index]) return;
        newSteps[index] = { ...newSteps[index], ...updates };
        updateActiveConfig({ processSteps: newSteps });
    };

    const removeProcessStep = (index: number) => {
        if (!activeProposal) return;
        const currentSteps = activeProposal.config.processSteps || [];
        const newSteps = currentSteps.filter((_: any, i: number) => i !== index);
        updateActiveConfig({ processSteps: newSteps });
    };

    const updateTechnicalStep = useCallback((index: number, updates: any) => {
        if (!activeProposal) return;
        setProposals(prev => prev.map(p => {
            if (p.id === activeProposalId) {
                const currentSteps = p.config.technicalSteps || [];
                const newSteps = [...currentSteps];
                if (!newSteps[index]) return p;
                newSteps[index] = { ...newSteps[index], ...updates };
                return { ...p, config: { ...p.config, technicalSteps: newSteps } };
            }
            return p;
        }));
    }, [activeProposal, activeProposalId]);

    const addTechnicalStep = () => {
        if (!activeProposal) return;
        const newSteps = [...(activeProposal.config.technicalSteps || [])];
        const newId = newSteps.length > 0 ? Math.max(...newSteps.map((s: any) => s.id)) + 1 : 1;
        newSteps.push({ id: newId, title: "Novo Item Técnico", desc: "Descrição da funcionalidade ou equipamento" });
        updateActiveConfig({ technicalSteps: newSteps });
    };

    const removeTechnicalStep = (index: number) => {
        if (!activeProposal) return;
        const newSteps = [...activeProposal.config.technicalSteps];
        newSteps.splice(index, 1);
        updateActiveConfig({ technicalSteps: newSteps });
    };

    // Sensores para DND
    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
        useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
    );

    const handleProcessDragEnd = (event: any) => {
        const { active, over } = event;
        if (!activeProposal || !over) return;

        if (active.id !== over.id) {
            const currentSteps = activeProposal.config.processSteps || [];
            const oldIndex = currentSteps.findIndex((i: any) => i.id === active.id);
            const newIndex = currentSteps.findIndex((i: any) => i.id === over.id);
            const newSteps = arrayMove([...currentSteps], oldIndex, newIndex);
            updateActiveConfig({ processSteps: newSteps });
        }
    };

    const handleTechnicalDragEnd = useCallback((event: any) => {
        const { active, over } = event;
        if (!activeProposal || !over) return;

        if (active.id !== over.id) {
            const currentSteps = activeProposal.config.technicalSteps || [];
            const oldIndex = currentSteps.findIndex((i: any) => i.id === active.id);
            const newIndex = currentSteps.findIndex((i: any) => i.id === over.id);
            const newSteps = arrayMove([...currentSteps], oldIndex, newIndex);
            updateActiveConfig({ technicalSteps: newSteps });
        }
    }, [activeProposal, updateActiveConfig]);

    const handleDeliverablesDragEnd = useCallback((event: any) => {
        const { active, over } = event;
        if (!activeProposal || !over) return;

        if (active.id !== over.id) {
            const oldIndex = activeProposal.deliverables.findIndex((i: any) => i.id === active.id);
            const newIndex = activeProposal.deliverables.findIndex((i: any) => i.id === over.id);
            const newDeliverables = arrayMove([...activeProposal.deliverables], oldIndex, newIndex);
            setProposals(prev => prev.map(p => p.id === activeProposalId ? { ...p, deliverables: newDeliverables } : p));
        }
    }, [activeProposal, activeProposalId]);

    // FUNÇÕES DO CALENDÁRIO COM MULTIPLOS MESES E END DATE
    const [eventEditor, setEventEditor] = useState<{ date: string, endDate: string, open: boolean, id?: string, title: string, color: string }>({ date: "", endDate: "", open: false, title: "", color: "bg-blue-500" });

    // Pega todos os dias do mês mapeando arrays preenchidas e vazias pro Grid 7 colunas
    const getDaysInMonth = (yearMonthStr: string) => {
        if (!yearMonthStr) return [];
        const [year, month] = yearMonthStr.split('-');
        const date = new Date(parseInt(year), parseInt(month) - 1, 1);
        const days = [];
        const firstDay = date.getDay();
        for (let i = 0; i < firstDay; i++) days.push(null);
        while (date.getMonth() === parseInt(month) - 1) {
            days.push(`${year}-${month}-${String(date.getDate()).padStart(2, '0')}`);
            date.setDate(date.getDate() + 1);
        }
        return days;
    };

    const isDateInRange = (queryDate: string, startDate: string, endDate?: string) => {
        if (!endDate) return queryDate === startDate;
        const qTime = new Date(queryDate).getTime();
        const sTime = new Date(startDate).getTime();
        const eTime = new Date(endDate).getTime();
        return qTime >= sTime && qTime <= eTime;
    };

    const addScheduleMonth = () => {
        if (!activeProposal) return;
        const currentMonths = activeProposal.config.scheduleMonths || [`${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`];
        // Descobre o próximo mês baseado no último
        const lastMonthStr = currentMonths[currentMonths.length - 1];
        const [year, month] = lastMonthStr.split('-');
        const nextDate = new Date(parseInt(year), parseInt(month), 1);
        const nextMonthStr = `${nextDate.getFullYear()}-${String(nextDate.getMonth() + 1).padStart(2, '0')}`;
        updateActiveConfig({ scheduleMonths: [...currentMonths, nextMonthStr] });
    };

    const removeScheduleMonth = (index: number) => {
        if (!activeProposal) return;
        const currentMonths = [...(activeProposal.config.scheduleMonths || [])];
        if (currentMonths.length > 1) {
            currentMonths.splice(index, 1);
            updateActiveConfig({ scheduleMonths: currentMonths });
        }
    };

    const updateScheduleMonth = (index: number, val: string) => {
        if (!activeProposal) return;
        const currentMonths = [...(activeProposal.config.scheduleMonths || [])];
        currentMonths[index] = val;
        updateActiveConfig({ scheduleMonths: currentMonths });
    };

    const handleSaveEvent = () => {
        if (!activeProposal || !eventEditor.title) return;
        const newEvents = [...(activeProposal.config.scheduleEvents || [])];

        const eventData = {
            id: eventEditor.id || crypto.randomUUID(),
            date: eventEditor.date,
            endDate: eventEditor.endDate,
            title: eventEditor.title,
            desc: "",
            color: eventEditor.color
        };

        if (eventEditor.id) {
            const index = newEvents.findIndex(s => s.id === eventEditor.id);
            if (index >= 0) newEvents[index] = eventData;
        } else {
            newEvents.push(eventData);
        }

        updateActiveConfig({ scheduleEvents: newEvents });
        setEventEditor({ ...eventEditor, open: false, id: undefined, title: "", endDate: "" });
    };

    const removeScheduleEvent = (id: string, e?: React.MouseEvent) => {
        if (e) e.stopPropagation();
        if (!activeProposal) return;
        updateActiveConfig({ scheduleEvents: (activeProposal.config.scheduleEvents || []).filter((s: ScheduleEvent) => s.id !== id) });
        setEventEditor({ ...eventEditor, open: false, id: undefined, title: "", endDate: "" });
    };

    // RENDERIZAÇÃO
    const handleFileUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Reset the input value right away so we can select the same file again if needed
        e.target.value = "";

        const formData = new FormData();
        formData.append("image", file);

        try {
            const response = await fetch(`https://api.imgbb.com/1/upload?key=0d452dd9e6fb025ba1da93fba7b1655b`, {
                method: "POST",
                body: formData,
            });
            const data = await response.json();
            if (data?.data?.url) {
                callback(data.data.url);
            } else {
                alert("Erro ao enviar imagem. Verifique o limite da API do ImgBB.");
            }
        } catch (error) {
            console.error("Falha ao subir pro ImgBB:", error);
            alert("Erro na conexão com ImgBB. Tente de novo.");
        }
    }, []);

    if (!mounted) return <DashboardLoading progress={loadingProgress} message={loadingMessage} />;

    return (
        <div className="max-w-7xl mx-auto space-y-8 mt-4 animate-in fade-in duration-700 pb-20 px-4">
            <header className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-heading font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-rose-500">Construtor de Propostas</h1>
                        <p className="text-muted-foreground mt-1 text-sm md:text-base">Mantenha múltiplas propostas comerciais pré-configuradas e prontas para disparo.</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 mt-4 md:mt-0">
                        <button
                            onClick={duplicateCurrentProposal}
                            className="flex items-center gap-2 px-4 py-2 bg-emerald-600/10 text-emerald-500 font-bold rounded-xl hover:bg-emerald-600/20 transition-all text-xs border border-emerald-500/20 shadow-sm active:scale-95"
                            title="Clonar esta proposta exata"
                        >
                            <Copy className="w-4 h-4" /> Duplicar
                        </button>

                        <button
                            onClick={handleSave}
                            disabled={saveStatus === 'saving'}
                            className={`flex items-center gap-2 px-5 py-2 text-white font-bold rounded-xl transition-all shadow-lg text-xs active:scale-95 ${saveStatus === 'saved' ? 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20' : saveStatus === 'error' ? 'bg-rose-600 hover:bg-rose-700 shadow-rose-500/20' : 'bg-gradient-to-r from-amber-500 to-rose-600 hover:opacity-90 shadow-amber-500/20'}`}
                        >
                            {saveStatus === 'saving' ? <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" /> : saveStatus === 'saved' ? <CheckCircle2 className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                            {saveStatus === 'saving' ? "Salvando..." : saveStatus === 'saved' ? "Salvo!" : saveStatus === 'error' ? "Erro!" : "Salvar Painel"}
                        </button>
                        <button onClick={copyLinkToClipboard} className="flex items-center gap-2 px-4 py-2 bg-foreground text-background font-bold rounded-xl hover:bg-foreground/90 transition-all text-xs active:scale-95">
                            <ExternalLink className="w-4 h-4" />
                            Copiar Link
                        </button>
                        <Link href={`/proposal/${activeProposalId}`} className="flex items-center gap-2 px-4 py-2 bg-muted text-foreground font-bold rounded-xl hover:bg-muted/80 transition-all text-xs active:scale-95" target="_blank">
                            <FileText className="w-4 h-4" />
                            Ver
                        </Link>
                    </div>
                </div>

                <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide border-b border-border/40">
                    <button
                        onClick={() => setShowArchived(!showArchived)}
                        className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl transition-all shrink-0 font-bold text-xs border-x border-t ${showArchived ? 'bg-amber-500/10 border-amber-500/30 text-amber-500' : 'bg-muted/10 border-transparent text-muted-foreground hover:bg-muted/20'}`}
                    >
                        {showArchived ? <Inbox className="w-3.5 h-3.5" /> : <Archive className="w-3.5 h-3.5" />}
                        {showArchived ? "Ver Ativas" : "Arquivadas"}
                    </button>

                    <div className="w-px h-6 bg-border/40 mx-1 shrink-0" />

                    {filteredProposals.map(p => (
                        <div key={p.id} className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl transition-colors shrink-0 group ${p.id === activeProposalId ? 'bg-card/60 border-t border-x border-border/50 text-amber-500 font-medium' : 'hover:bg-muted text-muted-foreground border-t border-x border-transparent'}`}>
                            <button onClick={() => setActiveProposalId(p.id)} className="flex items-center gap-2">
                                <LayoutTemplate className="w-4 h-4" />
                                <span className="max-w-[150px] truncate">{p.name}</span>
                            </button>

                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all">
                                <button
                                    onClick={() => toggleArchiveProposal(p.id)}
                                    className={`p-1 rounded transition-colors ${p.config?.archived ? 'hover:bg-emerald-500/20 hover:text-emerald-500' : 'hover:bg-amber-500/20 hover:text-amber-500'}`}
                                    title={p.config?.archived ? "Desarquivar" : "Arquivar"}
                                >
                                    {p.config?.archived ? <Inbox className="w-3.5 h-3.5" /> : <Archive className="w-3.5 h-3.5" />}
                                </button>
                                <button onClick={() => deleteProposal(p.id)} className="p-1 hover:bg-rose-500/20 hover:text-rose-500 rounded text-muted-foreground transition-all">
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                    ))}
                    {!showArchived && (
                        <button onClick={createNewProposal} className="flex items-center gap-2 px-4 py-2.5 rounded-t-xl hover:bg-emerald-500/10 text-emerald-500 font-medium transition-colors shrink-0 ml-2">
                            <Plus className="w-4 h-4" /> Nova
                        </button>
                    )}
                </div>
            </header>

            {activeProposal && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Painel Principal de Configuração */}
                    <div className="lg:col-span-8 space-y-6">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-card/40 border border-border/50 rounded-3xl p-6 backdrop-blur-sm shadow-xl">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 bg-background border border-border/50 rounded-xl">
                                    <FileText className="w-5 h-5 text-amber-500" />
                                </div>
                                <div className="flex flex-col">
                                    <h2 className="text-xl font-heading font-semibold">Pitch do Projeto</h2>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Layout:</span>
                                        <select
                                            value={activeProposal.config.template || "default"}
                                            onChange={e => updateActiveConfig({ template: e.target.value })}
                                            className="bg-transparent text-[10px] text-amber-500 font-bold uppercase tracking-widest cursor-pointer focus:outline-none hover:opacity-80 transition-opacity"
                                        >
                                            <option value="default" className="bg-black text-white">Padrão CineSaaS</option>
                                            <option value="minimal" className="bg-black text-white">Elegante / Minimal</option>
                                            <option value="bold" className="bg-black text-white">Futurista / Game</option>
                                            <option value="matrix" className="bg-black text-white">Matrix Map (Clone)</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <input
                                type="text"
                                value={activeProposal.name}
                                onChange={e => setProposals(prev => prev.map(p => p.id === activeProposalId ? { ...p, name: e.target.value } : p))}
                                className="bg-background/50 border border-border/50 rounded-lg px-3 py-1.5 text-sm w-48 focus:border-amber-500 focus:outline-none"
                                placeholder="Nome Interno..."
                            />
                        </div>

                        {/* HERO E GERAL */}
                        <SectionAccordion title="1. Hero (Abertura)" defaultOpen={true}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs font-semibold uppercase text-muted-foreground mb-1 block">Nome do Cliente</label>
                                    <input type="text" value={activeProposal.config.clientName} onChange={e => updateActiveConfig({ clientName: e.target.value })} className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 text-sm focus:border-amber-500" />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold uppercase text-muted-foreground mb-1 block">Fundo da Página (URL Imagem/Vídeo)</label>
                                    <div className="flex gap-2">
                                        <input type="text" value={activeProposal.config.heroImage} onChange={e => updateActiveConfig({ heroImage: e.target.value })} className="flex-1 bg-background border border-border/50 rounded-lg px-3 py-2 text-sm focus:border-amber-500" />
                                        <input type="file" accept="image/*,video/mp4" className="hidden" ref={heroImageInputRef} onChange={(e) => handleFileUpload(e, (url) => updateActiveConfig({ heroImage: url }))} />
                                        <button onClick={() => heroImageInputRef.current?.click()} className="px-3 bg-muted rounded-lg text-sm border border-border/50"><Upload className="w-4 h-4" /></button>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-4">
                                <label className="text-xs font-semibold uppercase text-emerald-500 mb-1 block">Logo Principal (Substitui o Título em Texto)</label>
                                <div className="flex gap-2">
                                    <input type="text" value={activeProposal.config.heroLogo || ""} onChange={e => updateActiveConfig({ heroLogo: e.target.value })} className="flex-1 bg-background border border-border/50 rounded-lg px-3 py-2 text-sm focus:border-amber-500" placeholder="Cole a URL ou faça o upload..." />
                                    <input type="file" accept="image/*" className="hidden" ref={heroLogoInputRef} onChange={(e) => handleFileUpload(e, (url) => updateActiveConfig({ heroLogo: url }))} />
                                    <button onClick={() => heroLogoInputRef.current?.click()} className="px-3 bg-muted rounded-lg text-sm border border-border/50 hover:bg-muted/80 transition-colors tooltip" title="Fazer Upload">
                                        <ImageIcon className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                            <div className="mt-4">
                                <label className="text-xs font-semibold uppercase text-muted-foreground mb-1 block">Título Principal (Usado se não houver Logo)</label>
                                <textarea rows={2} value={activeProposal.config.projectTitle} onChange={e => updateActiveConfig({ projectTitle: e.target.value })} className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 text-sm focus:border-amber-500 font-heading text-xl" />
                            </div>
                            <div>
                                <label className="text-xs font-semibold uppercase text-muted-foreground mb-1 block">Subtítulo (Promessa Estratégica)</label>
                                <textarea rows={2} value={activeProposal.config.heroSubtitle} onChange={e => updateActiveConfig({ heroSubtitle: e.target.value })} className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 text-sm focus:border-amber-500" />
                            </div>
                            <div>
                                <label className="text-xs font-semibold uppercase text-muted-foreground mb-1 block">Frase de Posicionamento (Opcional)</label>
                                <input type="text" value={activeProposal.config.heroPositioning} onChange={e => updateActiveConfig({ heroPositioning: e.target.value })} className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 text-sm focus:border-amber-500" />
                            </div>
                            <div className="pt-2">
                                <label className="text-xs font-semibold uppercase text-rose-500 mb-1 block">Senha da Proposta (Opcional - Restringe o Link)</label>
                                <input type="text" value={activeProposal.config.proposalPassword || ""} onChange={e => updateActiveConfig({ proposalPassword: e.target.value })} className="w-full bg-rose-500/10 border border-rose-500/50 rounded-lg px-3 py-2 text-sm focus:border-rose-500 text-rose-200" placeholder="Ex: hugo2026 (Deixe vazio para acesso público)" />
                            </div>

                            <hr className="border-border/50 my-4" />
                            <h3 className="text-sm font-bold text-muted-foreground mb-4">Personalização da Tela de Carregamento</h3>

                            <div>
                                <label className="text-xs font-semibold uppercase font-mono text-muted-foreground mb-1 block">Logo de Carregamento (Opcional)</label>
                                <div className="flex gap-2">
                                    <input type="text" value={activeProposal.config.loadingLogo || ""} onChange={e => updateActiveConfig({ loadingLogo: e.target.value })} className="flex-1 bg-background border border-border/50 rounded-lg px-3 py-2 text-sm focus:border-amber-500" placeholder="Se vazio, usará o ícone de Vídeo padrão..." />
                                    <input type="file" accept="image/*" className="hidden" ref={loadingLogoInputRef} onChange={(e) => handleFileUpload(e, (url) => updateActiveConfig({ loadingLogo: url }))} />
                                    <button onClick={() => loadingLogoInputRef.current?.click()} className="px-3 bg-muted rounded-lg text-sm border border-border/50 hover:bg-muted/80 transition-colors tooltip" title="Fazer Upload">
                                        <ImageIcon className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                            <div className="mt-4">
                                <label className="text-xs font-semibold uppercase font-mono text-muted-foreground mb-1 block">Texto de Carregamento</label>
                                <input type="text" value={activeProposal.config.loadingText || "Iniciando Experiência"} onChange={e => updateActiveConfig({ loadingText: e.target.value })} className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 text-sm focus:border-amber-500" placeholder="Ex: Iniciando Experiência..." />
                            </div>
                        </SectionAccordion>

                        {/* CONCEITO */}
                        <SectionAccordion title="2. O Conceito">
                            <div>
                                <label className="text-xs font-semibold uppercase text-muted-foreground mb-1 block">Título da Seção</label>
                                <input type="text" value={activeProposal.config.conceptTitle} onChange={e => updateActiveConfig({ conceptTitle: e.target.value })} className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 text-sm font-bold focus:border-amber-500" />
                            </div>
                            {[1, 2, 3, 4].map((num) => (
                                <div key={num} className="mt-3">
                                    <label className="text-xs font-semibold uppercase text-muted-foreground mb-1 block">Parágrafo {num}</label>
                                    <textarea rows={2} value={(activeProposal.config as any)[`conceptP${num}`]} onChange={e => updateActiveConfig({ [`conceptP${num}`]: e.target.value })} className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 text-sm focus:border-amber-500" />
                                </div>
                            ))}
                        </SectionAccordion>

                        {/* PROCESSO DE PRODUÇÃO */}
                        <SectionAccordion title="3. Processo de Produção">
                            <div className="mb-4 bg-muted/10 p-4 rounded-xl border border-border/30">
                                <label className="text-xs font-semibold uppercase text-emerald-500 mb-2 block">Imagem de Fundo da Seção (Opcional)</label>
                                <div className="flex gap-2 mb-2">
                                    <input
                                        type="text"
                                        value={activeProposal.config.processBackground || ""}
                                        onChange={e => updateActiveConfig({ processBackground: e.target.value })}
                                        className="flex-1 bg-background border border-border/50 rounded-lg px-3 py-2 text-sm focus:border-emerald-500"
                                        placeholder="Cole um link https://... ou faça upload"
                                    />
                                    {/* Reaproveitando ref ou usando a genérica via evento */}
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        id="process-bg-upload"
                                        onChange={(e) => handleFileUpload(e, (url) => updateActiveConfig({ processBackground: url }))}
                                    />
                                    <button
                                        onClick={() => document.getElementById('process-bg-upload')?.click()}
                                        className="px-4 py-2 bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-black rounded-lg text-sm font-bold border border-emerald-500/20 transition-colors flex items-center gap-2"
                                    >
                                        <Upload className="w-4 h-4" /> Upload
                                    </button>
                                </div>
                                <p className="text-[10px] text-muted-foreground">Deixe em branco para usar fundo escuro padrão. A imagem cobrirá o fundo da seção toda com efeito overlay.</p>
                            </div>

                            <p className="text-xs text-muted-foreground mb-4 font-semibold uppercase tracking-wider">Etapas</p>

                            {activeProposal.config.processSteps && (
                                <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleProcessDragEnd}>
                                    <SortableContext items={activeProposal.config.processSteps.map((s: any) => s.id)} strategy={verticalListSortingStrategy}>
                                        {activeProposal.config.processSteps.map((step: any, index: number) => (
                                            <SortableProcessItem
                                                key={step.id}
                                                step={step}
                                                index={index}
                                                updateProcessStep={updateProcessStep}
                                                removeProcessStep={removeProcessStep}
                                            />
                                        ))}
                                    </SortableContext>
                                </DndContext>
                            )}

                            <button onClick={addProcessStep} className="w-full mt-2 py-3 border-2 border-dashed border-border/50 rounded-xl text-muted-foreground hover:text-amber-500 hover:border-amber-500/50 hover:bg-amber-500/5 transition-all text-sm font-bold flex items-center justify-center gap-2">
                                <Plus className="w-4 h-4" /> Adicionar Etapa de Produção
                            </button>
                        </SectionAccordion>

                        {/* ESTRUTURA TÉCNICA */}
                        <SectionAccordion title="4. Estrutura Técnica (Câmeras, Gruas...)" defaultOpen={true}>
                            <div className="mb-6 space-y-4">
                                <div>
                                    <label className="text-xs font-semibold uppercase text-emerald-500 mb-1 block">Imagem da Planta / Palco / Estrutura (Fundo Secão)</label>
                                    <div className="flex gap-2">
                                        <input type="text" value={activeProposal.config.technicalImage || ""} onChange={e => updateActiveConfig({ technicalImage: e.target.value })} className="flex-1 bg-background border border-border/50 rounded-lg px-3 py-2 text-sm focus:border-amber-500" placeholder="URL da imagem de fundo..." />
                                        <input type="file" accept="image/*" className="hidden" ref={technicalImageInputRef} onChange={(e) => handleFileUpload(e, (url) => updateActiveConfig({ technicalImage: url }))} />
                                        <button onClick={() => technicalImageInputRef.current?.click()} className="px-3 bg-muted rounded-lg text-sm border border-border/50 hover:bg-muted/80 transition-colors tooltip" title="Fazer Upload">
                                            <Upload className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                {/* Novo Campo Editável - MAPA DE CÂMERAS GALERIA */}
                                <div>
                                    <label className="text-xs font-semibold uppercase text-blue-400 mb-1 block">Galeria: Mapa de Câmeras</label>
                                    <p className="text-[10px] text-muted-foreground mb-3 opacity-80">
                                        Adicione 1 ou mais fotos. A primeira imagem enviada aparecerá grande (Destaque), as próximas aparecerão abaixo dela num modelo de vitrine/Grade.
                                    </p>

                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3">
                                        {/* Exibe imagens existentes (migra a string antiga para view se houver e a array estiver vazia, ou exibe a array) */}
                                        {((activeProposal.config.cameraMapImages && activeProposal.config.cameraMapImages.length > 0)
                                            ? activeProposal.config.cameraMapImages
                                            : (activeProposal.config.cameraMapImage ? [activeProposal.config.cameraMapImage] : [])
                                        ).map((imgUrl: string, idx: number) => (
                                            <div key={idx} className="relative group aspect-video rounded-md overflow-hidden border border-border/50">
                                                <img src={imgUrl} className="w-full h-full object-cover" alt={`Câmera Mapa ${idx + 1}`} />
                                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                                    {idx !== 0 && (
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                const currentImages = (activeProposal.config.cameraMapImages && activeProposal.config.cameraMapImages.length > 0)
                                                                    ? [...activeProposal.config.cameraMapImages]
                                                                    : (activeProposal.config.cameraMapImage ? [activeProposal.config.cameraMapImage] : []);

                                                                const imgToPromote = currentImages[idx];
                                                                currentImages.splice(idx, 1); // remove from current positions
                                                                currentImages.unshift(imgToPromote); // add to top

                                                                updateActiveConfig({ cameraMapImages: currentImages, cameraMapImage: "" });
                                                            }}
                                                            className="px-2 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-500 hover:bg-emerald-500 hover:text-black flex items-center text-[10px] font-bold transition-colors"
                                                            title="Tornar Destaque (Primeira Posição)"
                                                        >
                                                            Destaque
                                                        </button>
                                                    )}
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            const currentImages = (activeProposal.config.cameraMapImages && activeProposal.config.cameraMapImages.length > 0)
                                                                ? [...activeProposal.config.cameraMapImages]
                                                                : (activeProposal.config.cameraMapImage ? [activeProposal.config.cameraMapImage] : []);

                                                            const newArr = currentImages.filter((_, idxToRemove) => idxToRemove !== idx);

                                                            // Sempre salvar como array agora
                                                            updateActiveConfig({ cameraMapImages: newArr, cameraMapImage: "" });
                                                        }}
                                                        className="w-8 h-8 rounded-full bg-red-500/20 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors"
                                                        title="Remover Imagem"
                                                    >
                                                        <X className="w-4 h-4" />
                                                    </button>
                                                </div>
                                                {idx === 0 && (
                                                    <div className="absolute top-1 left-1 bg-emerald-500 text-black text-[9px] font-bold px-1.5 py-0.5 rounded shadow-sm">
                                                        EM DESTAQUE
                                                    </div>
                                                )}
                                            </div>
                                        ))}

                                        {/* Botão de Upload Múltiplo / Adicionar Novo */}
                                        <button
                                            onClick={() => cameraMapImageInputRef.current?.click()}
                                            className="aspect-video rounded-md border border-dashed border-border/50 flex flex-col items-center justify-center gap-1 text-muted-foreground hover:bg-muted/30 hover:text-blue-400 hover:border-blue-400/50 transition-colors"
                                        >
                                            <Plus className="w-5 h-5" />
                                            <span className="text-[10px] uppercase font-bold">Adicionar</span>
                                        </button>
                                    </div>

                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        multiple
                                        ref={cameraMapImageInputRef}
                                        onChange={async (e) => {
                                            if (e.target.files && e.target.files.length > 0) {
                                                const files = Array.from(e.target.files);

                                                // Retém as imagens atuais para concatenarmos depois do upload individual
                                                let currentArr = (activeProposal.config.cameraMapImages && activeProposal.config.cameraMapImages.length > 0)
                                                    ? [...activeProposal.config.cameraMapImages]
                                                    : (activeProposal.config.cameraMapImage ? [activeProposal.config.cameraMapImage] : []);

                                                // Processa uploads via servidor (ImgBB) em lote para não onerar o Base64 Local
                                                for (let i = 0; i < files.length; i++) {
                                                    const file = files[i];
                                                    // "Mocka" o evento do input que o handleFileUpload espera (ele usa e.target.files[0])
                                                    const mockEvent = {
                                                        target: { files: [file] },
                                                        currentTarget: { value: '' }
                                                    } as any;

                                                    // Pula o loader interno pois vai ser muito rápido e usamos async iterativo
                                                    // Handle file upload has visual feedback with 'toast' or alert but we do manual callback logic
                                                    await new Promise<void>((resolve) => {
                                                        handleFileUpload(mockEvent, (url) => {
                                                            currentArr = [...currentArr, url];
                                                            updateActiveConfig({ cameraMapImages: currentArr, cameraMapImage: "" });
                                                            resolve();
                                                        });
                                                    });
                                                }
                                            }
                                            // Limpa o input
                                            e.target.value = "";
                                        }}
                                    />

                                    <div className="flex gap-2 items-center">
                                        <input
                                            type="text"
                                            className="flex-1 bg-background border border-border/50 rounded-lg px-3 py-2 text-sm focus:border-blue-500"
                                            placeholder="Ou cole uma URL direta de imagem e [Enter]..."
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    e.preventDefault();
                                                    const val = (e.target as HTMLInputElement).value;
                                                    if (val.trim() !== '') {
                                                        const currentArr = (activeProposal.config.cameraMapImages && activeProposal.config.cameraMapImages.length > 0)
                                                            ? [...activeProposal.config.cameraMapImages]
                                                            : (activeProposal.config.cameraMapImage ? [activeProposal.config.cameraMapImage] : []);
                                                        updateActiveConfig({ cameraMapImages: [...currentArr, val.trim()], cameraMapImage: "" });
                                                        (e.target as HTMLInputElement).value = '';
                                                    }
                                                }
                                            }}
                                        />
                                        <span className="text-[10px] text-muted-foreground mr-2">Pressione Enter</span>
                                    </div>
                                </div>
                                <p className="text-[10px] text-muted-foreground mt-2 border-t border-border/30 pt-4">Dica: Você pode arrastar os ícones (⋮⋮) ao lado de cada equipamento para reordená-los.</p>
                            </div>

                            {activeProposal.config.technicalSteps && (
                                <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleTechnicalDragEnd}>
                                    <SortableContext items={activeProposal.config.technicalSteps.map((s: any) => s.id)} strategy={verticalListSortingStrategy}>
                                        {activeProposal.config.technicalSteps.map((step: any, index: number) => (
                                            <SortableTechnicalItem
                                                key={step.id}
                                                step={step}
                                                index={index}
                                                updateTechnicalStep={updateTechnicalStep}
                                                removeTechnicalStep={removeTechnicalStep}
                                            />
                                        ))}
                                    </SortableContext>
                                </DndContext>
                            )}

                            <button
                                onClick={addTechnicalStep}
                                className="w-full mt-2 py-3 border-2 border-dashed border-border/50 rounded-xl text-muted-foreground hover:text-amber-500 hover:border-amber-500/50 hover:bg-amber-500/5 transition-all text-sm font-bold flex items-center justify-center gap-2"
                            >
                                + Adicionar Equipamento / Câmera
                            </button>
                        </SectionAccordion>

                        {/* 5. MAPA INTERATIVO (Padrão ou Matrix) */}
                        {activeProposal.config.template !== 'matrix' ? (
                            <SectionAccordion title="5. Mapa Interativo">
                                <div className="space-y-4">
                                    <div className="flex gap-2 mb-4">
                                        <input type="text" value={activeProposal.config.mapImage || ""} onChange={e => updateActiveConfig({ mapImage: e.target.value })} className="flex-1 bg-background border border-border/50 rounded-lg px-3 py-2 text-sm focus:border-amber-500" placeholder="URL da imagem do mapa..." />
                                        <input type="file" accept="image/*" className="hidden" ref={mapImageInputRef} onChange={(e) => handleFileUpload(e, (url) => updateActiveConfig({ mapImage: url }))} />
                                        <button onClick={() => mapImageInputRef.current?.click()} className="px-3 bg-muted rounded-lg text-sm border border-border/50"><Upload className="w-4 h-4" /></button>
                                    </div>

                                    {activeProposal.config.mapImage && (
                                        <div className="space-y-6">
                                            <div className="relative aspect-video bg-black rounded-xl overflow-hidden border border-white/10 group cursor-crosshair">
                                                <img
                                                    src={activeProposal.config.mapImage}
                                                    className="w-full h-full object-cover opacity-80"
                                                    onClick={(e) => {
                                                        const rect = e.currentTarget.getBoundingClientRect();
                                                        const x = ((e.clientX - rect.left) / rect.width) * 100;
                                                        const y = ((e.clientY - rect.top) / rect.height) * 100;

                                                        const newHotspot = {
                                                            id: crypto.randomUUID(),
                                                            x,
                                                            y,
                                                            title: "Novo Ponto",
                                                            desc: "Descreva este ponto...",
                                                            icon: "info"
                                                        };

                                                        updateActiveConfig({
                                                            mapHotspots: [...(activeProposal.config.mapHotspots || []), newHotspot]
                                                        });
                                                    }}
                                                    alt="Editor de Mapa"
                                                />
                                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                                                    <span className="bg-black/60 text-white text-[10px] font-bold px-3 py-1.5 rounded-full backdrop-blur-md border border-white/10 uppercase tracking-widest">Clique na imagem para adicionar um ponto</span>
                                                </div>

                                                {(activeProposal.config.mapHotspots || []).map((hs: any) => (
                                                    <div
                                                        key={hs.id}
                                                        className="absolute w-6 h-6 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center group/hs"
                                                        style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                                                    >
                                                        <div className="w-full h-full bg-amber-500 rounded-full animate-ping absolute opacity-40" />
                                                        <div className="w-4 h-4 bg-amber-500 rounded-full border-2 border-white shadow-xl flex items-center justify-center z-10">
                                                            <div className="w-1.5 h-1.5 bg-black rounded-full" />
                                                        </div>
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                updateActiveConfig({
                                                                    mapHotspots: activeProposal.config.mapHotspots.filter((h: any) => h.id !== hs.id)
                                                                });
                                                            }}
                                                            className="absolute -top-8 bg-rose-500 text-white p-1 rounded-md opacity-0 group-hover/hs:opacity-100 transition-opacity"
                                                        >
                                                            <Trash2 className="w-3 h-3" />
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                {(activeProposal.config.mapHotspots || []).map((hs: any, index: number) => (
                                                    <div key={hs.id} className="p-3 bg-muted/10 border border-border/30 rounded-xl space-y-2">
                                                        <div className="flex justify-between items-center">
                                                            <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">Ponto #{index + 1}</span>
                                                            <button
                                                                onClick={() => updateActiveConfig({
                                                                    mapHotspots: activeProposal.config.mapHotspots.filter((h: any) => h.id !== hs.id)
                                                                })}
                                                                className="text-muted-foreground hover:text-rose-500 transition-colors"
                                                            >
                                                                <Trash2 className="w-3.5 h-3.5" />
                                                            </button>
                                                        </div>
                                                        <input
                                                            type="text"
                                                            value={hs.title}
                                                            onChange={(e) => {
                                                                const newHs = [...activeProposal.config.mapHotspots];
                                                                newHs[index] = { ...newHs[index], title: e.target.value };
                                                                updateActiveConfig({ mapHotspots: newHs });
                                                            }}
                                                            className="w-full bg-background border border-border/50 rounded-lg px-2 py-1 text-sm font-bold focus:border-amber-500"
                                                            placeholder="Título do Ponto"
                                                        />
                                                        <textarea
                                                            rows={2}
                                                            value={hs.desc}
                                                            onChange={(e) => {
                                                                const newHs = [...activeProposal.config.mapHotspots];
                                                                newHs[index] = { ...newHs[index], desc: e.target.value };
                                                                updateActiveConfig({ mapHotspots: newHs });
                                                            }}
                                                            className="w-full bg-background border border-border/50 rounded-lg px-2 py-1 text-xs focus:border-amber-500"
                                                            placeholder="Descrição captada ao clicar..."
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </SectionAccordion>
                        ) : (
                            <SectionAccordion title="5. Design Matrix: Mapa e Distritos" defaultOpen={true}>
                                <div className="space-y-6">
                                    <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-2xl">
                                        <h4 className="text-sm font-bold text-amber-500 uppercase flex items-center gap-2 mb-4">
                                            <Settings className="w-4 h-4" /> Editor Visual do Mapa Matrix
                                        </h4>
                                        <div className="relative aspect-video bg-black rounded-xl overflow-hidden border border-white/10 group cursor-crosshair">
                                            <img
                                                src={activeProposal.config.mapImage || "https://images.unsplash.com/photo-1540039155733-6761b54cb118"}
                                                className="w-full h-full object-cover opacity-60"
                                                alt="Map Editor"
                                            />
                                            {activeProposal.config.mapHotspots.map((hs: any, idx: number) => (
                                                <motion.div
                                                    key={hs.id}
                                                    drag
                                                    dragMomentum={false}
                                                    onDragEnd={(e, info) => {
                                                        const el = e.target as HTMLElement;
                                                        const parent = el.parentElement;
                                                        if (parent) {
                                                            const rect = parent.getBoundingClientRect();
                                                            const newX = hs.x + (info.offset.x / rect.width) * 100;
                                                            const newY = hs.y + (info.offset.y / rect.height) * 100;
                                                            const newHs = [...activeProposal.config.mapHotspots];
                                                            newHs[idx] = { ...hs, x: Math.max(0, Math.min(100, newX)), y: Math.max(0, Math.min(100, newY)) };
                                                            updateActiveConfig({ mapHotspots: newHs });
                                                        }
                                                    }}
                                                    className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white/10 backdrop-blur-md border border-white/40 rounded-full flex items-center justify-center cursor-grab active:cursor-grabbing z-20 shadow-lg"
                                                    style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                                                >
                                                    <span className="text-[10px] font-black italic">{hs.icon}</span>
                                                </motion.div>
                                            ))}
                                            <div className="absolute bottom-4 left-4 right-4 text-[10px] text-white/40 bg-black/40 backdrop-blur-md p-2 rounded-lg border border-white/5 pointer-events-none">
                                                Arraste os círculos para reposicionar os botões M-A-T-R-I-X no mapa real do seu cliente.
                                            </div>
                                        </div>
                                        <div className="mt-4">
                                            <label className="text-[10px] font-bold uppercase text-muted-foreground mb-1 block">Imagem de Fundo do Mapa</label>
                                            <div className="flex gap-2">
                                                <input type="text" value={activeProposal.config.mapImage} onChange={e => updateActiveConfig({ mapImage: e.target.value })} className="flex-1 bg-background border border-border/50 rounded-lg px-3 py-1.5 text-xs focus:border-amber-500" />
                                                <input type="file" accept="image/*" className="hidden" ref={mapImageInputRef} onChange={(e) => handleFileUpload(e, (url) => updateActiveConfig({ mapImage: url }))} />
                                                <button onClick={() => mapImageInputRef.current?.click()} className="px-3 bg-muted rounded-lg text-xs border border-border/50"><Upload className="w-3.5 h-3.5" /></button>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl">
                                            <h4 className="text-sm font-bold text-emerald-500 uppercase flex items-center gap-2 mb-4">
                                                <MessageSquare className="w-4 h-4" /> Distrito M: 12 Slides Animados
                                            </h4>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                {(activeProposal.config.matrixDistricts?.M?.slides || []).map((slide: string, sIdx: number) => (
                                                    <div key={sIdx} className="flex gap-2 items-center">
                                                        <span className="text-[10px] font-mono text-white/30 w-4">{sIdx + 1}</span>
                                                        <input
                                                            type="text"
                                                            value={slide}
                                                            onChange={(e) => {
                                                                const newSlides = [...activeProposal.config.matrixDistricts.M.slides];
                                                                newSlides[sIdx] = e.target.value;
                                                                updateActiveConfig({
                                                                    matrixDistricts: {
                                                                        ...activeProposal.config.matrixDistricts,
                                                                        M: { ...activeProposal.config.matrixDistricts.M, slides: newSlides }
                                                                    }
                                                                });
                                                            }}
                                                            className="flex-1 bg-background border border-border/40 rounded-lg px-3 py-1.5 text-xs focus:border-emerald-500"
                                                            placeholder={`Texto do slide ${sIdx + 1}`}
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {['A', 'T', 'R', 'I', 'X'].map((letter) => (
                                                <div key={letter} className="p-4 bg-muted/10 border border-border/30 rounded-2xl">
                                                    <div className="flex items-center justify-between mb-3 leading-none">
                                                        <h5 className="text-[10px] font-black text-amber-500 uppercase">DISTRITO {letter}</h5>
                                                        <div className="flex gap-2">
                                                            <button
                                                                onClick={() => {
                                                                    const url = prompt("URL da imagem de fundo para este distrito:");
                                                                    if (url !== null) {
                                                                        const newDist = { ...activeProposal.config.matrixDistricts };
                                                                        newDist[letter].bgImage = url;
                                                                        updateActiveConfig({ matrixDistricts: newDist });
                                                                    }
                                                                }}
                                                                className="text-[9px] uppercase font-bold text-muted-foreground hover:text-white"
                                                            >
                                                                IMG BG
                                                            </button>
                                                        </div>
                                                    </div>
                                                    <input
                                                        type="text"
                                                        value={activeProposal.config.matrixDistricts?.[letter]?.title}
                                                        onChange={(e) => {
                                                            const newDist = { ...activeProposal.config.matrixDistricts };
                                                            newDist[letter].title = e.target.value;
                                                            updateActiveConfig({ matrixDistricts: newDist });
                                                        }}
                                                        className="w-full bg-background border border-border/50 rounded-lg px-3 py-1.5 text-xs font-bold mb-2 focus:border-amber-500"
                                                        placeholder="Título"
                                                    />
                                                    <textarea
                                                        rows={3}
                                                        value={activeProposal.config.matrixDistricts?.[letter]?.content}
                                                        onChange={(e) => {
                                                            const newDist = { ...activeProposal.config.matrixDistricts };
                                                            newDist[letter].content = e.target.value;
                                                            updateActiveConfig({ matrixDistricts: newDist });
                                                        }}
                                                        className="w-full bg-background border border-border/50 rounded-lg px-3 py-1.5 text-xs focus:border-amber-500"
                                                        placeholder="Conteúdo descritivo..."
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </SectionAccordion>
                        )}


                        {/* 6. INVESTIMENTO */}
                        <SectionAccordion title="6. Investimento e Valores">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label className="text-xs font-semibold uppercase text-muted-foreground mb-1 block">Título</label>
                                    <input type="text" value={activeProposal.config.investmentTitle} onChange={e => updateActiveConfig({ investmentTitle: e.target.value })} className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 text-sm focus:border-amber-500" />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold uppercase text-emerald-500 mb-1 block">Valor Global (Soma + Totais)</label>
                                    <input type="text" value={activeProposal.config.totalInvestment} onChange={e => updateActiveConfig({ totalInvestment: e.target.value })} className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 text-lg font-bold focus:border-emerald-500" />
                                </div>
                            </div>

                            <div className="mb-4">
                                <label className="text-xs font-semibold uppercase text-muted-foreground mb-1 block">Imagem de Fundo da Seção</label>
                                <div className="flex gap-2">
                                    <input type="text" value={activeProposal.config.investmentBackground || ""} onChange={e => updateActiveConfig({ investmentBackground: e.target.value })} className="flex-1 bg-background border border-border/50 rounded-lg px-3 py-2 text-sm focus:border-amber-500" placeholder="URL da imagem..." />
                                    <input type="file" accept="image/*,video/mp4" className="hidden" ref={investmentBgInputRef} onChange={(e) => handleFileUpload(e, (url) => updateActiveConfig({ investmentBackground: url }))} />
                                    <button onClick={() => investmentBgInputRef.current?.click()} className="px-3 bg-muted rounded-lg text-sm border border-border/50"><Upload className="w-4 h-4" /></button>
                                </div>
                            </div>

                            <div>
                                <label className="text-xs font-semibold uppercase text-muted-foreground mb-1 block">Texto Estratégico (Acima do Valor)</label>
                                <textarea rows={2} value={activeProposal.config.investmentText} onChange={e => updateActiveConfig({ investmentText: e.target.value })} className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 text-sm focus:border-amber-500" />
                            </div>
                            <div className="mt-3">
                                <label className="text-xs font-semibold uppercase text-muted-foreground mb-1 block">Aviso de Validade / Observação</label>
                                <input type="text" value={activeProposal.config.validityText} onChange={e => updateActiveConfig({ validityText: e.target.value })} className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 text-sm focus:border-amber-500 text-emerald-400" />
                            </div>
                        </SectionAccordion>

                        {/* 7. CRONOGRAMA DE PRODUÇÃO */}
                        <SectionAccordion title="7. Cronograma de Produção" defaultOpen={true}>
                            {activeProposal.config.scheduleMonths && activeProposal.config.scheduleMonths.map((monthStr: string, monthIndex: number) => (
                                <div key={monthIndex} className="bg-background border border-border/50 rounded-xl overflow-hidden p-4 mb-6 relative group">
                                    <button
                                        onClick={() => removeScheduleMonth(monthIndex)}
                                        className="absolute top-4 right-4 w-6 h-6 flex items-center justify-center bg-red-500/20 text-red-500 rounded-md hover:bg-red-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100"
                                        title="Remover Mês"
                                    >
                                        <X className="w-3 h-3" />
                                    </button>

                                    {/* Navegação do Mês */}
                                    <div className="flex items-center justify-between mb-4 pr-10">
                                        <div className="flex gap-2 items-center">
                                            <Calendar className="w-5 h-5 text-emerald-500" />
                                            <input
                                                type="month"
                                                value={monthStr.substring(0, 7)}
                                                onChange={e => updateScheduleMonth(monthIndex, e.target.value)}
                                                className="bg-transparent text-sm font-semibold p-1 outline-none text-foreground"
                                            />
                                        </div>
                                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono hidden md:block">Clique para agendar</p>
                                    </div>

                                    {/* Grade de Dias da Semana */}
                                    <div className="grid grid-cols-7 gap-1 mb-2">
                                        {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(d => (
                                            <div key={d} className="text-center text-[10px] font-bold text-muted-foreground uppercase py-1">{d}</div>
                                        ))}
                                    </div>

                                    {/* Grade do Calendário */}
                                    <div className="grid grid-cols-7 gap-1">
                                        {getDaysInMonth(monthStr).map((dateStr, i) => {
                                            if (!dateStr) return <div key={`empty-${i}`} className="min-h-[80px] bg-muted/5 rounded-lg border border-transparent" />;

                                            const dayNumber = parseInt(dateStr.split('-')[2]);
                                            const eventsOfDay = (activeProposal.config.scheduleEvents || []).filter((ev: ScheduleEvent) => isDateInRange(dateStr, ev.date, ev.endDate));
                                            const isSelected = eventEditor.open && isDateInRange(dateStr, eventEditor.date, eventEditor.endDate);

                                            return (
                                                <div
                                                    key={dateStr}
                                                    onClick={() => setEventEditor({ date: dateStr, endDate: "", open: true, title: "", color: "bg-blue-500" })}
                                                    className={`min-h-[80px] p-1.5 rounded-lg border transition-all cursor-pointer flex flex-col gap-1 overflow-hidden hover:bg-muted/10 ${isSelected ? 'border-emerald-500 bg-emerald-500/5' : 'border-border/50 bg-muted/5'}`}
                                                >
                                                    <span className={`text-[10px] font-mono font-bold w-5 h-5 flex items-center justify-center rounded-full ${isSelected ? 'bg-emerald-500 text-black' : 'text-muted-foreground'}`}>{dayNumber}</span>
                                                    <div className="flex flex-col gap-1 w-full flex-1">
                                                        {eventsOfDay.map((ev: ScheduleEvent) => {
                                                            // Determine se esse dia é o início, meio ou fim do evento p/ visual
                                                            const isStart = dateStr === ev.date;
                                                            const isEnd = ev.endDate ? dateStr === ev.endDate : true;
                                                            return (
                                                                <div
                                                                    key={ev.id}
                                                                    onClick={(e) => { e.stopPropagation(); setEventEditor({ date: ev.date, endDate: ev.endDate || "", open: true, id: ev.id, title: ev.title, color: ev.color }); }}
                                                                    className={`text-[9px] font-bold text-white px-1.5 py-1 leading-tight truncate shadow-sm hover:brightness-110 cursor-alias ${ev.color} ${isStart ? 'rounded-l-md pl-2' : ''} ${isEnd ? 'rounded-r-md pr-2' : ''} ${!isStart && !isEnd ? 'rounded-none' : ''}`}
                                                                >
                                                                    {ev.title}
                                                                </div>
                                                            )
                                                        })}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}

                            <div className="flex justify-center -mt-2 mb-4">
                                <button
                                    onClick={addScheduleMonth}
                                    className="px-6 py-2 bg-emerald-500/10 text-emerald-500 font-bold text-xs uppercase rounded-full hover:bg-emerald-500 hover:text-black transition-colors flex justify-center items-center gap-2"
                                >
                                    <Plus className="w-4 h-4" /> Adicionar Mês ao Cronograma
                                </button>
                            </div>

                            {/* Editor de Evento Inline (Aberto ao Clicar) */}
                            <AnimatePresence>
                                {eventEditor.open && (
                                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="p-4 bg-muted/20 border border-border/50 rounded-xl mt-2 overflow-hidden">
                                        <div className="flex items-center justify-between mb-4 border-b border-border/50 pb-2">
                                            <h4 className="text-sm font-semibold flex items-center gap-2 text-emerald-500">
                                                {eventEditor.id ? 'Editar Atividade Agendada' : 'Nova Atividade no Cronograma'}
                                            </h4>
                                            <button onClick={() => setEventEditor({ ...eventEditor, open: false })} className="p-1 hover:bg-muted rounded-md"><X className="w-4 h-4 text-muted-foreground" /></button>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                            <div>
                                                <label className="text-[10px] font-bold uppercase text-muted-foreground mb-1 block">Título da Atividade</label>
                                                <input autoFocus type="text" value={eventEditor.title} onChange={e => setEventEditor({ ...eventEditor, title: e.target.value })} className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 text-xs focus:border-emerald-500 outline-none" placeholder="Ex: Captação de Imagens" />
                                            </div>
                                            <div>
                                                <label className="text-[10px] font-bold uppercase text-muted-foreground mb-1 block">Color Label</label>
                                                <div className="flex gap-2 bg-background p-1 border border-border/50 rounded-lg h-[34px] items-center px-3">
                                                    {["bg-blue-500", "bg-amber-500", "bg-rose-500", "bg-emerald-500", "bg-purple-500", "bg-zinc-700"].map(col => (
                                                        <button
                                                            key={col}
                                                            onClick={() => setEventEditor({ ...eventEditor, color: col })}
                                                            className={`w-5 h-5 rounded-full ${col} ${eventEditor.color === col ? 'ring-2 ring-white/80 ring-offset-2 ring-offset-background' : 'opacity-60 hover:opacity-100'}`}
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                            <div>
                                                <label className="text-[10px] font-bold uppercase text-emerald-500 mb-1 block">Data de Início</label>
                                                <input type="date" value={eventEditor.date} onChange={e => setEventEditor({ ...eventEditor, date: e.target.value })} className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 text-xs focus:border-emerald-500 outline-none" />
                                            </div>
                                            <div>
                                                <label className="text-[10px] font-bold uppercase text-muted-foreground mb-1 block">Data Final (Opcional - Múltiplos Dias)</label>
                                                <input type="date" value={eventEditor.endDate || ""} onChange={e => setEventEditor({ ...eventEditor, endDate: e.target.value })} className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 text-xs focus:border-emerald-500 outline-none" />
                                                <p className="text-[9px] text-muted-foreground mt-1">Deixe em branco para evento de dia único.</p>
                                            </div>
                                        </div>

                                        <div className="flex gap-2 justify-end pt-2 border-t border-border/10">
                                            {eventEditor.id && (
                                                <button onClick={(e) => removeScheduleEvent(eventEditor.id!, e)} className="bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white px-4 py-2 text-xs font-bold rounded-lg transition-colors h-[34px] flex items-center gap-2 mr-auto">
                                                    <Trash2 className="w-4 h-4" /> Excluir Atividade
                                                </button>
                                            )}
                                            <button onClick={() => setEventEditor({ ...eventEditor, open: false })} className="hover:bg-muted px-4 py-2 text-xs font-bold rounded-lg transition-colors h-[34px]">
                                                Cancelar
                                            </button>
                                            <button onClick={handleSaveEvent} className="bg-emerald-500 hover:bg-emerald-600 text-black px-6 py-2 text-xs font-bold rounded-lg transition-colors h-[34px]">
                                                {eventEditor.id ? 'Salvar Alterações' : 'Salvar Atividade no Calendário'}
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </SectionAccordion>

                        {/* 8. ENCERRAMENTO */}
                        <SectionAccordion title="8. Encerramento (Rodapé)">
                            <div>
                                <label className="text-xs font-semibold uppercase text-muted-foreground mb-1 block">Título Final</label>
                                <input type="text" value={activeProposal.config.closingTitle} onChange={e => updateActiveConfig({ closingTitle: e.target.value })} className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 text-sm font-bold focus:border-amber-500 font-heading" />
                            </div>
                            <div className="mt-3">
                                <label className="text-xs font-semibold uppercase text-muted-foreground mb-1 block">Texto Final (Despedida)</label>
                                <textarea rows={4} value={activeProposal.config.closingText} onChange={e => updateActiveConfig({ closingText: e.target.value })} className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 text-sm focus:border-amber-500 leading-relaxed" />
                            </div>
                        </SectionAccordion>
                    </div>

                    {/* Sidebar: Entregáveis */}
                    <div className="lg:col-span-4 space-y-6">
                        <section className="bg-card/40 border border-border/50 rounded-3xl p-6 backdrop-blur-sm shadow-xl flex flex-col h-[85vh] sticky top-24">
                            <div className="flex items-center justify-between mb-6 shrink-0">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-background border border-border/50 rounded-xl">
                                        <Mic className="w-4 h-4 text-emerald-500" />
                                    </div>
                                    <h2 className="text-lg font-heading font-semibold">Tabela de Produtos</h2>
                                </div>
                                <button onClick={addDeliverable} className="p-1.5 bg-emerald-500/10 text-emerald-400 rounded-md hover:bg-emerald-500/20 transition-colors" title="Adicionar Item">
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>

                            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDeliverableDragEnd}>
                                <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-hide pb-10">
                                    <SortableContext items={activeProposal.deliverables.map(d => d.id)} strategy={verticalListSortingStrategy}>
                                        {activeProposal.deliverables.map((item, index) => (
                                            <SortableDeliverableItem
                                                key={item.id}
                                                id={item.id}
                                                item={item}
                                                index={index}
                                                updateDeliverableActive={updateDeliverableActive}
                                                removeDeliverable={removeDeliverable}
                                                handleFileUpload={handleFileUpload}
                                                deliverableImageInputRef={deliverableImageInputRef}
                                                setActiveDeliverableUploadId={setActiveDeliverableUploadId}
                                                activeDeliverableUploadId={activeDeliverableUploadId}
                                            />
                                        ))}
                                    </SortableContext>

                                    {/* Input Oculto de Arquivo Global para Deliverables */}
                                    <input type="file" accept="image/*" className="hidden" ref={deliverableImageInputRef} onChange={e => handleFileUpload(e, url => {
                                        if (activeDeliverableUploadId !== null) {
                                            const dIndex = activeProposal.deliverables.findIndex(d => d.id === activeDeliverableUploadId);
                                            if (dIndex >= 0) updateDeliverableActive(dIndex, { img: url });
                                        }
                                    })} />

                                    {activeProposal.deliverables.length === 0 && (
                                        <div className="text-center py-8 text-sm text-muted-foreground border-2 border-dashed border-border/50 rounded-xl">
                                            Nenhum produto listado no momento.
                                        </div>
                                    )}
                                </div>
                            </DndContext>
                        </section>
                    </div>
                </div>
            )}
        </div>
    );
}

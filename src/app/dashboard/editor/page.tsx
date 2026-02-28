import { UploadCloud, Scissors, Wand2, Download, Video, History, PlaySquare } from "lucide-react";

export default function AIEditorPage() {
    return (
        <div className="h-full flex flex-col space-y-6 animate-in fade-in duration-700 max-w-[1400px] mx-auto">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mt-4">
                <div>
                    <h1 className="text-3xl font-heading font-bold tracking-tight text-purple-400">AI Video Editor</h1>
                    <p className="text-muted-foreground mt-1 text-sm md:text-base">Edição inteligente baseada em transcrição, detecção de cena e color-grading.</p>
                </div>

                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-6 py-2.5 bg-purple-600 text-white font-semibold rounded-xl hover:bg-purple-500 transition-all text-sm shadow-[0_0_20px_-3px_rgba(147,51,234,0.4)]">
                        <UploadCloud className="w-4 h-4" />
                        Upload de Material
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 min-h-[500px]">
                {/* Painel Principal (Player/Timeline Simulado) */}
                <div className="lg:col-span-3 flex flex-col gap-6">
                    <div className="flex-1 bg-black/60 border border-border/50 rounded-3xl overflow-hidden relative group backdrop-blur-xl">
                        {/* Player Placeholder */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground bg-[url('https://images.unsplash.com/photo-1574717024453-354056a0e6e7?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
                            <div className="absolute inset-0 bg-black/70 group-hover:bg-black/50 transition-colors duration-500" />
                            <PlaySquare className="w-16 h-16 opacity-50 z-10 mb-4" />
                            <p className="z-10 font-medium tracking-wide">Nenhum vídeo carregado no visualizador</p>
                        </div>
                    </div>

                    {/* Timeline Bar */}
                    <div className="h-32 bg-card/40 border border-border/50 rounded-3xl p-4 flex flex-col justify-between backdrop-blur-sm">
                        <div className="flex items-center justify-between text-xs text-muted-foreground px-2 font-mono">
                            <span>00:00:00:00</span>
                            <span className="tracking-widest uppercase text-[10px] font-bold">Timeline</span>
                            <span>00:05:32:15</span>
                        </div>
                        <div className="flex-1 mt-3 bg-black/40 rounded-xl overflow-hidden relative border border-border/30">
                            {/* Tracks Simples */}
                            <div className="absolute top-1/4 left-0 w-2/3 h-2 bg-blue-500/50 rounded-r-full" />
                            <div className="absolute top-2/4 left-[10%] w-1/2 h-2 bg-purple-500/50 rounded-full" />
                            <div className="absolute top-3/4 left-[30%] w-1/4 h-2 bg-emerald-500/50 rounded-full" />
                            {/* Playhead */}
                            <div className="absolute top-0 bottom-0 left-[25%] w-0.5 bg-accent shadow-[0_0_10px_rgba(229,9,20,0.8)] z-10" />
                        </div>
                    </div>
                </div>

                {/* Sidebar de Ferramentas IA */}
                <div className="bg-card/40 border border-border/50 rounded-3xl p-6 flex flex-col gap-6 backdrop-blur-sm shadow-xl">
                    <h3 className="font-heading font-semibold text-lg flex items-center gap-2">
                        <Wand2 className="w-5 h-5 text-purple-400" />
                        Ações de Inteligência
                    </h3>

                    <div className="space-y-3 flex-1">
                        <ToolButton icon={<Scissors className="w-4 h-4" />} label="Auto-Corte (Silêncio)" />
                        <ToolButton icon={<Video className="w-4 h-4" />} label="Detecção de Cenas" />
                        <ToolButton icon={<Wand2 className="w-4 h-4" />} label="Color Grade Base" />
                        <ToolButton icon={<History className="w-4 h-4" />} label="Transcrição Automática" />
                    </div>

                    <div className="border-t border-border/50 pt-6">
                        <h4 className="text-[11px] font-bold mb-4 text-muted-foreground uppercase tracking-wider">Fila de Processamento</h4>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between text-xs bg-background/50 p-3 rounded-xl border border-border/40">
                                <span className="truncate font-medium text-muted-foreground">Entrevista_CamA.mp4</span>
                                <span className="text-emerald-400 font-bold">100%</span>
                            </div>
                            <div className="flex items-center justify-between text-xs bg-background/50 p-3 rounded-xl border border-border/40 line-clamp-1">
                                <span className="truncate font-medium text-muted-foreground mr-2">B-Roll_Drone.mov</span>
                                <span className="text-purple-400 font-bold animate-pulse">Encoding...</span>
                            </div>
                        </div>

                        <button className="w-full mt-6 py-3 flex items-center justify-center gap-2 bg-muted hover:bg-muted/80 text-foreground border border-border/50 rounded-xl transition-colors font-semibold text-sm">
                            <Download className="w-4 h-4" />
                            Exportar XML/EDL
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function ToolButton({ icon, label }: { icon: React.ReactNode, label: string }) {
    return (
        <button className="w-full flex items-center gap-3 p-3.5 bg-background/50 border border-border/40 hover:border-purple-500/50 hover:bg-purple-500/10 transition-colors rounded-2xl text-sm font-semibold text-foreground group">
            <div className="text-muted-foreground group-hover:text-purple-400 transition-colors">
                {icon}
            </div>
            {label}
        </button>
    )
}

import { Plus, Users, Search, Filter, MoreHorizontal } from "lucide-react";

export default function CRMPage() {
    return (
        <div className="h-full flex flex-col space-y-6 animate-in fade-in duration-700 max-w-[1400px] mx-auto">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mt-4">
                <div>
                    <h1 className="text-3xl font-heading font-bold tracking-tight text-emerald-400">CRM de Produção</h1>
                    <p className="text-muted-foreground mt-1 text-sm md:text-base">Mova projetos entre as etapas de produção visualmente.</p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative group hidden sm:block">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                        <input type="text" placeholder="Buscar projetos..." className="bg-card/40 border border-border/50 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors w-64" />
                    </div>
                    <button className="p-2.5 border border-border/50 rounded-xl bg-card/40 hover:bg-muted transition-colors">
                        <Filter className="w-4 h-4 text-muted-foreground" />
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-emerald-500 text-black font-semibold rounded-xl hover:bg-emerald-400 transition-colors text-sm shadow-[0_0_15px_-3px_rgba(16,185,129,0.3)]">
                        <Plus className="w-4 h-4" />
                        Novo Projeto
                    </button>
                </div>
            </header>

            {/* Kanban Board */}
            <div className="flex-1 overflow-x-auto pb-4 pt-4 scrollbar-hide">
                <div className="flex gap-6 min-w-max h-full">
                    <KanbanColumn title="Lead" count={2} color="bg-zinc-500" />
                    <KanbanColumn title="Pré-Produção" count={1} color="bg-blue-500" />
                    <KanbanColumn title="Gravação" count={0} color="bg-rose-500" />
                    <KanbanColumn title="Edição" count={3} color="bg-purple-500" />
                    <KanbanColumn title="Aprovação" count={1} color="bg-amber-500" />
                    <KanbanColumn title="Entregue" count={5} color="bg-emerald-500" />
                </div>
            </div>
        </div>
    );
}

function KanbanColumn({ title, count, color }: { title: string, count: number, color: string }) {
    return (
        <div className="w-80 flex flex-col gap-4">
            <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-2.5">
                    <div className={`w-3 h-3 rounded-full ${color} shadow-[0_0_12px_rgba(255,255,255,0.2)]`} />
                    <h3 className="font-semibold text-sm tracking-wide">{title}</h3>
                    <span className="text-xs font-mono text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-full">{count}</span>
                </div>
                <button className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded-md hover:bg-muted/50">
                    <MoreHorizontal className="w-4 h-4" />
                </button>
            </div>

            <div className="flex-1 bg-card/10 border border-border/20 rounded-3xl p-3 flex flex-col gap-3 min-h-[250px] backdrop-blur-xl">
                {count === 0 ? (
                    <div className="flex-1 border-2 border-dashed border-border/30 rounded-2xl flex items-center justify-center text-muted-foreground/40 text-sm font-medium">
                        Solte projetos aqui
                    </div>
                ) : (
                    <>
                        {Array.from({ length: Math.min(count, 3) }).map((_, i) => (
                            <div key={i} className="bg-card/80 border border-border/50 p-4.5 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 cursor-grab group hover:-translate-y-1">
                                <div className="flex justify-between items-start mb-3">
                                    <span className="text-[10px] font-bold tracking-wider text-emerald-400/80 bg-emerald-400/10 px-2 py-1 rounded-md uppercase">Comercial</span>
                                    <Users className="w-4 h-4 text-muted-foreground opacity-50" />
                                </div>
                                <h4 className="font-semibold text-sm mb-1.5 group-hover:text-emerald-400 transition-colors">Campanha TV Cinesaas {i + 1}</h4>
                                <p className="text-xs text-muted-foreground font-medium">Premium Client Inc • 3 dias rest.</p>
                            </div>
                        ))}
                    </>
                )}
            </div>
        </div>
    )
}

import { Globe, Users, Clapperboard, Share2, ArrowUpRight, Sparkles, Wallet, MapPin, Video } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
    return (
        <div className="max-w-6xl mx-auto space-y-8 mt-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-heading font-bold tracking-tight">Bem-vindo ao Reset.System</h1>
                    <p className="text-muted-foreground mt-1 text-sm md:text-base">Sinta-se em casa. Aqui está o controle mestre da sua produtora.</p>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <ModuleCard
                    title="Construtor de Propostas"
                    description="Crie apresentações cinematográficas com senhas e aprove orçamentos luxuosos."
                    icon={<Sparkles className="w-8 h-8 text-amber-500 animate-pulse" />}
                    href="/dashboard/proposals"
                    highlighted={true}
                />
                <ModuleCard
                    title="Websites & Portfólio"
                    description="Gerencie seu site cinematográfico e salas privadas de clientes."
                    icon={<Globe className="w-6 h-6 text-accent" />}
                    href="/dashboard/websites"
                />
                <ModuleCard
                    title="Motor Social AI"
                    description="Gere calendários, roteiros e agende postagens automaticamente."
                    icon={<Share2 className="w-6 h-6 text-blue-500" />}
                    href="/dashboard/social"
                />
                <ModuleCard
                    title="CRM de Produção"
                    description="Controle projetos, leads, tarefas e kanban."
                    icon={<Users className="w-6 h-6 text-emerald-500" />}
                    href="/dashboard/crm"
                />
                <ModuleCard
                    title="Contas a Pagar"
                    description="Acompanhe parcelamentos de equipamentos, fornecedores e controle o caixa."
                    icon={<Wallet className="w-6 h-6 text-orange-500" />}
                    href="/dashboard/finances"
                />
                <ModuleCard
                    title="Contrate Profissionais"
                    description="Encontre videomakers no mapa e editores de vídeo remotamente."
                    icon={<MapPin className="w-6 h-6 text-purple-500" />}
                    href="/dashboard/hire"
                />
                <ModuleCard
                    title="Salas de Reunião"
                    description="Videochamada profissional em HD, sem limite de tempo e direto no app."
                    icon={<Video className="w-6 h-6 text-red-500" />}
                    href="/dashboard/meetings"
                />
            </div>

            {/* Seção de Atividades Recentes */}
            <section className="mt-16">
                <h2 className="text-xl font-heading font-semibold mb-6 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    Atividades Recentes
                </h2>
                <div className="bg-card/40 border border-border/50 rounded-3xl p-8 flex items-center justify-center min-h-[250px] backdrop-blur-sm shadow-xl">
                    <p className="text-muted-foreground text-sm font-medium">Nenhuma atividade recente na sua produtora. Comece configurando o seu site!</p>
                </div>
            </section>
        </div>
    );
}

function ModuleCard({ title, description, icon, href, highlighted = false }: { title: string, description: string, icon: React.ReactNode, href: string, highlighted?: boolean }) {
    return (
        <Link
            href={href}
            className={`group relative border rounded-3xl p-6 transition-all duration-500 hover:shadow-[0_0_40px_-15px_rgba(245,158,11,0.25)] overflow-hidden flex flex-col items-start gap-5 
                ${highlighted ? 'bg-[#1a1a1a] border-[#333] shadow-[0_0_20px_rgba(245,158,11,0.1)] col-span-1 md:col-span-2 lg:col-span-2' : 'bg-card/60 border-border/40 hover:bg-card hover:border-border/80 backdrop-blur-xl'}
            `}
        >
            {highlighted && (
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-amber-500/5 to-transparent pointer-events-none" />
            )}
            <div className="absolute top-0 right-0 p-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">
                <ArrowUpRight className="w-5 h-5 text-muted-foreground/50 group-hover:text-amber-500 transition-colors" />
            </div>
            <div className={`p-3.5 border rounded-2xl shadow-inner ${highlighted ? 'bg-black border-amber-500/30' : 'bg-background border-border/50'}`}>
                {icon}
            </div>
            <div>
                <h3 className={`font-semibold text-lg mb-2 transition-colors ${highlighted ? 'text-amber-400 group-hover:text-amber-300 font-heading text-2xl' : 'text-foreground group-hover:text-accent'}`}>{title}</h3>
                <p className={`text-sm leading-relaxed ${highlighted ? 'text-muted-foreground max-w-sm' : 'text-muted-foreground line-clamp-2'}`}>{description}</p>
            </div>
            {highlighted && (
                <div className="mt-auto pt-4 flex items-center gap-2 text-xs font-mono text-amber-500/70">
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-[pulse_2s_ease-in-out_infinite]" />
                    MÓDULO DE DESTAQUE
                </div>
            )}
        </Link>
    )
}

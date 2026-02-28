import React from 'react';
import { Sparkles, Hexagon } from 'lucide-react';

interface DynamicPostRendererProps {
    title: string;
    format: string;
    theme?: 'neon' | 'rose' | 'blue';
    className?: string;
    scale?: number;
    seed?: number;
}

export function DynamicPostRenderer({ title, format, theme = 'neon', className = '', scale = 1, seed = 1 }: DynamicPostRendererProps) {

    // Configurações de cores baseadas no tema
    const themeColors = {
        neon: {
            bg: 'bg-[#1a1a1a]', // Escuro quase preto
            primary: 'bg-[#ccff00]', // Verde Neon característico do ref
            textPrimary: 'text-[#ccff00]',
            border: 'border-[#ccff00]',
            gradient: 'from-[#ccff00]/20 to-transparent'
        },
        rose: {
            bg: 'bg-[#141414]',
            primary: 'bg-rose-500',
            textPrimary: 'text-rose-500',
            border: 'border-rose-500',
            gradient: 'from-rose-500/20 to-transparent'
        },
        blue: {
            bg: 'bg-[#0f172a]',
            primary: 'bg-blue-400',
            textPrimary: 'text-blue-400',
            border: 'border-blue-400',
            gradient: 'from-blue-400/20 to-transparent'
        }
    };

    const colors = themeColors[theme] || themeColors.neon;

    // Gerador Pseudo-randômico simples baseado na semente
    const pseudoRandom = (min: number, max: number, offset: number) => {
        const x = Math.sin(seed + offset) * 10000;
        const randomVal = x - Math.floor(x);
        return Math.floor(randomVal * (max - min + 1)) + min;
    };

    // Imagens de Fundo Variadas (temáticas para vídeo/negócios/cinema)
    const bgImages = [
        'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=2070&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=2094&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=2000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1974&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=1974&auto=format&fit=crop'
    ];

    const selectedBgIndex = pseudoRandom(0, bgImages.length - 1, 1);
    const bgImage = bgImages[selectedBgIndex];

    const TitleRenderer = ({ titleStr }: { titleStr: string }) => {
        const words = titleStr.split(' ');

        // Randomizar estilo de quebra de texto
        const styleText = pseudoRandom(0, 2, 8);

        if (styleText === 0 && words.length > 1) {
            return (
                <>
                    {words[0]}*
                    <br />
                    <span className="font-light text-white opacity-90">—{words.slice(1).join(' ')}</span>
                </>
            )
        } else if (styleText === 1 && words.length > 1) {
            return (
                <>
                    <span className={colors.textPrimary}>{words[0]}</span>
                    <br />
                    {words.slice(1).join(' ')}
                </>
            )
        }

        return (
            <>
                {words.map((w, i) => (
                    <React.Fragment key={i}>
                        {i % 2 === 0 ? <span className="text-white">{w}</span> : <span className={colors.textPrimary}>{w}</span>}{' '}
                    </React.Fragment>
                ))}
            </>
        );
    };

    // Randomizar opacidade/mistura do background
    const bgMixLayer = [
        `bg-black/60`,
        `bg-black/80`,
        `bg-gradient-to-t from-black via-black/80 to-black/30`,
        `bg-gradient-to-tr from-[#111] via-black/70 to-transparent`,
    ][pseudoRandom(0, 3, 2)];

    // Componente de Shape Dinâmico Overlay
    const renderShapeOverlay = () => {
        const shapeType = pseudoRandom(0, 3, 3);

        const wrapperClass = "absolute inset-8 pointer-events-none flex items-center justify-center -z-10 opacity-70";

        switch (shapeType) {
            case 0: // Polígono pontiagudo
                return (
                    <div className={wrapperClass}>
                        <svg viewBox="0 0 100 150" className={`w-full h-full ${colors.textPrimary} drop-shadow-[0_0_15px_currentColor]`}>
                            <path d="M10,50 L50,10 L90,10 L90,140 L10,140 Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                        </svg>
                    </div>
                );
            case 1: // Círculo incompleto estilo loading futurista
                return (
                    <div className={wrapperClass}>
                        <svg viewBox="0 0 100 100" className={`w-[80%] h-[80%] ${colors.textPrimary} drop-shadow-[0_0_15px_currentColor] opacity-60`}>
                            <path d="M50 10 A40 40 0 1 1 10 50" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            <circle cx="90" cy="50" r="3" fill="currentColor" />
                            <circle cx="10" cy="50" r="3" fill="currentColor" />
                        </svg>
                    </div>
                );
            case 2: // Minimal Square com bordas tortas
                return (
                    <div className={wrapperClass}>
                        <div className={`w-[90%] h-[80%] border-4 ${colors.border} drop-shadow-[0_0_10px_currentColor] rounded-tr-[40px] rounded-bl-[40px] opacity-80`} />
                    </div>
                );
            case 3: // Abstract Curve Minimal
                return (
                    <div className={wrapperClass}>
                        <svg viewBox="0 0 100 100" className={`w-[90%] h-[90%] ${colors.textPrimary} drop-shadow-[0_0_15px_currentColor] opacity-50`}>
                            <path d="M10,90 Q50,10 90,90" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                    </div>
                );
            default: return null;
        }
    }


    // Estilos inline baseados no scale para o componente poder ser encolhido no grid sem quebrar
    const style = {
        transform: `scale(${scale})`,
        transformOrigin: 'top left',
        width: `${100 / scale}%`,
        height: `${100 / scale}%`
    };

    // ALINHAMENTO DINÂMICO DOS TEXTOS
    const layoutAligns = [
        "justify-between items-start",   // Top-Left
        "justify-end items-end pb-32 text-right", // Bottom-Right
        "justify-center items-center text-center", // Center
        "justify-between items-end pb-16" // Bottom-Left
    ];
    const alignClass = layoutAligns[pseudoRandom(0, 3, 4)];

    // Renderização para Carrossel (4:5)
    if (format === 'Carrossel (Insta)') {

        // Randomizar o Gráfico CSS do Carrossel
        const chartType = pseudoRandom(0, 1, 5);

        return (
            <div className={`relative overflow-hidden ${colors.bg} rounded-2xl flex flex-col p-8 isolate ${className}`}>
                <div className={`absolute -top-32 -left-32 w-64 h-64 bg-gradient-to-br ${colors.gradient} rounded-full blur-[80px] -z-10`} />
                <div className={`absolute bottom-0 right-0 w-full h-1/2 bg-gradient-to-t ${colors.gradient} opacity-50 -z-10`} />

                <div className="absolute inset-0 bg-black/10 mix-blend-overlay pointer-events-none" />
                <div
                    className="absolute inset-0 opacity-10 bg-cover bg-center mix-blend-luminosity -z-20 grayscale"
                    style={{ backgroundImage: `url(${bgImage})` }}
                />

                <div className={`flex w-full ${alignClass.split(' ').map(c => c.replace('items', '')).join(' ')} h-1/3 p-4`}>
                    <h2 className={`text-4xl font-heading font-bold ${colors.textPrimary} leading-tight`}>
                        <TitleRenderer titleStr={title} />
                    </h2>
                </div>

                {/* Área dinâmica de Gráfico ou Imagem Central */}
                <div className="flex-1 flex items-center justify-center relative mt-4">
                    {renderShapeOverlay()}

                    {chartType === 0 ? (
                        <div className="w-48 h-48 rounded-full border-[16px] border-white/10 relative flex items-center justify-center bg-black/50 backdrop-blur-sm z-10">
                            <div className={`absolute inset-0 rounded-full border-[16px] ${colors.border} border-t-transparent border-r-transparent -rotate-45`} />
                            <div className={`absolute top-0 right-0 w-[50%] h-[50%] border-[16px] border-white rounded-tr-full border-l-0 border-b-0`} />
                            <div className="text-center">
                                <span className="text-[10px] uppercase font-bold text-white/50 tracking-widest block mb-1">Impacto</span>
                                <span className={`text-3xl font-black text-white`}>{pseudoRandom(50, 99, 6)}%</span>
                            </div>
                        </div>
                    ) : (
                        <div className={`w-40 h-40 ${colors.primary} bg-opacity-20 backdrop-blur-md rounded-2xl border border-white/20 flex flex-col items-center justify-center z-10 p-4 transform rotate-6`}>
                            <Hexagon className={`w-12 h-12 ${colors.textPrimary} opacity-80 mb-2`} />
                            <span className="text-xl font-bold text-white tracking-wider">CINE PRO</span>
                        </div>
                    )}
                </div>

                <div className="mt-8 flex justify-between items-end relative z-10">
                    <div className="flex gap-1">
                        <div className={`w-3 h-3 ${colors.primary} opacity-50 relative skew-x-[-20deg]`} />
                        <div className={`w-3 h-3 ${colors.primary} relative skew-x-[-20deg]`} />
                        <div className={`w-3 h-3 ${colors.primary} relative skew-x-[-20deg]`} />
                    </div>
                    <p className="text-white/60 text-[10px] text-right max-w-[120px] leading-tight font-medium uppercase tracking-widest border-l-2 border-white/20 pl-2">
                        Post • {Math.floor(Date.now() / 1000000)}
                    </p>
                </div>
            </div>
        );
    }

    // Renderização para Capa de Reels (9:16)
    if (format === 'Capa de Reels') {
        return (
            <div className={`relative overflow-hidden ${colors.bg} rounded-2xl p-6 flex flex-col justify-between isolate group ${className}`}>
                {/* Imagem de background escurecida randômica */}
                <div
                    className="absolute inset-0 bg-cover bg-center sepia-[.2] mix-blend-luminosity -z-20 transition-transform duration-1000 group-hover:scale-105"
                    style={{ backgroundImage: `url(${bgImage})` }}
                />
                <div className={`absolute inset-0 ${bgMixLayer} -z-10`} />

                <div className="flex justify-between items-start z-10 w-full">
                    <p className={`text-[10px] font-mono uppercase tracking-widest border border-white/20 bg-black/40 px-2 py-1 rounded backdrop-blur-md text-white/80`}>
                        {format}
                    </p>
                    <Hexagon className={`w-6 h-6 ${colors.textPrimary}`} />
                </div>

                {renderShapeOverlay()}

                <div className={`mt-auto z-10 flex flex-col ${alignClass.includes('right') ? 'items-end text-right' : alignClass.includes('center') ? 'items-center text-center' : 'items-start'} pb-4`}>
                    <h2 className={`text-[32px] font-heading font-black max-w-[90%] leading-[1.1] mb-6 tracking-tight drop-shadow-2xl`}>
                        <TitleRenderer titleStr={title} />
                    </h2>

                    <button className={`px-6 py-3 ${colors.primary} text-black font-bold text-xs rounded-lg uppercase tracking-wider hover:opacity-90 flex items-center gap-2 shadow-[0_0_20px_-5px_currentColor]`}>
                        {pseudoRandom(0, 1, 7) === 0 ? <Sparkles className="w-4 h-4" /> : <Hexagon className="w-4 h-4 fill-black" />}
                        Saiba Mais
                    </button>
                </div>
            </div>
        );
    }

    // Renderização para Post Único (1:1 ou Flex Header)
    return (
        <div className={`relative overflow-hidden bg-white rounded-2xl flex flex-col isolate ${className}`}>
            <div className="flex-1 p-8 flex flex-col justify-between relative">

                <div
                    className="absolute inset-0 bg-cover bg-center mix-blend-multiply opacity-[0.15] grayscale"
                    style={{ backgroundImage: `url(${bgImage})` }}
                />

                <div className="flex items-center justify-between w-full relative z-10">
                    <div className="text-xs font-bold uppercase tracking-widest text-black/50 border border-black/10 px-3 py-1 rounded-full">Pro Edition</div>
                    <Hexagon className="w-8 h-8 text-black fill-current opacity-80" />
                </div>

                <div className="relative flex-1 flex items-center justify-center my-6">
                    <div className="w-full h-full border-4 border-black/10 border-dashed rounded-[40px] absolute pointer-events-none" />
                    {/* Random Image Thumbnail Inside Post Único */}
                    {pseudoRandom(0, 1, 10) === 1 ? (
                        <div className="w-32 h-32 rounded-full overflow-hidden border-[6px] border-white shadow-xl rotate-12 z-20">
                            <img src={bgImages[pseudoRandom(0, bgImages.length - 1, 11)]} className="w-full h-full object-cover" />
                        </div>
                    ) : null}
                </div>

                <div className="flex justify-end overflow-hidden pointer-events-none absolute right-[-20%] bottom-[-10%] opacity-20">
                    <div className="grid grid-cols-4 gap-2 opacity-50 -rotate-12 scale-150">
                        {Array.from({ length: 16 }).map((_, i) => (
                            <div key={i} className={`w-16 h-16 ${colors.primary} ${i % pseudoRandom(2, 4, 9) === 0 ? 'rounded-full' : 'rounded-tl-3xl'}`} />
                        ))}
                    </div>
                </div>
            </div>

            <div className={`p-8 ${colors.primary} relative z-10 overflow-hidden`}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                <h2 className="text-[38px] font-heading font-black text-black max-w-[95%] leading-[1.05] tracking-tight relative z-20">
                    {title.includes(' ') ? (
                        <>
                            {title.split(' ')[0]}*
                            <br />
                            <span className="font-light tracking-normal opacity-80">—{title.split(' ').slice(1).join(' ')}</span>
                        </>
                    ) : (
                        title
                    )}
                </h2>
            </div>
        </div>
    );
}

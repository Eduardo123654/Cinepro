"use client";

import { useState, useEffect } from "react";
import { Video, Users, Link as LinkIcon, Lock, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { JitsiMeeting } from '@jitsi/react-sdk';

export default function MeetingsPage() {
    const [roomName, setRoomName] = useState("");
    const [userName, setUserName] = useState("Seu Nome Aqui");
    const [isJoined, setIsJoined] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // Using random ID for quick rooms if left empty
    const handleJoin = (e: React.FormEvent) => {
        e.preventDefault();
        if (!roomName.trim()) {
            setRoomName(`Reset-${Math.random().toString(36).substring(7)}`);
        }
        setIsJoined(true);
    };

    if (isJoined) {
        return (
            <div className="h-[calc(100vh-6rem)] md:h-[calc(100vh-4rem)] flex flex-col pt-4 animate-in fade-in duration-700">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h1 className="text-2xl font-bold font-heading flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                            Reunião em Andamento
                        </h1>
                        <p className="text-sm text-muted-foreground flex items-center gap-2">
                            Sala: <span className="font-mono text-white bg-white/5 px-2 py-0.5 rounded text-xs">{roomName || "Reset-Meeting"}</span>
                        </p>
                    </div>
                    <button
                        onClick={() => setIsJoined(false)}
                        className="bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors flex items-center gap-2"
                    >
                        <Phone className="w-4 h-4" /> Sair da Sala
                    </button>
                </div>

                {/* Jitsi Holder */}
                <div className="flex-1 bg-black rounded-3xl overflow-hidden border border-border/50 shadow-2xl relative min-h-[500px]">
                    {isMounted ? (
                        <JitsiMeeting
                            domain="meet.jit.si"
                            roomName={roomName}
                            configOverwrite={{
                                startWithAudioMuted: false,
                                startWithVideoMuted: false,
                                requireDisplayName: true,
                                prejoinPageEnabled: false // Pula a pag pre-join deles, pq nós fizemos a nossa
                            }}
                            interfaceConfigOverwrite={{
                                DISABLE_JOIN_LEAVE_NOTIFICATIONS: true
                            }}
                            userInfo={{
                                displayName: userName,
                                email: 'guest@resetsystem.com'
                            }}
                            onApiReady={(externalApi) => {
                                // optional: run logic here based on externalApi events
                            }}
                            getIFrameRef={(iframeRef) => {
                                iframeRef.style.height = '100%';
                                iframeRef.style.width = '100%';
                            }}
                        />
                    ) : (
                        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                            Carregando Motor de Vídeo...
                        </div>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8 mt-4 pt-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-heading font-bold tracking-tight">Sala de Reuniões</h1>
                    <p className="text-muted-foreground mt-1 text-sm md:text-base">Ambiente de vídeo focado e sem limite de tempo para fechar negócios.</p>
                </div>
                <div className="bg-emerald-500/10 text-emerald-500 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 border border-emerald-500/20">
                    <Lock className="w-4 h-4" /> Criptografado (P2P)
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left - Form */}
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-card/40 border border-border/50 rounded-3xl p-6 md:p-8 backdrop-blur-sm shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-full -z-10" />

                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <Video className="w-5 h-5 text-accent" />
                        Nova Reunião
                    </h2>

                    <form onSubmit={handleJoin} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-xs font-semibold uppercase text-muted-foreground">Seu Nome de Exibição</label>
                            <input
                                type="text"
                                value={userName}
                                onChange={e => setUserName(e.target.value)}
                                className="w-full bg-background border border-border/50 rounded-xl px-4 py-3 text-sm focus:border-accent outline-none font-medium"
                                placeholder="Como os clientes vão te ver"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-semibold uppercase text-muted-foreground">Nome da Sala (Opcional)</label>
                            <div className="relative">
                                <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <input
                                    type="text"
                                    value={roomName}
                                    onChange={e => setRoomName(e.target.value)}
                                    className="w-full bg-background border border-border/50 rounded-xl pl-10 pr-4 py-3 text-sm focus:border-accent outline-none font-mono"
                                    placeholder="Ex: Alinhamento-Clipe-Ambev"
                                />
                            </div>
                            <p className="text-[10px] text-muted-foreground">Se deixar em branco, geraremos uma sala segura aleatória.</p>
                        </div>

                        <button type="submit" className="w-full bg-accent hover:bg-accent/90 text-white shadow-[0_0_20px_rgba(245,158,11,0.3)] font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 mt-2">
                            <Video className="w-5 h-5" />
                            Iniciar Reunião Agora
                        </button>
                    </form>
                </motion.div>

                {/* Right - Info */}
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="flex flex-col gap-4">
                    <div className="bg-[#111] border border-white/5 rounded-3xl p-6 md:p-8 flex-1 flex flex-col justify-center">
                        <h3 className="font-bold text-lg mb-4 text-white">Por que usar a Sala Reset.System?</h3>
                        <ul className="space-y-4">
                            <li className="flex gap-3 text-sm text-white/70">
                                <div className="mt-0.5 bg-accent/20 p-1 rounded-full text-accent shrink-0"><Users className="w-3 h-3" /></div>
                                <span>Sem limite de 40 minutos. Reuniões de briefing duram quanto precisarem durar.</span>
                            </li>
                            <li className="flex gap-3 text-sm text-white/70">
                                <div className="mt-0.5 bg-accent/20 p-1 rounded-full text-accent shrink-0"><Video className="w-3 h-3" /></div>
                                <span>Vídeo em HD focado na apresentação de portfólio e compartilhamento de tela suave.</span>
                            </li>
                            <li className="flex gap-3 text-sm text-white/70">
                                <div className="mt-0.5 bg-accent/20 p-1 rounded-full text-accent shrink-0"><Lock className="w-3 h-3" /></div>
                                <span>O cliente não precisa instalar nada. É só mandar o link da sala criada e ele entra pelo navegador.</span>
                            </li>
                        </ul>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

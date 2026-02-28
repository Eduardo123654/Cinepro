"use client";

import { ReactNode, useState, useEffect } from "react";
import localforage from 'localforage';
import { Settings } from "lucide-react";

export default function AuthProtectedLayout({ children }: { children: ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [authPassword, setAuthPassword] = useState('');
    const [storedAdminPassword, setStoredAdminPassword] = useState<string | null>(null);
    const [isAuthChecking, setIsAuthChecking] = useState(true);

    useEffect(() => {
        const load = async () => {
            const adminPass = await localforage.getItem('cinesaas_admin_password');
            if (adminPass) {
                setStoredAdminPassword(adminPass as string);
            } else {
                setStoredAdminPassword(null);
            }
            setIsAuthChecking(false);
        };
        load();
    }, []);

    const handleLoginOrSetup = async () => {
        if (!authPassword.trim()) return alert("Digite uma senha válida.");

        if (!storedAdminPassword) {
            await localforage.setItem('cinesaas_admin_password', authPassword);
            setStoredAdminPassword(authPassword);
            setIsAuthenticated(true);
            alert("Senha admin registrada com sucesso!");
        } else {
            if (authPassword === 'RESET') {
                await localforage.removeItem('cinesaas_admin_password');
                setStoredAdminPassword(null);
                setAuthPassword('');
                alert("Sua senha foi resetada! Crie a nova agora.");
            } else if (authPassword === storedAdminPassword) {
                setIsAuthenticated(true);
            } else {
                alert("Senha incorreta.");
            }
        }
    };

    if (isAuthChecking) return <div className="min-h-screen bg-background flex items-center justify-center"><div className="w-8 h-8 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin" /></div>;

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center p-4">
                <div className="bg-[#111] border border-border/20 p-8 rounded-3xl max-w-sm w-full text-center shadow-2xl">
                    <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-rose-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-rose-500/20">
                        <Settings className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold font-heading text-white mb-2">{storedAdminPassword ? "Acesso Restrito" : "Criar Senha Mestre"}</h2>
                    <p className="text-muted-foreground text-sm mb-6">
                        {storedAdminPassword
                            ? "Digite a senha do admin para continuar."
                            : "Defina uma senha única para proteger seu painel construtor."}
                    </p>
                    <input
                        type="password"
                        value={authPassword}
                        onChange={e => setAuthPassword(e.target.value)}
                        className="w-full bg-black/50 border border-border/50 rounded-xl px-4 py-3 text-white mb-4 text-center focus:border-amber-500 transition-colors"
                        placeholder={storedAdminPassword ? "Sua senha..." : "Crie uma senha nova..."}
                        onKeyDown={e => e.key === 'Enter' && handleLoginOrSetup()}
                    />
                    <button onClick={handleLoginOrSetup} className="w-full py-3.5 mt-2 bg-gradient-to-r from-amber-500 to-rose-600 font-bold text-white rounded-xl hover:opacity-90 transition-opacity">
                        {storedAdminPassword ? "Acessar Painel" : "Salvar Senha & Entrar"}
                    </button>
                </div>
            </div>
        );
    }

    return <>{children}</>;
}

"use client";

import { useState, useEffect } from "react";
import { Plus, Wallet, TrendingUp, Calendar, AlertCircle, CheckCircle2, MoreVertical, X, Check } from "lucide-react";
import localforage from "localforage";
import { motion, AnimatePresence } from "framer-motion";

interface Bill {
    id: string;
    name: string;
    totalInstallments: number;
    paidInstallments: number;
    valuePerInstallment: number;
    dueDate: string; // Day of the month or full date
    category: string;
    createdAt: number;
}

export default function FinancesPage() {
    const [bills, setBills] = useState<Bill[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    // Form State
    const [newBill, setNewBill] = useState<Partial<Bill>>({
        totalInstallments: 1,
        paidInstallments: 0,
        valuePerInstallment: 0,
        category: "Equipamento",
    });

    useEffect(() => {
        loadBills();
    }, []);

    const loadBills = async () => {
        try {
            const stored = await localforage.getItem<Bill[]>("cinesaas_bills");
            if (stored) {
                setBills(stored);
            }
        } catch (error) {
            console.error("Erro ao carregar contas:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const saveBills = async (updatedBills: Bill[]) => {
        try {
            await localforage.setItem("cinesaas_bills", updatedBills);
            setBills(updatedBills);
        } catch (error) {
            console.error("Erro ao salvar contas:", error);
        }
    };

    const handleAddBill = () => {
        if (!newBill.name || !newBill.valuePerInstallment || !newBill.dueDate) return;

        const bill: Bill = {
            id: Date.now().toString(),
            name: newBill.name,
            totalInstallments: Number(newBill.totalInstallments) || 1,
            paidInstallments: Number(newBill.paidInstallments) || 0,
            valuePerInstallment: Number(newBill.valuePerInstallment),
            dueDate: newBill.dueDate,
            category: newBill.category || "Outros",
            createdAt: Date.now(),
        };

        const updated = [bill, ...bills];
        saveBills(updated);
        setIsAddModalOpen(false);
        setNewBill({ totalInstallments: 1, paidInstallments: 0, valuePerInstallment: 0, category: "Equipamento" });
    };

    const handleDelete = (id: string) => {
        if (confirm("Tem certeza que deseja apagar esta conta?")) {
            const updated = bills.filter(b => b.id !== id);
            saveBills(updated);
        }
    };

    const handlePayInstallment = (id: string) => {
        const updated = bills.map(bill => {
            if (bill.id === id && bill.paidInstallments < bill.totalInstallments) {
                return { ...bill, paidInstallments: bill.paidInstallments + 1 };
            }
            return bill;
        });
        saveBills(updated);
    };

    // Resumo Financeiro
    const totalCurrentMonth = bills
        .filter(b => b.paidInstallments < b.totalInstallments)
        .reduce((acc, curr) => acc + curr.valuePerInstallment, 0);

    const totalRemainingDebt = bills
        .filter(b => b.paidInstallments < b.totalInstallments)
        .reduce((acc, curr) => acc + (curr.valuePerInstallment * (curr.totalInstallments - curr.paidInstallments)), 0);

    const formatCurrency = (val: number) => {
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
    };

    if (isLoading) {
        return <div className="p-8 flex items-center justify-center h-full"><div className="w-8 h-8 rounded-full border-2 border-accent border-t-transparent animate-spin" /></div>;
    }

    return (
        <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-heading font-bold tracking-tight flex items-center gap-2">
                        <Wallet className="w-8 h-8 text-emerald-500" />
                        Finanças & Contas a Pagar
                    </h1>
                    <p className="text-muted-foreground mt-1 text-sm md:text-base">Controle seus parcelamentos, boletos e despesas da produtora de forma impecável.</p>
                </div>
                <button
                    onClick={() => setIsAddModalOpen(true)}
                    className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-semibold transition-all shadow-[0_0_20px_-5px_rgba(16,185,129,0.4)]"
                >
                    <Plus className="w-5 h-5" />
                    Nova Conta
                </button>
            </header>

            {/* Cards de Resumo */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-card/60 backdrop-blur-xl border border-border/50 rounded-3xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-muted-foreground font-medium text-sm">Compromissos do Mês</h3>
                        <div className="p-2 bg-rose-500/10 rounded-lg"><TrendingUp className="w-4 h-4 text-rose-500" /></div>
                    </div>
                    <p className="text-4xl font-heading font-bold">{formatCurrency(totalCurrentMonth)}</p>
                    <p className="text-xs text-muted-foreground mt-2">Soma das parcelas ativas este mês</p>
                </div>

                <div className="bg-card/60 backdrop-blur-xl border border-border/50 rounded-3xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-muted-foreground font-medium text-sm">Dívida Total Restante</h3>
                        <div className="p-2 bg-amber-500/10 rounded-lg"><AlertCircle className="w-4 h-4 text-amber-500" /></div>
                    </div>
                    <p className="text-4xl font-heading font-bold">{formatCurrency(totalRemainingDebt)}</p>
                    <p className="text-xs text-muted-foreground mt-2">Valor total sumando todas as parcelas pendentes</p>
                </div>

                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-3xl p-6 shadow-sm flex flex-col justify-center">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-emerald-500 font-medium font-heading">Contas Pagas</h3>
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    </div>
                    <p className="text-sm text-emerald-500/80 leading-relaxed">
                        Mantenha o fluxo de caixa saudável anotando as parcelas assim que forem quitadas.
                    </p>
                </div>
            </div>

            {/* Tabela / Lista de Contas */}
            <div className="bg-card/40 backdrop-blur-xl border border-border/50 rounded-3xl overflow-hidden shadow-xl">
                <div className="px-6 py-5 border-b border-border/50 bg-background/50 flex items-center justify-between">
                    <h2 className="font-semibold flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-muted-foreground" />
                        Lista de Compromissos Ativos
                    </h2>
                </div>

                <div className="p-0">
                    {bills.length === 0 ? (
                        <div className="p-12 text-center flex flex-col items-center justify-center">
                            <Wallet className="w-12 h-12 text-muted-foreground/30 mb-4" />
                            <h3 className="text-lg font-medium text-foreground">Nenhuma conta cadastrada</h3>
                            <p className="text-muted-foreground text-sm mt-1 max-w-sm">Adicione seu primeiro parcelamento de equipamento, software ou fornecedor.</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-border/30">
                            {bills.map((bill) => {
                                const isPaidOff = bill.paidInstallments >= bill.totalInstallments;
                                const progress = (bill.paidInstallments / bill.totalInstallments) * 100;

                                return (
                                    <div key={bill.id} className={`p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-colors hover:bg-white/5 ${isPaidOff ? 'opacity-50 grayscale' : ''}`}>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <span className="text-xs font-bold uppercase tracking-wider text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded">{bill.category}</span>
                                                <h3 className={`font-semibold text-lg ${isPaidOff ? 'line-through' : ''}`}>{bill.name}</h3>
                                            </div>
                                            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                                                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> Vence dia {bill.dueDate}</span>
                                                <span>•</span>
                                                <span className="font-mono">{formatCurrency(bill.valuePerInstallment)} / mês</span>
                                                {isPaidOff && <span className="text-emerald-500 font-bold flex items-center gap-1"><Check className="w-4 h-4" /> QUITADO</span>}
                                            </div>

                                            {/* Barra de Progresso das Parcelas */}
                                            <div className="w-full max-w-md">
                                                <div className="flex justify-between text-xs mb-1">
                                                    <span>Progresso ({bill.paidInstallments}/{bill.totalInstallments})</span>
                                                    <span>{Math.round(progress)}%</span>
                                                </div>
                                                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-emerald-500 transition-all duration-500"
                                                        style={{ width: `${progress}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3 shrink-0">
                                            {!isPaidOff && (
                                                <button
                                                    onClick={() => handlePayInstallment(bill.id)}
                                                    className="bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-500 px-4 py-2 rounded-xl text-sm font-semibold transition-colors flex items-center gap-2"
                                                >
                                                    <CheckCircle2 className="w-4 h-4" />
                                                    Pagar Parcela
                                                </button>
                                            )}
                                            <button
                                                onClick={() => handleDelete(bill.id)}
                                                className="p-2 hover:bg-rose-500/10 text-muted-foreground hover:text-rose-500 rounded-lg transition-colors"
                                                title="Apagar Conta"
                                            >
                                                <X className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>

            {/* Modal de Adicionar Conta */}
            <AnimatePresence>
                {isAddModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-card border border-border/50 rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-2xl relative"
                        >
                            <button onClick={() => setIsAddModalOpen(false)} className="absolute top-6 right-6 text-muted-foreground hover:text-foreground">
                                <X className="w-6 h-6" />
                            </button>

                            <h2 className="text-2xl font-bold font-heading mb-6">Nova Despesa / Conta</h2>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-muted-foreground mb-1">Nome da Conta (Ex: Câmera Sony FX3)</label>
                                    <input
                                        type="text"
                                        className="w-full bg-background border border-border/50 rounded-xl px-4 py-3 text-foreground focus:border-emerald-500 outline-none transition-colors"
                                        placeholder="O que você está pagando?"
                                        value={newBill.name || ""}
                                        onChange={e => setNewBill({ ...newBill, name: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-muted-foreground mb-1">Categoria</label>
                                        <select
                                            className="w-full bg-background border border-border/50 rounded-xl px-4 py-3 text-foreground focus:border-emerald-500 outline-none transition-colors appearance-none"
                                            value={newBill.category}
                                            onChange={e => setNewBill({ ...newBill, category: e.target.value })}
                                        >
                                            <option value="Equipamento">Equipamento</option>
                                            <option value="Software/SaaS">Software / SaaS</option>
                                            <option value="Serviço/Freela">Serviço / Freela</option>
                                            <option value="Imposto">Imposto</option>
                                            <option value="Outros">Outros</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-muted-foreground mb-1">Dia do Vencimento</label>
                                        <input
                                            type="text"
                                            className="w-full bg-background border border-border/50 rounded-xl px-4 py-3 text-foreground focus:border-emerald-500 outline-none transition-colors"
                                            placeholder="Ex: Dia 15"
                                            value={newBill.dueDate || ""}
                                            onChange={e => setNewBill({ ...newBill, dueDate: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-muted-foreground mb-1">Total de Parcelas</label>
                                        <input
                                            type="number"
                                            min="1"
                                            className="w-full bg-background border border-border/50 rounded-xl px-4 py-3 text-foreground focus:border-emerald-500 outline-none transition-colors font-mono"
                                            value={newBill.totalInstallments}
                                            onChange={e => setNewBill({ ...newBill, totalInstallments: Number(e.target.value) })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-muted-foreground mb-1">Parcelas já Pagas</label>
                                        <input
                                            type="number"
                                            min="0"
                                            className="w-full bg-background border border-border/50 rounded-xl px-4 py-3 text-foreground focus:border-emerald-500 outline-none transition-colors font-mono"
                                            value={newBill.paidInstallments}
                                            onChange={e => setNewBill({ ...newBill, paidInstallments: Number(e.target.value) })}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-muted-foreground mb-1">Valor da Parcela (R$)</label>
                                    <input
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        className="w-full bg-background border border-border/50 rounded-xl px-4 py-3 text-foreground focus:border-emerald-500 outline-none transition-colors font-mono text-xl"
                                        placeholder="0.00"
                                        value={newBill.valuePerInstallment || ""}
                                        onChange={e => setNewBill({ ...newBill, valuePerInstallment: Number(e.target.value) })}
                                    />
                                </div>

                                <button
                                    onClick={handleAddBill}
                                    disabled={!newBill.name || !newBill.valuePerInstallment || !newBill.dueDate}
                                    className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl mt-4 transition-colors"
                                >
                                    Salvar Conta
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

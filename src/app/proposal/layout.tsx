import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Gui Dalzoto | Proposta comercial",
    description: "Proposta exclusiva desenvolvida para analisar e entender as necessidades do seu projeto.",
};

export default function ProposalLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}

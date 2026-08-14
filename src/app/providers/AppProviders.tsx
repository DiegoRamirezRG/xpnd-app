import { AuthContextProvider } from "@/features/auth";
import type { ComponentType, ReactNode } from "react";

type Provider = ComponentType<{ children: ReactNode }>;

const providers: Provider[] = [
    AuthContextProvider,
];

function composeProviders(providers: Provider[], children: ReactNode): ReactNode {
    return providers.reduceRight((acc, Provider) => (
        <Provider>{acc}</Provider>
    ), children);
}

interface AppProvidersProps {
    children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
    return composeProviders(providers, children);
}
import { useAuthContext } from "@/features/auth";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export function NotFoundPage() {
    const navigate = useNavigate();
	const { isAuthenticated } = useAuthContext();

    return (
        <main className="relative min-h-screen overflow-hidden bg-background">
            <div aria-hidden="true" className="pointer-events-none absolute -left-48 -top-48 h-[32rem] w-[32rem] rounded-full bg-brand-500/10 blur-[160px]" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 -right-48 h-[32rem] w-[32rem] rounded-full bg-brand-400/5 blur-[160px]" />

            <header className="relative flex items-center justify-between px-6 py-6 lg:px-10">
                <Link to="/" className="group flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-brand-400/20 bg-brand-400/10">
                        <span className="text-sm font-bold text-brand-400"> X </span>
                    </div>

                    <span className="text-sm font-semibold tracking-tight text-text-primary"> XPND </span>
                </Link>

                <Link to={ isAuthenticated ? "/" : "/login" } className="text-sm font-medium text-text-secondary transition-colors hover:text-brand-400">
                    { isAuthenticated ? 'Dashboard' : 'Get started' }
                </Link>
            </header>

            <section className="relative flex min-h-[calc(100vh-5rem)] items-center px-6 pb-16 lg:px-10">
                <div className="mx-auto w-full max-w-7xl">
                    <div className="max-w-3xl">
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-400"> Error 404 </p>

                        <h1 className="mt-5 text-6xl font-semibold tracking-[-0.04em] text-text-primary sm:text-8xl lg:text-9xl">
                            Lost
                            <span className="text-brand-400">.</span>
                        </h1>

                        <p className="mt-6 max-w-xl text-base leading-7 text-text-secondary sm:text-lg">
                            The page you're looking for doesn't exist,
                            has moved, or the address may be incorrect.
                        </p>

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <Link to={ isAuthenticated ? "/" : "/login" } className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-400">
                                { isAuthenticated ? "Back to dashboard" : "Get started" }
                                <ArrowUpRight className="h-4 w-4" />
                            </Link>

                            <button type="button" onClick={() => navigate(-1)} className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-elevated hover:text-text-primary">
                                <ArrowLeft className="h-4 w-4" />
                                Go back
                            </button>
                        </div>
                    </div>

                    <div aria-hidden="true" className="pointer-events-none absolute bottom-10 right-6 hidden select-none lg:block">
                        <span className="text-[18rem] font-bold leading-none tracking-[-0.08em] text-white/[0.025]"> 404 </span>
                    </div>
                </div>
            </section>
        </main>
    );
}
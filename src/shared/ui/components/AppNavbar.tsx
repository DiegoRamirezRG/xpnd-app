import { useEffect, useRef, useState } from "react";
import {
    ChevronDown,
    LogOut,
    Menu,
    Settings,
    User,
} from "lucide-react";

import { useAuthContext } from "@/features/auth/hooks/useAuthContext";

const dropdownItemClasses = "flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-sm text-text-secondary transition-colors hover:bg-surface hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/30";

interface AppNavbarProps {
	isSidebarOpen: boolean;
	onToggleSidebar: () => void;
}

export function AppNavbar({ isSidebarOpen, onToggleSidebar }: AppNavbarProps) {
    const { user, signOut } = useAuthContext();

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target as Node)
            ) {
                setIsMenuOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleLogout = async () => {
        try {
            await signOut();
        } catch (error) {
            console.error("Failed to logout:", error);
        }
    };

    const displayName =
        user?.user_metadata?.full_name ??
        user?.user_metadata?.name ??
        "User";

    const email = user?.email ?? "";
    const avatarUrl = user?.user_metadata?.avatar_url;

    const initials = displayName
        .split(" ")
        .map((name: string) => name.charAt(0))
        .slice(0, 2)
        .join("")
        .toUpperCase();

    return (
        <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
            <nav className="flex h-16 items-center justify-between px-4 sm:px-6">
                <div className="flex items-center gap-4">
                    <button
                        type="button"
						onClick={onToggleSidebar}
						aria-label={
							isSidebarOpen
								? "Close navigation"
								: "Open navigation"
						}
						aria-expanded={isSidebarOpen}
                        className="flex cursor-pointer items-center justify-center rounded-xl p-2 text-text-secondary transition-colors hover:bg-surface hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/30"
                    >
                        <Menu 
							className={[
								"h-5 w-5 transition-transform duration-300",
								!isSidebarOpen && "rotate-90",
							].filter(Boolean).join(" ")}
						/>
                    </button>

                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/10 ring-1 ring-brand-400/20">
                            <span className="text-sm font-semibold text-brand-400">
                                X
                            </span>
                        </div>

                        <span className="text-lg font-semibold tracking-tight text-text-primary">
                            XPND
                        </span>
                    </div>
                </div>

                <div ref={menuRef} className="relative">
                    <button
                        type="button"
                        onClick={() => setIsMenuOpen((current) => !current)}
                        aria-expanded={isMenuOpen}
                        aria-haspopup="menu"
                        className="flex cursor-pointer items-center gap-3 rounded-xl px-4 py-2 text-text-secondary transition-colors hover:bg-surface hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/30"
                    >
                        <div className="hidden text-right sm:block">
                            <p className="text-sm font-medium text-text-primary">
                                {displayName}
                            </p>

                            <p className="max-w-48 truncate text-xs text-text-muted">
                                {email}
                            </p>
                        </div>

                        <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-border bg-surface">
                            {avatarUrl ? (
                                <img
                                    src={avatarUrl}
                                    alt={displayName}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <span className="text-xs font-semibold text-brand-400">
                                    {initials}
                                </span>
                            )}
                        </div>

                        <ChevronDown
                            className={[
                                "hidden h-4 w-4 text-text-muted transition-transform sm:block",
                                isMenuOpen && "rotate-180",
                            ]
                                .filter(Boolean)
                                .join(" ")}
                        />
                    </button>

                    {isMenuOpen && (
                        <div className="absolute right-0 mt-2 w-72 overflow-hidden rounded-2xl border border-border bg-surface/95 shadow-2xl shadow-black/30 backdrop-blur-2xl">
                            <div className="border-b border-border px-4 py-3">
                                <p className="text-sm font-medium text-text-primary">
                                    {displayName}
                                </p>

                                <p className="mt-1 truncate text-xs text-text-muted">
                                    {email}
                                </p>
                            </div>

                            <div className="p-2">
                                <button
                                    type="button"
                                    className={dropdownItemClasses}
                                >
                                    <User className="h-4 w-4" />
                                    Profile
                                </button>

                                <button
                                    type="button"
                                    className={dropdownItemClasses}
                                >
                                    <Settings className="h-4 w-4" />
                                    Settings
                                </button>
                            </div>

                            <div className="border-t border-border p-2">
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-sm text-danger transition-colors hover:bg-danger/10 hover:text-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger/30"
                                >
                                    <LogOut className="h-4 w-4" />
                                    Sign out
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </nav>
        </header>
    );
}
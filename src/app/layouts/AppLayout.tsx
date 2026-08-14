import { useState } from "react";
import { Outlet } from "react-router-dom";

import { AppFooter } from "@/shared/ui/components/AppFooter";
import { AppNavbar } from "@/shared/ui/components/AppNavbar";
import { AppSidebar } from "@/shared/ui/components/AppSidebar";

export const AppLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const toggleSidebar = () => {
        setIsSidebarOpen((current) => !current);
    }

    return (
        <div className="flex min-h-screen flex-col bg-background text-text-primary">
            <AppNavbar isSidebarOpen={isSidebarOpen} onToggleSidebar={toggleSidebar}/>

            <div className="flex">
                <AppSidebar isOpen={isSidebarOpen} onClose={toggleSidebar}/>

                <div className="flex min-h-[calc(100vh-4rem)] min-w-0 flex-1 flex-col">
                    <main className="flex-1">
                        <Outlet />
                    </main>

                    <AppFooter />
                </div>
            </div>
        </div>
    )
}

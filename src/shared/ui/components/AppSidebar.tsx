import { NavLink } from "react-router-dom";
import { ArrowLeftRight, CreditCard, LayoutDashboard, Settings } from "lucide-react";

const navigation = [
	{
		label: "Overview",
		to: "/",
		icon: LayoutDashboard,
	},
	{
		label: "Accounts",
		to: "/accounts",
		icon: CreditCard,
	},
	{
		label: "Transactions",
		to: "/transactions",
		icon: ArrowLeftRight,
	},
	{
		label: "Settings",
		to: "/settings",
		icon: Settings,
	},
];

interface AppSidebarProps {
	isOpen: boolean;
	onClose: () => void;
}

export const AppSidebar = ({ isOpen, onClose }: AppSidebarProps) => {
	return (
		<>
			<aside
				className={[
					"fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] w-64 overflow-hidden",
					"border-r border-border bg-background/95 backdrop-blur-xl",
					"transition-transform duration-300 ease-in-out",
					"lg:sticky lg:top-16 lg:z-30",
					"lg:transition-[width]",
					isOpen
						? "translate-x-0"
						: "-translate-x-full",
					isOpen
						? "lg:w-64"
						: "lg:w-0",
					"lg:translate-x-0",
				].join(" ")}
			>
				<div className="flex h-full min-h-[calc(100vh-4rem)] flex-col">
					<nav className="flex-1 space-y-1 p-4">
						{
							navigation.map((item) => {
								const Icon = item.icon;

								return (
									<NavLink
										key={item.to}
										to={item.to}
										onClick={onClose}
										className={({ isActive }) => {
											const baseClasses = "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition";
											const activeClasses = "bg-brand-500/10 text-brand-400";
											const inactiveClasses = "text-text-secondary hover:bg-surface hover:text-text-primary";

											return [
												baseClasses,
												isActive ? activeClasses : inactiveClasses,
											].join(" ");
										}}
									>
										<Icon className="h-5 w-5" />
										<span>{item.label}</span>
									</NavLink>
								);
							})
						}
					</nav>

					<div className="border-t border-border p-4 lg:hidden">
						<p className="text-xs text-text-muted">
							XPND
						</p>
						<p className="mt-1 text-xs text-text-muted/60">
							Personal finance
						</p>
					</div>
				</div>
			</aside>

			{isOpen && (
				<button
					type="button"
					aria-label="Close navigation"
					onClick={onClose}
					className="fixed inset-0 top-16 z-30 bg-black/40 lg:hidden"
				/>
			)}
		</>
	);
};
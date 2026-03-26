import { Truck, Users, Package, Tag } from "lucide-react";
import React from "react";
import { useActiveTab } from "../context/ActiveTabContext";

type MenuItem = {
	name: string;
	icon: React.ElementType;
};

const menu: MenuItem[] = [
	{ name: "Summary", icon: Package },
	{ name: "Inventory Report", icon: Package },
	{ name: "Customer Report", icon: Users },
	{ name: "Supplier Report", icon: Truck },
	{ name: "Brand Report", icon: Tag },
];

interface SidebarProps {
	collapsed: boolean;
	setCollapsed: (collapsed: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, setCollapsed }) => {
	const { activeTab, setActiveTab } = useActiveTab();
	return (
		   <div
			   className={`fixed top-0 left-0 h-screen p-4 shadow-lg transition-all duration-300 ease-in-out border-r flex flex-col items-center z-30 ${collapsed ? "w-20" : "w-64"}`}
			   style={{
				   background: "hsl(var(--sidebar-background))",
				   color: "hsl(var(--sidebar-foreground))",
				   borderColor: "hsl(var(--sidebar-border))"
			   }}
		   >
			<div className="relative w-full flex flex-col items-center">
				<button
					className="absolute right-[-28px] top-4 p-1 rounded bg-black text-white hover:bg-black/90 transition-colors16"
					onClick={() => setCollapsed(!collapsed)}
					title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
				>
					<svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-chevrons-left">
						{collapsed ? (
							<polyline points="13 7 18 12 13 17" />
							
						) : (
							<polyline points="11 17 6 12 11 7" />
						)}
					</svg>
				</button>
				<h1
					className={`text-2xl font-semibold mb-5 tracking-wide drop-shadow transition-all duration-300 flex items-center ${collapsed ? "justify-center" : "gap-2"}`}
					style={{ color: "hsl(var(--warning))" }}
				>
					<img
						src="https://www.stratsync.ai/images/logo_.png"
						alt="StratSync logo"
						className="w-7 h-7 object-contain"
					/>
					<span
						className={`transition-all duration-300 whitespace-nowrap ${collapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100 w-auto"}`}
					>
						StratSync
					</span>
				</h1>
				<div className="flex flex-col w-full items-center">
					{menu.map((item) => (
						<div
							key={item.name}
							onClick={() => setActiveTab(item.name)}
							className={`flex items-center ${collapsed ? "justify-center" : ""} gap-2 p-2 rounded-lg cursor-pointer mb-2 font-medium transition-all duration-200 ease-in-out w-full
								${activeTab === item.name
									? "shadow-md scale-[1.04]"
									: "hover:bg-[hsl(var(--sidebar-accent))] hover:text-[hsl(var(--warning))]"}
							`}
							style={activeTab === item.name
								? {
										background: "hsl(var(--warning))",
										color: "hsl(var(--warning-foreground))"
									}
								: {}}
						>
							<item.icon size={20} className="mr-1" />
							{!collapsed && <span className="truncate">{item.name}</span>}
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default Sidebar;

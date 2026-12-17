import {
  LayoutDashboard,
  Ticket,
  PlusCircle,
  Users,
  UserRound,
  Tags,
  LogOut,
} from "lucide-react";
import type { ElementType } from "react";
import { NavLink } from "react-router-dom";

type UserRole = "customer" | "agent" | "admin";
type NavItem = {
  label: string;
  path: string;
  icon: ElementType;
};

const navigation: Record<UserRole, NavItem[]> = {
  customer: [
    {
      label: "Dashboard",
      path: "/customer/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "My Tickets",
      path: "/customer/tickets",
      icon: Ticket,
    },
    {
      label: "Create Ticket",
      path: "/customer/create-ticket",
      icon: PlusCircle,
    },
    {
      label: "Profile",
      path: "/profile",
      icon: UserRound,
    },
  ],

  agent: [
    {
      label: "Dashboard",
      path: "/agent/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Assigned Tickets",
      path: "/agent/assigned-tickets",
      icon: Ticket,
    },
    // {
    //   label: "All Tickets",
    //   path: "/admin/tickets",
    //   icon: Inbox,
    // },
    {
      label: "Profile",
      path: "/profile",
      icon: UserRound,
    },
  ],

  admin: [
    {
      label: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "All Tickets",
      path: "/admin/tickets",
      icon: Ticket,
    },
    {
      label: "Users",
      path: "/admin/users",
      icon: Users,
    },
    {
      label: "Agents",
      path: "/admin/agents",
      icon: Users,
    },
    {
      label: "Categories",
      path: "/admin/categories",
      icon: Tags,
    },
    {
      label: "Profile",
      path: "/profile",
      icon: UserRound,
    },
  ],
};

type SidebarProps = {
  role: UserRole;
  onLogout: () => void;
};

const Sidebar = ({ role, onLogout }: SidebarProps) => {
  const navItems = navigation[role];

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-border bg-white px-4 py-6">

      {/* Logo */}
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white font-bold">
          S
        </div>

        <span className="text-xl font-bold text-brand">
          Servora
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-brand text-white"
                    : "text-gray-600 hover:bg-brand-soft hover:text-brand"
                }`
              }
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Logout */}
      <button
        onClick={onLogout}
        className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-gray-600 transition-colors hover:bg-red-50 hover:text-red-600"
      >
        <LogOut size={19} />
        <span>Logout</span>
      </button>

    </aside>
  )
};


export default Sidebar;
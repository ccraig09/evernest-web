"use client";

import { useMemo, useState } from "react";
import {
  CheckSquare,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  MapPin,
  MessageCircle,
  Plus,
  Settings,
  UserRound,
  Search,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { showComingSoonToast } from "@/lib/toast";

export type AppUserRole = "HOST" | "VENDOR" | "ATTENDEE";

export type HeaderUser = {
  name: string;
  role: AppUserRole;
  avatarUrl?: string;
  unreadMessages?: number;
};

export interface AppHeaderProps {
  user?: HeaderUser | null;
  activeLocation?: string;
  onLocationClick?: () => void;
  onSearch?: (value: string) => void;
  onPlannerClick?: () => void;
  onCreateClick?: () => void;
  onLogoClick?: () => void;
  onMessagesClick?: () => void;
  onSignInClick?: () => void;
  onSignOutClick?: () => void;
  onDashboardNavigate?: (role: AppUserRole) => void;
  onSettingsClick?: () => void;
}

export function AppHeader({
  user,
  activeLocation = "San Francisco, CA",
  onLocationClick,
  onSearch,
  onPlannerClick,
  onCreateClick,
  onLogoClick,
  onMessagesClick,
  onSignInClick,
  onSignOutClick,
  onDashboardNavigate,
  onSettingsClick,
}: AppHeaderProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const canCreate = useMemo(
    () => !!user && (user.role === "HOST" || user.role === "VENDOR"),
    [user]
  );

  const initials = user?.name
    ?.split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const submitSearch = () => {
    const value = searchTerm.trim();
    if (value.length === 0) return;
    if (onSearch) {
      onSearch(value);
    } else {
      showComingSoonToast("Search");
    }
  };

  return (
    <header className="h-16 fixed top-0 left-0 right-0 bg-black/90 backdrop-blur-md border-b border-neutral-800 z-[40] flex items-center px-4 md:px-6 justify-between">
      {/* Left: Logo + Location + Search */}
      <div className="flex items-center gap-8">
        {/* Logo */}
        <button
          type="button"
          onClick={onLogoClick}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-neon-blue rounded-lg flex items-center justify-center font-bold text-xl text-black shadow-[0_0_15px_rgba(250,204,21,0.4)]">
            U
          </div>
          <span className="text-white text-2xl font-bold tracking-tight hidden sm:block">
            Unifyr
          </span>
        </button>

        {/* Location & Search */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            type="button"
            onClick={onLocationClick}
            className="flex items-center gap-2 bg-neutral-900 px-3 py-1.5 rounded-full border border-neutral-800 hover:border-neutral-600 transition-colors cursor-pointer"
          >
            <MapPin size={14} className="text-primary" />
            <span className="text-white text-sm font-medium">
              {activeLocation}
            </span>
          </button>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitSearch();
            }}
            className="relative"
          >
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500"
            />
            <Input
              type="text"
              placeholder="Search events, hosts, or categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-neutral-900 border border-neutral-800 text-white text-sm rounded-full pl-10 pr-4 py-2 w-80 focus:outline-none focus:border-primary transition-colors"
            />
          </form>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-4">
        {/* Messages */}
        <button
          onClick={onMessagesClick}
          className="text-white hover:text-primary transition-colors relative hidden md:block"
        >
          <MessageCircle size={20} />
          {(user?.unreadMessages ?? 0) > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-neon-blue text-[10px] flex items-center justify-center rounded-full text-white animate-pulse">
              {Math.min(user?.unreadMessages ?? 0, 9)}
            </span>
          )}
        </button>

        {/* Planner */}
        <button
          onClick={onPlannerClick}
          className="text-white hover:text-primary transition-colors relative flex items-center gap-2"
        >
          <CheckSquare size={20} />
          <span className="hidden md:inline text-sm font-medium">Planner</span>
        </button>

        {/* Create Button - only for hosts/vendors */}
        {canCreate && (
          <Button
            type="button"
            onClick={onCreateClick}
            className="hidden md:flex items-center gap-2 text-black bg-white hover:bg-neutral-200 px-4 py-2 rounded-full transition-colors shadow-lg shadow-white/10"
          >
            <Plus size={16} strokeWidth={3} />
            <span className="text-xs font-bold uppercase tracking-wide">
              Create
            </span>
          </Button>
        )}

        {/* Divider */}
        <div className="h-6 w-px bg-neutral-800 mx-2 hidden md:block" />

        {/* User Menu or Sign In */}
        {user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-3 cursor-pointer group focus:outline-none">
                <div className="text-right hidden md:block">
                  <div className="text-white text-sm font-medium group-hover:text-primary transition-colors">
                    {user.name}
                  </div>
                  <div className="text-neutral-500 text-xs">{user.role}</div>
                </div>
                <Avatar className="w-9 h-9 border border-neutral-700">
                  {user.avatarUrl ? (
                    <AvatarImage src={user.avatarUrl} alt={user.name} />
                  ) : (
                    <AvatarFallback className="bg-neutral-800 text-neutral-400">
                      {initials || <UserRound size={20} />}
                    </AvatarFallback>
                  )}
                </Avatar>
                <ChevronDown
                  size={14}
                  className="text-neutral-500 hidden md:block"
                />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              sideOffset={8}
              className="w-56 bg-neutral-900 border border-neutral-800 rounded-xl shadow-xl overflow-hidden py-1"
            >
              {/* Mobile-only user info */}
              <div className="px-4 py-3 border-b border-neutral-800 md:hidden">
                <div className="font-bold text-white">{user.name}</div>
                <div className="text-xs text-neutral-500">{user.role}</div>
              </div>

              <DropdownMenuItem
                onSelect={() => onDashboardNavigate?.(user.role)}
                className="w-full text-left px-4 py-3 text-sm text-white hover:bg-neutral-800 flex items-center gap-3 transition-colors cursor-pointer"
              >
                <LayoutDashboard size={16} className="text-neon-blue" />
                Dashboard
              </DropdownMenuItem>

              <DropdownMenuItem
                onSelect={onSettingsClick}
                className="w-full text-left px-4 py-3 text-sm text-white hover:bg-neutral-800 flex items-center gap-3 transition-colors cursor-pointer"
              >
                <Settings size={16} className="text-neutral-400" />
                Settings & Profile
              </DropdownMenuItem>

              <DropdownMenuSeparator className="h-px bg-neutral-800 my-1" />

              <DropdownMenuItem
                onSelect={onSignOutClick}
                className="w-full text-left px-4 py-3 text-sm text-red-400 hover:bg-neutral-800 flex items-center gap-3 transition-colors cursor-pointer"
              >
                <LogOut size={16} />
                Log Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <div className="flex items-center gap-3">
            <button
              onClick={onSignInClick}
              className="text-white text-sm font-medium hover:text-primary"
            >
              Log in
            </button>
            <button
              onClick={onSignInClick}
              className="bg-primary text-black px-4 py-2 rounded-full text-sm font-bold hover:bg-[#ffe066] transition-colors shadow-lg shadow-primary/20"
            >
              Sign up
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

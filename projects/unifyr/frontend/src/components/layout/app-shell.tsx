"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AppHeader, type HeaderUser } from "@/components/layout/app-header";
import { AppSidebar, FeedCategory } from "@/components/layout/app-sidebar";
import { MobileNav, MobileNavItem } from "@/components/layout/mobile-nav";
import { EventModal } from "@/components/modals/event-modal";
import { CreateEventModal } from "@/components/modals/create-event-modal";
import { PlannerDrawer } from "@/components/modals/planner-drawer";
import type { EventPreview } from "@/components/shared/event-card";
import { AppChromeContext } from "@/lib/app-chrome-context";
import { useAuth } from "@/lib/auth-context";
import { Skeleton } from "@/components/ui/skeleton";
import { showComingSoonToast } from "@/lib/toast";

export interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const router = useRouter();
  const { user, isLoading, logout } = useAuth();

  const [activeCategory, setActiveCategory] = useState<FeedCategory>("ALL");
  const [activeMobileItem, setActiveMobileItem] =
    useState<MobileNavItem>("home");
  const [location] = useState("San Francisco, CA");
  const [selectedEvent, setSelectedEvent] = useState<EventPreview | null>(null);
  const [isEventModalOpen, setEventModalOpen] = useState(false);
  const [isCreateOpen, setCreateOpen] = useState(false);
  const [isPlannerOpen, setPlannerOpen] = useState(false);

  // Convert auth user to header user format
  const headerUser: HeaderUser | null = useMemo(() => {
    if (!user) return null;
    return {
      name: user.name,
      role: user.role,
      avatarUrl: user.avatarUrl,
      unreadMessages: 0, // TODO: fetch from API
    };
  }, [user]);

  const chromeValue = useMemo(
    () => ({
      openEventPreview: (event: EventPreview) => {
        setSelectedEvent(event);
        setEventModalOpen(true);
      },
    }),
    []
  );

  const handleSignOut = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // Show loading skeleton while auth is initializing
  if (isLoading) {
    return (
      <div className="min-h-screen bg-black text-white font-sans">
        {/* Header skeleton */}
        <header className="h-16 fixed top-0 left-0 right-0 z-40 flex items-center border-b border-neutral-800 bg-black/90 px-4 md:px-6">
          <div className="flex flex-1 items-center gap-8">
            <Skeleton className="h-8 w-8 rounded-lg" />
            <Skeleton className="hidden h-8 w-24 rounded md:block" />
            <Skeleton className="hidden h-8 w-32 rounded-full lg:block" />
            <Skeleton className="hidden h-10 flex-1 max-w-80 rounded-full lg:block" />
          </div>
          <div className="flex items-center gap-4">
            <Skeleton className="h-5 w-5 rounded hidden md:block" />
            <Skeleton className="h-5 w-20 rounded hidden md:block" />
            <Skeleton className="h-9 w-9 rounded-full" />
          </div>
        </header>

        {/* Content skeleton */}
        <div className="pt-16 md:pl-64">
          <aside className="w-64 hidden md:block fixed left-0 top-0 h-screen bg-black border-r border-neutral-800 pt-20 px-4">
            <div className="space-y-2">
              <Skeleton className="h-12 w-full rounded-xl mb-4" />
              {Array.from({ length: 7 }).map((_, i) => (
                <Skeleton key={i} className="h-10 w-full rounded-xl" />
              ))}
            </div>
          </aside>
          <main className="min-h-screen px-4 pt-6 pb-12 md:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto space-y-10">
              {/* TopPicks skeleton */}
              <div className="space-y-4">
                <Skeleton className="h-6 w-32" />
                <div className="flex gap-3">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <Skeleton key={i} className="h-8 w-24 rounded-full" />
                  ))}
                </div>
                <div className="flex gap-4 overflow-hidden">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton
                      key={i}
                      className="h-[380px] w-[260px] rounded-2xl shrink-0"
                    />
                  ))}
                </div>
              </div>
              {/* Discover grid skeleton */}
              <div className="space-y-6">
                <Skeleton className="h-6 w-40" />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <Skeleton
                      key={i}
                      className="aspect-[9/16] w-full rounded-2xl"
                    />
                  ))}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <AppChromeContext.Provider value={chromeValue}>
      <div className="min-h-screen bg-black text-white font-sans selection:bg-primary selection:text-black">
        <AppHeader
          user={headerUser}
          activeLocation={location}
          onLocationClick={() => showComingSoonToast("Location selector")}
          onPlannerClick={() => setPlannerOpen(true)}
          onCreateClick={() => setCreateOpen(true)}
          onLogoClick={() => {
            setActiveMobileItem("home");
            router.push("/");
          }}
          onMessagesClick={() => showComingSoonToast("Messages")}
          onSettingsClick={() => showComingSoonToast("Settings")}
          onDashboardNavigate={(role) => {
            switch (role) {
              case "HOST":
                router.push("/dashboard/host");
                break;
              case "VENDOR":
                router.push("/dashboard/vendor");
                break;
              default:
                router.push("/dashboard/attendee");
            }
          }}
          onSignInClick={() => router.push("/auth")}
          onSignOutClick={handleSignOut}
        />

        <AppSidebar
          activeCategory={activeCategory}
          onSelectCategory={(category) => {
            setActiveCategory(category);
            if (category !== "ALL") {
              showComingSoonToast("Category filtering");
            }
          }}
        />

        <main className="pt-16 md:pl-64 min-h-screen pb-12">{children}</main>

        <MobileNav
          activeItem={activeMobileItem}
          onSelectItem={setActiveMobileItem}
          onCreateClick={() => setCreateOpen(true)}
          onPlannerClick={() => setPlannerOpen(true)}
        />
      </div>

      <EventModal
        open={isEventModalOpen}
        onOpenChange={(open) => {
          setEventModalOpen(open);
          if (!open) {
            setSelectedEvent(null);
          }
        }}
        event={selectedEvent}
        onAddTodo={(text, eventId) => {
          console.log("TODO: Add to planner:", text, eventId);
          // Open planner drawer and add the todo
          setPlannerOpen(true);
        }}
      />
      <CreateEventModal open={isCreateOpen} onOpenChange={setCreateOpen} />
      <PlannerDrawer open={isPlannerOpen} onOpenChange={setPlannerOpen} />
    </AppChromeContext.Provider>
  );
}

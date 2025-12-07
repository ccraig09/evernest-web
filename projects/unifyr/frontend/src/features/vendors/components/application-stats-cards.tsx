"use client";

import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useVendorApplications } from "../hooks/use-vendor-applications";

/**
 * ApplicationStatsCards
 *
 * Displays application statistics for the vendor dashboard.
 */
export function ApplicationStatsCards() {
  const { data: applications, isLoading, error } = useVendorApplications();

  if (isLoading) {
    return (
      <section className="grid gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i} className="rounded-3xl border border-white/10 bg-black/40 p-5">
            <Skeleton className="h-3 w-20 bg-neutral-700" />
            <Skeleton className="mt-3 h-8 w-16 bg-neutral-700" />
          </Card>
        ))}
      </section>
    );
  }

  if (error) {
    return (
      <section className="rounded-3xl border border-red-500/30 bg-red-500/10 p-6 text-red-400">
        <p>Failed to load application stats.</p>
      </section>
    );
  }

  const stats = {
    pending: applications?.filter((a) => a.status === "PENDING").length ?? 0,
    approved: applications?.filter((a) => a.status === "APPROVED").length ?? 0,
    rejected: applications?.filter((a) => a.status === "REJECTED").length ?? 0,
  };

  return (
    <section className="grid gap-4 md:grid-cols-3">
      <Card className="rounded-3xl border border-white/10 bg-black/40 p-5 text-white">
        <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Pending</p>
        <p className="mt-3 text-3xl font-semibold">{stats.pending}</p>
      </Card>
      <Card className="rounded-3xl border border-white/10 bg-black/40 p-5 text-white">
        <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Approved</p>
        <p className="mt-3 text-3xl font-semibold">{stats.approved}</p>
      </Card>
      <Card className="rounded-3xl border border-white/10 bg-black/40 p-5 text-white">
        <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Declined</p>
        <p className="mt-3 text-3xl font-semibold">{stats.rejected}</p>
      </Card>
    </section>
  );
}


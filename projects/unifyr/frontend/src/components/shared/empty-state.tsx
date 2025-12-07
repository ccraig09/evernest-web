"use client";

import { Calendar, Search, Users, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {icon && (
        <div className="w-16 h-16 rounded-full bg-neutral-800 flex items-center justify-center mb-6">
          {icon}
        </div>
      )}
      
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-neutral-400 mb-6 max-w-md">{description}</p>
      
      {action && (
        <Button
          onClick={action.onClick}
          className="bg-primary text-black hover:bg-[#ffe066]"
        >
          {action.label}
        </Button>
      )}
    </div>
  );
}

export function NoEventsEmpty({ onExplore }: { onExplore?: () => void }) {
  return (
    <EmptyState
      icon={<Calendar className="w-8 h-8 text-neutral-500" />}
      title="No events found"
      description="There are no events matching your criteria. Try adjusting your filters or check back later for new events."
      action={onExplore ? { label: "Explore All Events", onClick: onExplore } : undefined}
    />
  );
}

export function NoSearchResultsEmpty({ query, onClear }: { query: string; onClear?: () => void }) {
  return (
    <EmptyState
      icon={<Search className="w-8 h-8 text-neutral-500" />}
      title={`No results for "${query}"`}
      description="We couldn't find any events matching your search. Try different keywords or browse all events."
      action={onClear ? { label: "Clear Search", onClick: onClear } : undefined}
    />
  );
}

export function NoAttendeesEmpty() {
  return (
    <EmptyState
      icon={<Users className="w-8 h-8 text-neutral-500" />}
      title="No attendees yet"
      description="Be the first to RSVP to this event and join the community!"
    />
  );
}

export function NoSuggestionsEmpty() {
  return (
    <EmptyState
      icon={<Sparkles className="w-8 h-8 text-neutral-500" />}
      title="No suggestions available"
      description="We're working on personalized suggestions for you. Check back soon!"
    />
  );
}

export function EmptyEventsList({ onRefresh }: { onRefresh?: () => void }) {
  return (
    <div className="col-span-full">
      <EmptyState
        icon={<Calendar className="w-8 h-8 text-neutral-500" />}
        title="No events in this category"
        description="There are no events in this category right now. Check back later or explore other categories."
        action={onRefresh ? { label: "Refresh", onClick: onRefresh } : undefined}
      />
    </div>
  );
}


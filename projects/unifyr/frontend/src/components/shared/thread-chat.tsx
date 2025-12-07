"use client";

import { useState, useEffect, useRef } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import {
  getThread,
  sendMessage,
  type Thread,
  type Message,
} from "@/lib/api/threads";
import { useAuth } from "@/lib/auth-context";
import { Loader2, Send, MessageCircle, Users } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";

// ============================================================================
// ThreadChat Component
// ============================================================================

interface ThreadChatProps {
  threadId: string;
  className?: string;
}

export function ThreadChat({ threadId, className }: ThreadChatProps) {
  const { user, isAuthenticated } = useAuth();
  const [thread, setThread] = useState<Thread | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [messageText, setMessageText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Load thread on mount
  useEffect(() => {
    async function loadThread() {
      try {
        const data = await getThread(threadId);
        setThread(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load thread");
      } finally {
        setIsLoading(false);
      }
    }

    loadThread();
  }, [threadId]);

  // Scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [thread?.messages]);

  const handleSend = async () => {
    if (!messageText.trim() || !isAuthenticated) return;

    setIsSending(true);

    try {
      const newMessage = await sendMessage(threadId, {
        content: messageText.trim(),
      });

      // Add message to local state
      setThread((prev) =>
        prev
          ? {
              ...prev,
              messages: [...prev.messages, newMessage],
            }
          : null
      );

      setMessageText("");
    } catch (err) {
      toast.error("Failed to send message", {
        description: err instanceof Error ? err.message : "Please try again",
      });
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <div className={cn("flex flex-col rounded-2xl border border-border/40 bg-black/30", className)}>
        <div className="border-b border-border/40 p-4">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="mt-1 h-4 w-32" />
        </div>
        <div className="flex-1 p-4 space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex gap-3">
              <Skeleton className="h-8 w-8 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-12 w-64" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Error state
  if (error || !thread) {
    return (
      <div className={cn("flex flex-col items-center justify-center rounded-2xl border border-border/40 bg-black/30 p-8", className)}>
        <MessageCircle className="h-12 w-12 text-slate-500" />
        <p className="mt-4 text-slate-400">{error || "Thread not found"}</p>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col rounded-2xl border border-border/40 bg-black/30", className)}>
      {/* Header */}
      <div className="border-b border-border/40 p-4">
        <h3 className="font-semibold text-white">{thread.name}</h3>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Users className="h-3 w-3" />
          <span>{thread.event.name}</span>
          <span>·</span>
          <span>{thread.pagination.total} messages</span>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="space-y-4">
          {thread.messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <MessageCircle className="h-10 w-10 text-slate-500" />
              <p className="mt-2 text-sm text-slate-400">
                No messages yet. Start the conversation!
              </p>
            </div>
          ) : (
            thread.messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                isOwn={message.sender.id === user?.id}
              />
            ))
          )}
        </div>
      </ScrollArea>

      {/* Input */}
      {isAuthenticated ? (
        <div className="border-t border-border/40 p-4">
          <div className="flex gap-2">
            <Input
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a message..."
              disabled={isSending}
              className="flex-1 bg-transparent"
            />
            <Button
              onClick={handleSend}
              disabled={!messageText.trim() || isSending}
              size="icon"
              className="shrink-0 bg-primary text-slate-900 hover:bg-[#ffe066]"
            >
              {isSending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      ) : (
        <div className="border-t border-border/40 p-4 text-center text-sm text-slate-400">
          Sign in to participate in this conversation
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MessageBubble Component
// ============================================================================

interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
}

function MessageBubble({ message, isOwn }: MessageBubbleProps) {
  const initials = message.sender.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const timeAgo = formatDistanceToNow(new Date(message.createdAt), {
    addSuffix: true,
  });

  return (
    <div className={cn("flex gap-3", isOwn && "flex-row-reverse")}>
      <Avatar className="h-8 w-8 shrink-0">
        {message.sender.avatarUrl ? (
          <AvatarImage src={message.sender.avatarUrl} alt={message.sender.name} />
        ) : (
          <AvatarFallback className="bg-primary/20 text-primary text-xs">
            {initials}
          </AvatarFallback>
        )}
      </Avatar>

      <div className={cn("max-w-[70%]", isOwn && "text-right")}>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-medium text-slate-300">
            {message.sender.name}
          </span>
          <span className="text-xs text-slate-500">{timeAgo}</span>
        </div>
        <div
          className={cn(
            "rounded-2xl px-4 py-2 text-sm",
            isOwn
              ? "bg-primary text-slate-900"
              : "bg-white/10 text-slate-200"
          )}
        >
          {message.content}
          {message.imageUrl && (
            <img
              src={message.imageUrl}
              alt="Attachment"
              className="mt-2 rounded-lg max-w-full"
            />
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// ThreadList Component
// ============================================================================

interface ThreadListProps {
  eventId: string;
  onSelectThread: (threadId: string) => void;
  selectedThreadId?: string;
  className?: string;
}

export function ThreadList({
  eventId,
  onSelectThread,
  selectedThreadId,
  className,
}: ThreadListProps) {
  const [threads, setThreads] = useState<Thread[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadThreads() {
      try {
        const { threads: eventThreads } = await import("@/lib/api/threads").then(
          (m) => m.getEventThreads(eventId).then((t) => ({ threads: t }))
        );
        setThreads(eventThreads as unknown as Thread[]);
      } catch (err) {
        console.error("Failed to load threads:", err);
      } finally {
        setIsLoading(false);
      }
    }

    loadThreads();
  }, [eventId]);

  if (isLoading) {
    return (
      <div className={cn("space-y-2", className)}>
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-16 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (threads.length === 0) {
    return (
      <div className={cn("flex flex-col items-center justify-center py-8", className)}>
        <MessageCircle className="h-10 w-10 text-slate-500" />
        <p className="mt-2 text-sm text-slate-400">No threads available</p>
      </div>
    );
  }

  return (
    <div className={cn("space-y-2", className)}>
      {threads.map((thread) => (
        <button
          key={thread.id}
          onClick={() => onSelectThread(thread.id)}
          className={cn(
            "w-full rounded-xl border border-border/40 bg-black/30 p-4 text-left transition-colors hover:bg-white/5",
            selectedThreadId === thread.id && "border-primary bg-primary/10"
          )}
        >
          <div className="flex items-center justify-between">
            <span className="font-medium text-white">{thread.name}</span>
            <span className="text-xs text-slate-500">
              {thread.type === "HOST_VENDOR" ? "Vendors" : "Community"}
            </span>
          </div>
          <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">
            <Users className="h-3 w-3" />
            <span>{thread.pagination?.total ?? 0} messages</span>
          </div>
        </button>
      ))}
    </div>
  );
}


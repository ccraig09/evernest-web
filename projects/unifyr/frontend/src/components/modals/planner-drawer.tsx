"use client";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";

interface PlannerTask {
  id: string;
  title: string;
  completed: boolean;
  event?: string;
}

const starterTasks: PlannerTask[] = [
  {
    id: "task-venue",
    title: "Confirm arrival window with host",
    completed: false,
    event: "Neon Nights",
  },
  {
    id: "task-travel",
    title: "Add travel checklist",
    completed: true,
    event: "Night Run Club",
  },
];

export interface PlannerDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PlannerDrawer({ open, onOpenChange }: PlannerDrawerProps) {
  const [tasks, setTasks] = useState(starterTasks);
  const [value, setValue] = useState("");

  const addTask = () => {
    if (!value.trim()) return;
    setTasks((prev) => [
      { id: crypto.randomUUID(), title: value.trim(), completed: false },
      ...prev,
    ]);
    setValue("");
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="border-l border-border/60 bg-[#050505] text-white sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="text-2xl font-semibold">
            Planner & Todos
          </SheetTitle>
          <SheetDescription className="text-slate-400">
            Each checklist item syncs to the future planner service.
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-4">
          <div className="flex gap-2">
            <Input
              value={value}
              onChange={(event) => setValue(event.target.value)}
              placeholder="Add a new task"
              className="bg-white/5"
            />
            <Button onClick={addTask}>Add</Button>
          </div>

          <div className="space-y-3">
            {tasks.map((task) => (
              <label
                key={task.id}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <Checkbox
                  checked={task.completed}
                  onCheckedChange={(checked) =>
                    setTasks((prev) =>
                      prev.map((item) =>
                        item.id === task.id
                          ? { ...item, completed: Boolean(checked) }
                          : item,
                      ),
                    )
                  }
                />
                <div>
                  <p className="text-sm font-medium text-white">{task.title}</p>
                  {task.event ? (
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                      {task.event}
                    </p>
                  ) : null}
                </div>
              </label>
            ))}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

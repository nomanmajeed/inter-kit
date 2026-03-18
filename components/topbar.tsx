"use client";

import * as React from "react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Topbar() {
  const [query, setQuery] = React.useState("");

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/50">
      <div className="mx-auto flex h-16 max-w-[92rem] items-center gap-4 px-4 sm:px-6">
        <div className="flex flex-1 items-center gap-3">
          <div className="text-sm font-semibold text-foreground">Questions</div>
          <div className="hidden h-6 w-px bg-border/70 sm:block" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search modules, topics, questions..."
            aria-label="Search"
          />
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          <Button variant="outline" size="sm">
            + New article
          </Button>
          <div className="h-9 w-9 rounded-full border border-border/80 bg-card shadow-sm" />
        </div>
      </div>
    </header>
  );
}


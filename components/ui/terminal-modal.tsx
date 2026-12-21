"use client";

import { Terminal as TerminalIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Terminal } from "@/components/ui/terminal";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
  DialogHeader,
} from "@/components/ui/dialog";

export function TerminalModal() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="h-9 px-3 rounded-md border-border bg-card/70 hover:bg-muted text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
        >
          <TerminalIcon className="h-3.5 w-3.5 sm:mr-1.5 text-accent" />
          <span className="hidden sm:inline">CLI</span>
          <span className="sr-only">Open Terminal</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="w-full sm:max-w-3xl p-0 border-none bg-transparent shadow-none [&>button]:hidden">
        <DialogHeader className="sr-only">
          <DialogTitle>Interactive Terminal</DialogTitle>
        </DialogHeader>
        <Terminal />
      </DialogContent>
    </Dialog>
  );
}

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
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground hover:bg-transparent">
          <TerminalIcon className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">Open Terminal</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="w-full sm:max-w-4xl p-0 border-none bg-transparent shadow-none [&>button]:hidden">
        <DialogHeader className="sr-only">
          <DialogTitle>Interactive Terminal</DialogTitle>
        </DialogHeader>
        <Terminal />
      </DialogContent>
    </Dialog>
  );
}

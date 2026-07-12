"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { TerminalModal } from "@/components/ui/terminal-modal";
import { projects } from "@/lib/projects";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-40 bg-background/70 backdrop-blur-xl border-b border-border/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link
          href="#home"
          className="font-bold text-xl tracking-tighter hover:text-accent transition-colors"
        >
          MAHMOUD<span className="text-accent">.</span>
        </Link>

        <div className="flex items-center gap-6 md:gap-8">
          <div className="hidden md:flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink
                    asChild
                    className={navigationMenuTriggerStyle()}
                  >
                    <Link href="/#about">About</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger>Work</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                      {projects.map((project) => (
                        <li key={project.slug}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={`/projects/${project.slug}`}
                              className="block select-none space-y-1 rounded-none p-4 leading-none no-underline outline-none transition-all duration-200 ease-out hover:bg-muted/50 hover:pl-5 focus:bg-muted/50"
                            >
                              <div className="text-sm font-bold leading-none mb-2 text-foreground/90 group-hover:text-accent">
                                {project.title}
                              </div>
                              <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground font-normal">
                                {project.description}
                              </p>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink
                    asChild
                    className={navigationMenuTriggerStyle()}
                  >
                    <Link href="/#contact">Contact</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>
          <div className="w-px h-6 bg-border hidden md:block" />
          <div className="flex items-center gap-2">
            <TerminalModal />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}

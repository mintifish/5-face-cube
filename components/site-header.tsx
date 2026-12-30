"use client";

import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { siteLinks } from "@/lib/site-links";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="relative z-20 flex h-18 items-center justify-between px-6 md:h-22 md:px-16">
      {/* Logo */}
      <Link href="/" className="py-3 text-sm font-medium">
        5 Face Cube
      </Link>

      {/* Desktop menu */}
      <nav aria-label="Main" className="hidden gap-8 md:flex">
        {siteLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={pathname === link.href ? "page" : undefined}
            className={cn(
              "py-3 text-sm font-medium transition-colors hover:text-foreground",
              pathname === link.href ? "text-foreground" : "text-muted-foreground",
            )}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Phone menu */}
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Open menu" className="-mr-3 md:hidden">
            <MenuIcon />
          </Button>
        </SheetTrigger>
        <SheetContent className="data-[side=right]:w-full" aria-describedby={undefined}>
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <nav aria-label="Main" className="flex flex-col gap-6 px-6 pt-24">
            {siteLinks.map((link) => (
              <SheetClose key={link.href} asChild>
                <Link href={link.href} className="font-heading text-4xl font-bold tracking-tight">
                  {link.label}
                </Link>
              </SheetClose>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}

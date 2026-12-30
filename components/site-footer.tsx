import Link from "next/link";
import { siteLinks } from "@/lib/site-links";

const linkStyle = "py-2 transition-colors hover:text-foreground";

export function SiteFooter() {
  return (
    <footer className="flex flex-col gap-6 border-t px-6 py-8 text-sm font-medium text-muted-foreground md:px-16 xl:flex-row xl:items-center xl:justify-between">
      {/* Name and copyright */}
      <div className="flex flex-col items-start">
        <Link href="/" className="py-2 text-foreground">
          5 Face Cube
        </Link>
        <p className="font-normal">© 2027 Tian Hrovat. All rights reserved.</p>
      </div>

      {/* Links */}
      <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 md:flex">
        {siteLinks.map((link) => (
          <Link key={link.href} href={link.href} className={linkStyle}>
            {link.label}
          </Link>
        ))}
        <a href="https://github.com/mintifish" className={linkStyle}>
          GitHub
        </a>
        <a href="mailto:tian.hrovat28@gmail.com" className={linkStyle}>
          Email
        </a>
      </nav>
    </footer>
  );
}

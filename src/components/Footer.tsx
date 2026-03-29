import { Code2, UserCircle, Mail } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-8 px-4">
    <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
      <p className="text-sm text-muted-foreground">
        © 2025 <span className="text-foreground font-medium">Mohammed Sinan A R</span>. All rights reserved.
      </p>
      <div className="flex gap-4">
        {[
          { icon: Mail, href: "mailto:mhdsinan1284@gmail.com" },
          { icon: Code2, href: "https://github.com/sinan-1284" },
          { icon: UserCircle, href: "https://www.linkedin.com/in/mhdsinan1284/" },
        ].map((l, i) => (
          <a
            key={i}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <l.icon size={16} />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;


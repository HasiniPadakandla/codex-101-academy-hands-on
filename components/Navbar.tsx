import Link from "next/link";
import { useRouter } from "next/router";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact Us" },
  { href: "/docs", label: "Docs" },
];

export default function Navbar() {
  const { pathname } = useRouter();

  return (
    <nav aria-label="Main navigation" className="border-b border-violet-200 bg-violet-100 px-6 text-violet-950">
      <ul className="mx-auto flex max-w-6xl flex-wrap gap-x-2 py-2">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium underline-offset-4 hover:bg-violet-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-800 aria-[current=page]:underline"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

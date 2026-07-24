"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Inicio" },
    { href: "/cotizar", label: "Cotizar" },
    { href: "/admin", label: "Pedidos" },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-3 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-purple-800 tracking-tight">
            Perro Morado
          </span>
        </Link>

        <div className="flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                pathname === link.href
                  ? "text-purple-800 border-b-2 border-purple-800 pb-1"
                  : "text-gray-600 hover:text-purple-800"
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div className="flex items-center gap-2 ml-4 pl-4 border-l border-gray-200">
            <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
              <span className="text-purple-800 text-xs font-bold">PM</span>
            </div>
            <span className="text-sm text-gray-700">avatar</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

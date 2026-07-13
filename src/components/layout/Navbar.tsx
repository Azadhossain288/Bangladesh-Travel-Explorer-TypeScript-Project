"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Compass, MapPin, PlusCircle, LayoutList, LogOut, User as UserIcon } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import clsx from "clsx";

export default function Navbar() {
  const { user, loading, logout } = useAuth();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const loggedOutLinks = [
    { href: "/", label: "হোম" },
    { href: "/explore", label: "স্পট খুঁজুন" },
    { href: "/about", label: "আমাদের সম্পর্কে" },
  ];

  const loggedInLinks = [
    { href: "/", label: "হোম" },
    { href: "/explore", label: "স্পট খুঁজুন" },
    { href: "/spots/add", label: "স্পট যোগ করুন" },
    { href: "/spots/manage", label: "আমার স্পট" },
    { href: "/about", label: "আমাদের সম্পর্কে" },
  ];

  const links = user ? loggedInLinks : loggedOutLinks;

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 w-full border-b bg-white/90 backdrop-blur transition-shadow",
        scrolled ? "border-slate-200 shadow-sm" : "border-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-bold text-navy">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
            <Compass size={20} />
          </span>
          <span className="text-lg leading-tight">
            Travel<span className="text-primary">Explorer</span>
            <span className="block text-[11px] font-normal text-slate-500">বাংলাদেশ</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                pathname === link.href ? "bg-primary-50 text-primary-700" : "text-slate-600 hover:bg-slate-50 hover:text-primary-700"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          {!loading && !user && (
            <>
              <Link href="/login" className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:text-primary-700">
                লগইন
              </Link>
              <Link
                href="/register"
                className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-primary-600"
              >
                রেজিস্ট্রেশন
              </Link>
            </>
          )}
          {!loading && user && (
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-sm text-slate-600">
                <UserIcon size={16} className="text-primary" />
                {user.name.split(" ")[0]}
              </span>
              <button
                onClick={logout}
                className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-red-50 hover:text-red-600"
              >
                <LogOut size={16} /> লগআউট
              </button>
            </div>
          )}
        </div>

        <button className="lg:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-100 bg-white px-4 pb-4 pt-2 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "rounded-lg px-3 py-2.5 text-sm font-medium",
                  pathname === link.href ? "bg-primary-50 text-primary-700" : "text-slate-600 hover:bg-slate-50"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-slate-100 pt-3">
              {!loading && !user && (
                <>
                  <Link href="/login" className="rounded-lg px-3 py-2.5 text-center text-sm font-medium text-slate-600 hover:bg-slate-50">
                    লগইন
                  </Link>
                  <Link href="/register" className="rounded-xl bg-primary px-3 py-2.5 text-center text-sm font-medium text-white">
                    রেজিস্ট্রেশন
                  </Link>
                </>
              )}
              {!loading && user && (
                <button
                  onClick={logout}
                  className="flex items-center justify-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  <LogOut size={16} /> লগআউট
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

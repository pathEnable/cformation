"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";
import {
    Trophy,
    Menu,
    Home,
    Users,
    Calendar,
    Newspaper,
    Mail,
    LogOut,
    LogIn,
    UserPlus,
    Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

const navLinks = [
    { href: "/", label: "Accueil", icon: Home },
    { href: "/team", label: "Équipe", icon: Users },
    { href: "/matches", label: "Matchs", icon: Calendar },
    { href: "/news", label: "Actualités", icon: Newspaper },
    { href: "/contact", label: "Contact", icon: Mail },
];

export default function Navbar() {
    const pathname = usePathname();
    const { data: session } = useSession();
    const [open, setOpen] = useState(false);

    if (pathname.startsWith("/admin")) return null;

    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 font-heading font-bold text-lg">
                    <Trophy className="h-5 w-5 text-primary" />
                    <span>FC Club</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-1">
                    {navLinks.map((link) => (
                        <Link key={link.href} href={link.href}>
                            <Button
                                variant={pathname === link.href ? "secondary" : "ghost"}
                                size="sm"
                                className="gap-1.5"
                            >
                                <link.icon className="h-4 w-4" />
                                {link.label}
                            </Button>
                        </Link>
                    ))}
                </nav>

                {/* Desktop Auth */}
                <div className="hidden md:flex items-center gap-2">
                    {session ? (
                        <>
                            {session.user?.role === "ADMIN" && (
                                <Link href="/admin">
                                    <Button variant="outline" size="sm" className="gap-1.5">
                                        <Shield className="h-4 w-4" />
                                        Admin
                                    </Button>
                                </Link>
                            )}
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => signOut()}
                                className="gap-1.5"
                            >
                                <LogOut className="h-4 w-4" />
                                Déconnexion
                            </Button>
                        </>
                    ) : (
                        <>
                            <Link href="/login">
                                <Button variant="ghost" size="sm" className="gap-1.5">
                                    <LogIn className="h-4 w-4" />
                                    Connexion
                                </Button>
                            </Link>
                            <Link href="/register">
                                <Button size="sm" className="gap-1.5">
                                    <UserPlus className="h-4 w-4" />
                                    Inscription
                                </Button>
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile Menu */}
                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger asChild className="md:hidden">
                        <Button variant="ghost" size="icon">
                            <Menu className="h-5 w-5" />
                            <span className="sr-only">Menu</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="right" className="w-72">
                        <SheetHeader>
                            <SheetTitle className="flex items-center gap-2">
                                <Trophy className="h-5 w-5 text-primary" />
                                FC Club
                            </SheetTitle>
                        </SheetHeader>
                        <Separator className="my-4" />
                        <nav className="flex flex-col gap-1">
                            {navLinks.map((link) => (
                                <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
                                    <Button
                                        variant={pathname === link.href ? "secondary" : "ghost"}
                                        className="w-full justify-start gap-2"
                                    >
                                        <link.icon className="h-4 w-4" />
                                        {link.label}
                                    </Button>
                                </Link>
                            ))}
                        </nav>
                        <Separator className="my-4" />
                        <div className="flex flex-col gap-1">
                            {session ? (
                                <>
                                    {session.user?.role === "ADMIN" && (
                                        <Link href="/admin" onClick={() => setOpen(false)}>
                                            <Button variant="outline" className="w-full justify-start gap-2">
                                                <Shield className="h-4 w-4" />
                                                Admin
                                            </Button>
                                        </Link>
                                    )}
                                    <Button
                                        variant="ghost"
                                        className="w-full justify-start gap-2"
                                        onClick={() => {
                                            signOut();
                                            setOpen(false);
                                        }}
                                    >
                                        <LogOut className="h-4 w-4" />
                                        Déconnexion
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <Link href="/login" onClick={() => setOpen(false)}>
                                        <Button variant="ghost" className="w-full justify-start gap-2">
                                            <LogIn className="h-4 w-4" />
                                            Connexion
                                        </Button>
                                    </Link>
                                    <Link href="/register" onClick={() => setOpen(false)}>
                                        <Button className="w-full justify-start gap-2">
                                            <UserPlus className="h-4 w-4" />
                                            Inscription
                                        </Button>
                                    </Link>
                                </>
                            )}
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </header>
    );
}

import Link from "next/link";
import {
    Trophy,
    Mail,
    Phone,
    MapPin,
    Facebook,
    Twitter,
    Instagram,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";

const footerLinks = [
    { href: "/team", label: "Équipe" },
    { href: "/matches", label: "Matchs" },
    { href: "/news", label: "Actualités" },
    { href: "/contact", label: "Contact" },
];

export default function Footer() {
    return (
        <footer className="border-t bg-muted/40">
            <div className="mx-auto max-w-6xl px-4 py-12">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {/* Brand */}
                    <div>
                        <Link href="/" className="flex items-center gap-2 font-heading font-bold text-lg mb-3">
                            <Trophy className="h-5 w-5 text-primary" />
                            FC Club
                        </Link>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Passion, détermination et esprit d&apos;équipe. Rejoignez-nous et
                            vivez le football autrement.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="font-heading font-semibold mb-3">Navigation</h3>
                        <ul className="space-y-2">
                            {footerLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-heading font-semibold mb-3">Contact</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 shrink-0" />
                                Stade Municipal, Ville
                            </li>
                            <li className="flex items-center gap-2">
                                <Phone className="h-4 w-4 shrink-0" />
                                +33 1 23 45 67 89
                            </li>
                            <li className="flex items-center gap-2">
                                <Mail className="h-4 w-4 shrink-0" />
                                contact@fcclub.fr
                            </li>
                        </ul>
                        <div className="flex items-center gap-3 mt-4">
                            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                                <Facebook className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                                <Twitter className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                                <Instagram className="h-5 w-5" />
                            </a>
                        </div>
                    </div>
                </div>

                <Separator className="my-8" />

                <div className="text-center text-sm text-muted-foreground">
                    © {new Date().getFullYear()} FC Club. Tous droits réservés.
                </div>
            </div>
        </footer>
    );
}

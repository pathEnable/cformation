"use client";

import Link from "next/link";
import Image from "next/image";
import { Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function HeroSection() {
    return (
        <section className="hero-section relative overflow-hidden min-h-[85vh] flex items-center">
            {/* ── Dynamic Animated Background ── */}
            <div className="hero-bg absolute inset-0 z-0" />

            {/* ── Floating Orbs ── */}
            <div className="hero-orb hero-orb--1" />
            <div className="hero-orb hero-orb--2" />
            <div className="hero-orb hero-orb--3" />
            <div className="hero-orb hero-orb--4" />

            {/* ── Subtle grid pattern overlay ── */}
            <div
                className="absolute inset-0 z-[1] opacity-[0.04]"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
                    backgroundSize: "60px 60px",
                }}
            />

            {/* ── Content ── */}
            <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12 py-16 md:py-0">
                <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
                    {/* ── Left: Text Content ── */}
                    <div className="flex-1 md:max-w-[55%] text-left">
                        <Badge
                            variant="secondary"
                            className="hero-fade-in mb-5 bg-white/10 text-white/90 border-white/20 backdrop-blur-sm text-sm px-4 py-1.5"
                            style={{ animationDelay: "0.1s" }}
                        >
                            ⚽ Saison 2025 – 2026
                        </Badge>

                        <h1
                            className="hero-fade-in font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]"
                            style={{ animationDelay: "0.3s" }}
                        >
                            Bienvenue au{" "}
                            <span className="hero-text-gradient">FC&nbsp;Club</span>
                        </h1>

                        <p
                            className="hero-fade-in mt-5 max-w-lg text-white/70 text-base md:text-lg leading-relaxed"
                            style={{ animationDelay: "0.5s" }}
                        >
                            Passion, détermination et esprit d&apos;équipe. Suivez notre
                            parcours et rejoignez la communauté.
                        </p>

                        <div
                            className="hero-fade-in mt-8 flex flex-wrap items-center gap-3"
                            style={{ animationDelay: "0.7s" }}
                        >
                            <Link href="/matches">
                                <Button
                                    size="lg"
                                    className="gap-2 bg-white text-green-900 font-semibold hover:bg-white/90 shadow-lg shadow-black/20 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]"
                                >
                                    <Calendar className="h-4 w-4" />
                                    Calendrier des matchs
                                </Button>
                            </Link>
                            <Link href="/team">
                                <Button
                                    size="lg"
                                    variant="outline"
                                    className="gap-2 border-white/30 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm transition-all duration-300 hover:border-white/50"
                                >
                                    <Users className="h-4 w-4" />
                                    Découvrir l&apos;équipe
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* ── Right: Club Badge ── */}
                    <div className="flex-1 flex items-center justify-center md:justify-end">
                        <div className="hero-badge-container relative">
                            {/* Glow rings */}
                            <div className="hero-glow-ring hero-glow-ring--outer" />
                            <div className="hero-glow-ring hero-glow-ring--inner" />

                            {/* Badge */}
                            <div className="hero-badge-float relative z-10">
                                <Image
                                    src="/club-badge.svg"
                                    alt="Écusson FC Club"
                                    width={280}
                                    height={336}
                                    className="drop-shadow-2xl w-48 h-auto sm:w-56 md:w-64 lg:w-72"
                                    priority
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>


        </section>
    );
}

import Link from "next/link";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative flex min-h-screen flex-col items-center justify-center px-4 text-center sm:px-8 overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/hero-bg.png"
                    alt="Restaurant interior"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-5xl">
                <div className="mb-6">
                    <span className="inline-block px-6 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white text-sm font-semibold tracking-wider uppercase">
                        Premium Steakhouse
                    </span>
                </div>

                <h1 className="text-6xl sm:text-8xl lg:text-9xl font-bold tracking-tight text-white mb-8 drop-shadow-2xl">
                    Entrecôte Kenol
                </h1>

                <p className="mt-6 max-w-3xl mx-auto text-xl sm:text-2xl text-zinc-100 leading-relaxed drop-shadow-lg font-light">
                    Experience the finest cuts and a warm atmosphere in the heart of Kenol
                </p>

                <div className="mt-16 flex flex-col sm:flex-row gap-6 justify-center">
                    <Link
                        href="/menu"
                        className="group relative rounded-full bg-primary hover:bg-primary-dark text-white px-12 py-5 text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-modern-lg overflow-hidden"
                    >
                        <span className="relative z-10">View Menu</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </Link>

                    <Link
                        href="/contact"
                        className="rounded-full border-2 border-white/80 backdrop-blur-md bg-white/10 text-white px-12 py-5 text-lg font-semibold transition-all duration-300 hover:bg-white/20 hover:scale-105 shadow-modern"
                    >
                        Book a Table
                    </Link>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 animate-bounce">
                <div className="flex flex-col items-center gap-2 text-white/80">
                    <span className="text-sm font-medium tracking-wider">Scroll</span>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </div>
            </div>

            {/* Decorative gradient orbs */}
            <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-primary/30 rounded-full blur-3xl"></div>
            <div className="absolute -top-32 -left-32 w-96 h-96 bg-accent/20 rounded-full blur-3xl"></div>
        </section>
    );
}

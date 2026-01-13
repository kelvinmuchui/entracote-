import Image from "next/image";

export default function About() {
    return (
        <section className="py-32 px-4 sm:px-8 bg-white dark:bg-zinc-950">
            <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    {/* Image Column */}
                    <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-modern-lg">
                        <Image
                            src="/restaurant-interior.png"
                            alt="Restaurant interior"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                    </div>

                    {/* Text Column */}
                    <div className="space-y-6">
                        <div className="inline-block">
                            <span className="text-primary font-semibold tracking-wider uppercase text-sm">Our Story</span>
                            <div className="h-0.5 w-16 bg-primary mt-2"></div>
                        </div>

                        <h2 className="text-5xl sm:text-6xl font-bold leading-tight">
                            Where Passion Meets <span className="gradient-text">Perfection</span>
                        </h2>

                        <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            Welcome to Entrecôte Kenol, where passion for grilling meets the warmth of Kenyan hospitality.
                            We source the finest local beef, aged to perfection and cooked over an open flame to bring out
                            rich, smoky flavors.
                        </p>

                        <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            Whether you're here for a quick bite or a celebratory dinner, our rustic yet modern ambiance
                            sets the perfect stage for memorable moments. Every dish tells a story of craftsmanship and
                            dedication to quality.
                        </p>

                        <div className="pt-6">
                            <a
                                href="/menu"
                                className="inline-block px-8 py-4 bg-primary hover:bg-primary-dark text-white font-semibold rounded-full transition-all duration-300 hover:scale-105 shadow-modern"
                            >
                                Explore Our Menu
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

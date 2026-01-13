import Link from "next/link";

export default function ContactPage() {
    return (
        <main className="min-h-screen py-20 px-4 sm:px-8">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400">
                        Visit us, call us, or book your table today.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Contact Information */}
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>

                            <div className="space-y-4">
                                <div>
                                    <h3 className="font-semibold text-lg mb-2">Location</h3>
                                    <p className="text-zinc-600 dark:text-zinc-400">
                                        Thika-Garissa Highway<br />
                                        Kenol Town<br />
                                        Murang'a County, Kenya
                                    </p>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-lg mb-2">Phone</h3>
                                    <p className="text-zinc-600 dark:text-zinc-400">
                                        <a href="tel:+254700000000" className="hover:text-primary transition-colors">
                                            +254 700 000 000
                                        </a>
                                    </p>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-lg mb-2">WhatsApp</h3>
                                    <p className="text-zinc-600 dark:text-zinc-400">
                                        <a href="https://wa.me/254700000000" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                                            +254 700 000 000
                                        </a>
                                    </p>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-lg mb-2">Opening Hours</h3>
                                    <p className="text-zinc-600 dark:text-zinc-400">
                                        Monday - Sunday<br />
                                        10:00 AM - 10:00 PM
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold mb-4">About Entrecôte Kenol</h2>
                            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                Entrecôte Kenol is more than just a restaurant—it's a destination for travelers and locals alike.
                                Located along the busy Thika-Garissa Highway, we offer a warm respite with premium steaks,
                                grilled specialties, and a curated selection of gourmet products in our food shop (Duka).
                                Our mission is to serve exceptional food in a welcoming atmosphere that feels like home.
                            </p>
                        </div>
                    </div>

                    {/* Map */}
                    <div>
                        <h2 className="text-2xl font-bold mb-6">Find Us</h2>
                        <div className="w-full h-96 bg-zinc-200 dark:bg-zinc-800 rounded-2xl overflow-hidden">
                            {/* Placeholder for Google Maps embed */}
                            <div className="w-full h-full flex items-center justify-center text-zinc-500">
                                <div className="text-center">
                                    <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <p className="text-sm">Map: Kenol Town, Thika-Garissa Highway</p>
                                    <p className="text-xs mt-2 text-zinc-400">
                                        (Google Maps integration can be added here)
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6">
                            <a
                                href="https://maps.google.com/?q=Kenol+Town+Kenya"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block w-full text-center rounded-full bg-foreground text-background px-8 py-3 text-lg font-medium transition-transform hover:scale-105"
                            >
                                Open in Google Maps
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-20 text-center">
                    <Link href="/" className="text-primary hover:underline">
                        &larr; Back to Home
                    </Link>
                </div>
            </div>
        </main>
    );
}

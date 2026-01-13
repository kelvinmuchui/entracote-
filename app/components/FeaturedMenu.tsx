import Image from "next/image";

export default function FeaturedMenu() {
    const items = [
        {
            name: "Signature Ribeye",
            description: "300g premium aged beef, grilled to your liking, served with our secret herb butter sauce.",
            price: "KSh 2,500",
            image: "/ribeye.png",
        },
        {
            name: "Grilled Lamb Chops",
            description: "Tender marinated lamb chops, chargrilled and served with mint yogurt dip.",
            price: "KSh 2,200",
            image: "/lamb-chops.png",
        },
        {
            name: "Entrecôte Burger",
            description: "House-ground beef patty, melted cheddar, caramelized onions, and truffle mayo on a brioche bun.",
            price: "KSh 1,500",
            image: "/burger.png",
        },
    ];

    return (
        <section className="py-32 px-4 sm:px-8 bg-zinc-50 dark:bg-zinc-900">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-20">
                    <div className="inline-block mb-4">
                        <span className="text-primary font-semibold tracking-wider uppercase text-sm">Menu Highlights</span>
                        <div className="h-0.5 w-16 bg-primary mt-2 mx-auto"></div>
                    </div>
                    <h2 className="text-5xl sm:text-6xl font-bold mb-6">
                        Chef's <span className="gradient-text">Favorites</span>
                    </h2>
                    <p className="text-xl text-muted max-w-2xl mx-auto">
                        Handpicked selections from our master grill, crafted with passion and precision
                    </p>
                </div>

                {/* Menu Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {items.map((item, index) => (
                        <div
                            key={item.name}
                            className="group flex flex-col bg-white dark:bg-zinc-800 rounded-3xl overflow-hidden shadow-modern hover:shadow-modern-lg transition-all duration-500 hover:-translate-y-3"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="relative w-full h-80 overflow-hidden">
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                {/* Price Badge */}
                                <div className="absolute top-6 right-6 bg-white dark:bg-zinc-900 px-5 py-2 rounded-full shadow-lg">
                                    <span className="text-xl font-bold text-primary">{item.price}</span>
                                </div>
                            </div>

                            <div className="p-8 flex flex-col flex-grow">
                                <h3 className="text-3xl font-bold mb-4 group-hover:text-primary transition-colors duration-300">
                                    {item.name}
                                </h3>
                                <p className="text-base text-zinc-600 dark:text-zinc-400 mb-6 flex-grow leading-relaxed">
                                    {item.description}
                                </p>
                                <button className="w-full py-4 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all duration-300 font-bold text-lg group-hover:shadow-lg">
                                    Order Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

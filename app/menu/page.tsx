import Link from "next/link";

interface MenuItem {
    name: string;
    description: string;
    price: string;
}

interface MenuCategory {
    title: string;
    items: MenuItem[];
}

const menuCategories: MenuCategory[] = [
    {
        title: "Starters",
        items: [
            { name: "Soup of the Day", description: "Freshly prepared rustic soup served with artisanal bread.", price: "KSh 800" },
            { name: "Beef Carpaccio", description: "Thinly sliced raw beef, parmesan, capers, truffle oil.", price: "KSh 1,200" },
            { name: "Grilled Halloumi", description: "Served with cherry tomatoes and basil pesto.", price: "KSh 1,100" },
        ],
    },
    {
        title: "Steaks & Grills",
        items: [
            { name: "Ribeye Steak (300g)", description: "Rich marbling, juicy and flavorful.", price: "KSh 2,500" },
            { name: "Fillet Mignon (250g)", description: "The most tender cut, lean and buttery.", price: "KSh 2,800" },
            { name: "T-Bone Steak (400g)", description: "Best of both worlds: fillet and sirloin on the bone.", price: "KSh 3,200" },
            { name: "Grilled Chicken Breast", description: "Marinated in lemon and herbs.", price: "KSh 1,600" },
        ],
    },
    {
        title: "Sides",
        items: [
            { name: "Rustic Fries", description: "Hand-cut chips with sea salt.", price: "KSh 400" },
            { name: "Creamed Spinach", description: "Fresh spinach in a rich garlic cream sauce.", price: "KSh 500" },
            { name: "Grilled Vegetables", description: "Seasonal vegetables with balsamic glaze.", price: "KSh 450" },
        ],
    },
    {
        title: "Desserts",
        items: [
            { name: "Chocolate Fondant", description: "Warm chocolate cake with a molten center.", price: "KSh 950" },
            { name: "Cheesecake", description: "Classic New York style cheesecake with berry coulis.", price: "KSh 900" },
        ],
    },
];

export default function MenuPage() {
    return (
        <main className="min-h-screen py-20 px-4 sm:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold mb-4">Our Menu</h1>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400">
                        Discover our carefully curated selection of premium steaks and dishes.
                    </p>
                </div>

                <div className="space-y-16">
                    {menuCategories.map((category) => (
                        <section key={category.title}>
                            <h2 className="text-2xl font-bold border-b border-zinc-200 dark:border-zinc-800 pb-2 mb-8">
                                {category.title}
                            </h2>
                            <div className="grid gap-6">
                                {category.items.map((item) => (
                                    <div key={item.name} className="flex justify-between items-start group">
                                        <div>
                                            <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                                                {item.name}
                                            </h3>
                                            <p className="text-zinc-600 dark:text-zinc-400 mt-1">
                                                {item.description}
                                            </p>
                                        </div>
                                        <span className="text-lg font-medium whitespace-nowrap ml-4">
                                            {item.price}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))}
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

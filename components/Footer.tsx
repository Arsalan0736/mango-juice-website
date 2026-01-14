export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-16 px-6 md:px-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="space-y-4">
                    <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-pink-500">
                        Mango juice
                    </h3>
                    <p className="text-gray-400 text-sm">
                        Future of Freshness. <br />
                        Premium cold-pressed juices delivered to your door.
                    </p>
                </div>

                <div>
                    <h4 className="font-semibold mb-4">Shop</h4>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li>
                            <a href="#" className="hover:text-white transition-colors">
                                All Flavors
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-white transition-colors">
                                Bundles
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-white transition-colors">
                                Subscription
                            </a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-semibold mb-4">Support</h4>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li>
                            <a href="#" className="hover:text-white transition-colors">
                                FAQ
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-white transition-colors">
                                Shipping & Returns
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-white transition-colors">
                                Contact Us
                            </a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-semibold mb-4">Stay Fresh</h4>
                    <p className="text-gray-400 text-sm mb-4">
                        Subscribe for updates and exclusive offers.
                    </p>
                    <div className="flex gap-2">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-orange-500 w-full"
                        />
                        <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                            Join
                        </button>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-xs">
                © {new Date().getFullYear()} Mango juice. All rights reserved.
            </div>
        </footer>
    );
}

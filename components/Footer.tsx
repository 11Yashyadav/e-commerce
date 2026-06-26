export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-amber-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <span className="font-bold text-white text-xl">ShopVerse</span>
            </div>
            <p className="text-sm leading-relaxed">Your one-stop destination for quality products at the best prices.</p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="hover:text-purple-400 transition-colors">Home</a></li>
              <li><a href="/products" className="hover:text-purple-400 transition-colors">Products</a></li>
              <li><a href="/cart" className="hover:text-purple-400 transition-colors">Cart</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-purple-400 cursor-pointer transition-colors">FAQ</li>
              <li className="hover:text-purple-400 cursor-pointer transition-colors">Shipping Policy</li>
              <li className="hover:text-purple-400 cursor-pointer transition-colors">Returns</li>
              <li className="hover:text-purple-400 cursor-pointer transition-colors">Contact Us</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2025 ShopVerse. All rights reserved. Built with Next.js &amp; Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}

function Footer() {
  return (
    <footer className="mt-16 bg-slate-900 text-slate-200">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <h3 className="mb-2 text-lg font-semibold">Handloom Store</h3>
          <p className="text-sm text-slate-300">
            Bringing authentic artisan-crafted handloom fashion to modern wardrobes.
          </p>
        </div>
        <div>
          <h4 className="mb-2 font-semibold">Quick Links</h4>
          <ul className="space-y-1 text-sm text-slate-300">
            <li>Home</li>
            <li>Cart</li>
            <li>Orders</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-2 font-semibold">Support</h4>
          <p className="text-sm text-slate-300">Email: support@handloomstore.com</p>
        </div>
      </div>
      <div className="border-t border-slate-800 py-3 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Handloom Store. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;

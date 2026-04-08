import { Link } from "react-router-dom";

function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-2xl">
      <img
        src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1600&q=80"
        alt="Handloom collection"
        className="h-[360px] w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 flex flex-col justify-center px-8 text-white md:px-16">
        <p className="mb-2 text-sm uppercase tracking-[0.2em] text-amber-200">Handloom Store</p>
        <h1 className="max-w-2xl text-3xl font-bold md:text-5xl">
          Discover Authentic Handloom Fashion
        </h1>
        <p className="mt-4 max-w-xl text-sm text-white/90 md:text-base">
          Explore premium sarees, dupattas, and artisanal wear crafted by skilled local artisans.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex w-fit items-center rounded-md bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-500"
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
}

export default HeroSection;

export default function Hero() {
  return (
    <section className="px-6 py-16 text-white md:flex md:items-center md:justify-between">
      
      <div className="max-w-xl">
        <h1 className="text-5xl font-bold leading-tight md:text-7xl">
          Earth's <br /> Exhale
        </h1>

        <p className="mt-6 text-gray-300">
          Bring nature into your room with beautiful plants.
        </p>

        <button className="mt-8 rounded-full bg-green-500 px-8 py-3 font-semibold">
          Buy Now
        </button>
      </div>

      <img
        src="/plant.png"
        alt="plant"
        className="mx-auto mt-10 w-72 md:mt-0 md:w-96"
      />
    </section>
  );
}
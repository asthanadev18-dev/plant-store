export default function PlantCard({
  title,
  price,
  image
}) {
  return (
    <div className="rounded-3xl bg-[#11241A] p-4 text-white transition hover:scale-105">
      
      <img
        src={image}
        alt={title}
        className="mx-auto h-44 object-contain"
      />

      <h2 className="mt-4 text-lg font-semibold">
        {title}
      </h2>

      <p className="mt-2 text-green-400">
        ${price}
      </p>

      <button className="mt-4 rounded-full bg-green-500 px-4 py-2">
        Add To Cart
      </button>
    </div>
  );
}
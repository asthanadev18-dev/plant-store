import PlantCard from "./PlantCard";

export default function Trending() {
  return (
    <section className="px-6 py-16">
      
      <h2 className="mb-10 text-4xl font-bold text-white">
        Trending Plants
      </h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        
        <PlantCard
          title="Aloe Vera"
          price="20"
          image="/plant.png"
        />

        <PlantCard
          title="Monstera"
          price="25"
          image="/plant.png"
        />

        <PlantCard
          title="Snake Plant"
          price="30"
          image="/plant.png"
        />

        <PlantCard
          title="Cactus"
          price="18"
          image="/plant.png"
        />

      </div>
    </section>
  );
}
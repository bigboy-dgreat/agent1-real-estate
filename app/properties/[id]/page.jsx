import { properties } from "@/data/properties";

export default async function PropertyDetails({ params }) {
  const { id } = await params;

  const property = properties.find(
    (p) => p.id.toString() === id
  );

  if (!property) {
    return <div className="p-10">Property not found</div>;
  }

  return (
    <main className="p-10">
      <img
        src={property.image}
        alt={property.title}
        className="w-full h-[400px] object-cover rounded-xl"
      />

      <div className="mt-6">
        <h1 className="text-3xl font-bold">{property.title}</h1>
        <p className="text-gray-500">{property.location}</p>
        <p className="text-blue-500 mt-2">{property.type}</p>
        <p className="text-2xl font-semibold mt-4">{property.price}</p>
      </div>
    </main>
  );
}
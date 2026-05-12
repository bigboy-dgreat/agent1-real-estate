import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/data/properties";

export default function Home() {
  return (
    <main>
       {/* Hero Section */}
      <section className="bg-gray-100 py-20 text-center">
        <h1 className="text-4xl font-bold mb-4 text-gray-600">
          Find Your Perfect Property
        </h1>
        <p className="text-gray-600">
          Discover lands, homes, and investment opportunities across Nigeria
        </p>
      </section>

       {/* Featured Properties */}
      <section className="p-10">
        <h2 className="text-2xl font-bold mb-6">Featured Property</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {properties.slice(0, 3).map((property) => (
            <PropertyCard key={property.id} property={property} />
            ))}
        </div>
      </section>
    </main>
  )
}

import Link from "next/link";


export default function PropertyCard({ property }) {
  return (
    <Link href={`/properties/${property.id}`}>
      <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition cursor-pointer">
        <img 
           src={property.image}
           alt={property.title}
           className="w-full h-56 object-cover"
           />

           <div className="p-4">
            <h2 className="text-lg font-semibold">{property.title}</h2>
            <p className="text-gray-500">{property.location}</p>
            <p className="text-sm text-blue-500">{property.type}</p>
            <p className="font-bold mt-2">{property.price}</p>
           </div>
      </div>
    </Link>
  )
}
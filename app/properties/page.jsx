"use client"

import React from 'react'
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/data/properties";


export default function PropertiesPage() {
  const [filter, setFilter] = React.useState("All");
  const [search, setSearch] = React.useState("");

  const filteredProperties = properties.filter((p) => {
    const matchesType = filter === "All" || 
    p.type.toLowerCase() === filter.toLowerCase;

    const matchesSearch = p.location 
        .toLowerCase()
        .includes(search.toLowerCase());

        return matchesType && matchesSearch
  })

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-6">featured Properties</h1>

      {/* Search Input */}
      <input
        type='text'
        placeholder='Search by location (e.g. Lekki, Ibadan)'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className='w-full mb-6 p-3 border rounded-lg outline-none'
        />

      {/* Filter Buttons */}
      <div className='flex gap-4 mb-6'>
        {["All", "Land", "House"].map((type) => (
         <button 
         key={type}
         onClick={() => setFilter(type)}
         className={`px-4 py-2 rounded-full border ${
          filter === type ? "bg-black text-white" : "bg-"
         }`}
         >
          {type}
         </button>
        ))}
      </div>

      {/* Property Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {filteredProperties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </main>
  )
}




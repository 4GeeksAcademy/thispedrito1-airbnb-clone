'use client';

import { useState } from "react";
import Navbar from "@/components/Navbar";
import PropertyCard from "@/components/PropertyCard";
import MapPlaceholder from "@/components/MapPlaceholder";
import { mockProperties } from "@/data/mockData";

const CatalogPage = () => {
  // Estados necesarios
  const [searchTerm, setSearchTerm] = useState(""); // Para que no falle el Navbar
  const [sortOrder, setSortOrder] = useState("asc"); // 'asc' = barato primero, 'desc' = caro primero

  // Lógica matemática para ordenar las cartas según el precio
  const sortedProperties = [...mockProperties].sort((a, b) => {
    if (sortOrder === "asc") {
      return a.price - b.price; // De menor a mayor
    } else {
      return b.price - a.price; // De mayor a menor
    }
  });

  return (
    <main className="min-h-screen bg-white">
      {/* Reutilizamos nuestro Navbar de la Home */}
      <Navbar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <div className="px-6 py-6 max-w-7xl mx-auto">
        {/* Cabecera con número de resultados y botón de ordenar */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">
            {sortedProperties.length} alojamientos encontrados
          </h1>
          
          <select 
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 bg-white cursor-pointer hover:border-black"
          >
            <option value="asc">Precio: de menor a mayor</option>
            <option value="desc">Precio: de mayor a menor</option>
          </select>
        </div>

        {/* Layout en dos columnas: Lista a la izquierda, Mapa a la derecha */}
        <div className="flex flex-col-reverse lg:flex-row gap-8">
          
          {/* Columna Izquierda: Lista de Tarjetas */}
          <div className="w-full lg:w-[60%] grid grid-cols-1 sm:grid-cols-2 gap-6">
            {sortedProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          {/* Columna Derecha: Mapa */}
          <div className="w-full lg:w-[40%]">
            <MapPlaceholder />
          </div>

        </div>
      </div>
    </main>
  );
};

export default CatalogPage;
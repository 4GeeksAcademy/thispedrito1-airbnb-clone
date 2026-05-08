'use client';

// 1. NUEVO: Importamos 'use' de react
import { useState, useEffect, use } from "react"; 
import Link from "next/link";
import ImageGallery from "@/components/ImageGallery";
import BookingCard from "@/components/BookingCard";
import { mockProperties } from "@/data/mockData";
import { Property } from "@/types";

// 2. NUEVO: Le decimos a TypeScript que params ahora es una Promesa
const RoomDetail = ({ params }: { params: Promise<{ id: string }> }) => {
  
  // 3. NUEVO: Desenvolvemos la promesa para sacar el 'id' real
  const resolvedParams = use(params);
  const id = resolvedParams.id;

  const [room, setRoom] = useState<Property | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      // 4. NUEVO: Usamos el 'id' desenvuelto en lugar de params.id
      const foundRoom = mockProperties.find((p) => p.id === id);
      setRoom(foundRoom || null);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [id]); // 5. NUEVO: Dependemos del 'id' desenvuelto

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl font-semibold text-gray-500 animate-pulse">
          Cargando detalles de la habitación...
        </div>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Alojamiento no encontrado</h1>
        <Link href="/" className="text-rose-500 hover:underline">
          Volver al inicio
        </Link>
      </div>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-8">
      <Link href="/" className="inline-block mb-6 text-gray-500 hover:text-black font-medium transition">
        ← Volver al inicio
      </Link>

      <h1 className="text-3xl font-bold mb-2">{room.title}</h1>
      <div className="flex gap-4 text-sm font-semibold mb-6 text-gray-700">
        <span>⭐ {room.rating}</span>
        <span className="underline cursor-pointer">{room.location}</span>
      </div>

      <ImageGallery images={room.images} />

      <div className="flex flex-col md:flex-row gap-12 mt-10">
        <div className="flex-1">
          <div className="flex items-center gap-4 border-b border-gray-200 pb-6 mb-6">
            <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center text-xl">👤</div>
            <div>
              <h3 className="font-bold text-lg">Anfitrión: {room.host.name}</h3>
              <p className="text-gray-500 text-sm">{room.host.yearsHosting} años como anfitrión</p>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="font-bold text-xl mb-4">¿Qué ofrece este lugar?</h3>
            <div className="grid grid-cols-2 gap-4">
              {room.amenities.map((amenity, index) => (
                <div key={index} className="flex items-center gap-2 text-gray-700">
                  <span className="text-xl">✔️</span>
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="w-full md:w-[350px]">
          <BookingCard price={room.price} />
        </div>
      </div>
    </main>
  );
};

export default RoomDetail;
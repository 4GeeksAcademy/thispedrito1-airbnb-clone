'use client';

import { useState } from "react";

interface BookingCardProps {
  price: number;
}

const BookingCard = ({ price }: BookingCardProps) => {
  // Estado para el contador de huéspedes
  const [guests, setGuests] = useState(1);

  // Lógica para que no baje de 1 ni suba de 10
  const addGuest = () => setGuests((prev) => (prev < 10 ? prev + 1 : prev));
  const removeGuest = () => setGuests((prev) => (prev > 1 ? prev - 1 : prev));

  return (
    <div className="border border-gray-200 rounded-xl p-6 shadow-xl sticky top-24 bg-white">
      <div className="text-2xl font-bold mb-4">
        ${price} <span className="text-base font-normal text-gray-500">noche</span>
      </div>
      
      {/* Selector de huéspedes */}
      <div className="border border-gray-400 rounded-lg p-3 flex justify-between items-center mb-4">
        <span className="font-semibold text-sm">Huéspedes</span>
        <div className="flex items-center gap-4">
          <button onClick={removeGuest} className="w-8 h-8 rounded-full border border-gray-400 flex items-center justify-center hover:border-black hover:text-black text-gray-500 transition">-</button>
          <span className="w-4 text-center">{guests}</span>
          <button onClick={addGuest} className="w-8 h-8 rounded-full border border-gray-400 flex items-center justify-center hover:border-black hover:text-black text-gray-500 transition">+</button>
        </div>
      </div>

      <button className="w-full bg-rose-500 text-white font-bold py-3 rounded-lg hover:bg-rose-600 transition">
        Reservar ahora
      </button>

      <p className="text-center text-gray-500 text-sm mt-4">
        Aún no se te cobrará ningún importe
      </p>
    </div>
  );
};

export default BookingCard;
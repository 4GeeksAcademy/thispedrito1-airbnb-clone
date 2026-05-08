import { Property } from "../types";

export const mockProperties: Property[] = [
  {
    id: "1",
    title: "Villa frente al mar con piscina privada",
    location: "Ibiza, España",
    price: 250,
    rating: 4.9,
    category: "Playa",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop"
    ],
    amenities: ["Wifi", "Piscina", "Aire acondicionado", "Cocina"],
    host: {
      name: "Maria",
      avatar: "https://randomuser.me/api/portraits/women/1.jpg",
      yearsHosting: 5,
    },
  },
  {
    id: "2",
    title: "Cabaña de madera en el bosque",
    location: "Pirineos, España",
    price: 120,
    rating: 4.7,
    category: "Cabañas",
    images: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=800&auto=format&fit=crop"
    ],
    amenities: ["Chimenea", "Vistas a la montaña", "Parking gratuito"],
    host: {
      name: "Carlos",
      avatar: "https://randomuser.me/api/portraits/men/2.jpg",
      yearsHosting: 2,
    },
  },
  {
    id: "3",
    title: "Apartamento de lujo en el centro",
    location: "Madrid, España",
    price: 180,
    rating: 4.8,
    category: "Tendencias",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502672023488-70e25813efdf?q=80&w=800&auto=format&fit=crop"
    ],
    amenities: ["Wifi", "Ascensor", "Lavadora", "Smart TV"],
    host: {
      name: "Elena",
      avatar: "https://randomuser.me/api/portraits/women/3.jpg",
      yearsHosting: 8,
    },
  }
];
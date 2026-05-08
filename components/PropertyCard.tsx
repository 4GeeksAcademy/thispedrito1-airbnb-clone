import Link from "next/link";
import Image from "next/image";
import { Property } from "@/types";

interface PropertyCardProps {
  property: Property;
}

const PropertyCard = ({ property }: PropertyCardProps) => {
  return (
    <Link href={`/rooms/${property.id}`} className="group cursor-pointer flex flex-col gap-2">
      <div className="w-full aspect-square rounded-xl overflow-hidden relative bg-gray-200">
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover group-hover:scale-105 transition duration-300"
        />
      </div>
      
      <div className="flex justify-between items-start mt-2">
        <div>
          <h3 className="font-semibold text-gray-900">{property.location}</h3>
          <p className="text-gray-500 text-sm truncate max-w-[220px]">{property.title}</p>
          <div className="mt-1">
            <span className="font-semibold text-gray-900">${property.price}</span>
            <span className="text-gray-500 text-sm"> noche</span>
          </div>
        </div>
        
        <div className="flex items-center gap-1 text-sm">
          <span>⭐</span>
          <span>{property.rating}</span>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
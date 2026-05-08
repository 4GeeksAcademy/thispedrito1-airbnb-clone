type CategoryFiltersProps = {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
};

// Example categories array, replace or import as needed
const CATEGORIES = [
  { name: "Beach", icon: "🏖️" },
  { name: "Mountain", icon: "🏔️" },
  { name: "City", icon: "🏙️" },
  // Add more categories as needed
];

const CategoryFilters = ({ activeCategory, onCategoryChange }: CategoryFiltersProps) => {
  return (
    <div className="flex gap-8 overflow-x-auto px-6 py-4 border-b border-gray-200 hide-scrollbar">
      {CATEGORIES.map((category) => {
        const isActive = activeCategory === category.name;
        
        return (
          <button
            key={category.name}
            onClick={() => onCategoryChange(category.name)}
            className={`flex flex-col items-center gap-2 min-w-max pb-2 border-b-2 transition-colors duration-200 ${
              isActive
                ? "border-black text-black font-semibold" // Estilo si está seleccionado
                : "border-transparent text-gray-500 hover:text-black hover:border-gray-300" // Estilo normal
            }`}
          >
            <span className="text-2xl">{category.icon}</span>
            <span className="text-xs">{category.name}</span>
          </button>
        );
      })}
    </div>
  );
};

export default CategoryFilters;
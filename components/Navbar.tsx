interface NavbarProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

const Navbar = ({ searchTerm, onSearchChange }: NavbarProps) => {
  return (
    <nav className="border-b border-gray-200 p-4 flex items-center justify-between">
      <div className="text-rose-500 font-bold text-2xl tracking-tighter">
        airbnb
      </div>

      {/* Buscador funcional */}
      <div className="flex items-center border border-gray-300 rounded-full px-4 py-2 shadow-sm hover:shadow-md transition">
        <input
          type="text"
          placeholder="¿A dónde quieres ir?"
          className="outline-none text-sm text-gray-700 bg-transparent w-full"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)} // Avisa cada vez que tecleamos
        />
        <button className="bg-rose-500 text-white p-2 rounded-full ml-2">
          🔍
        </button>
      </div>

      <div className="border border-gray-300 rounded-full px-3 py-1 flex gap-2 items-center hover:shadow-md transition cursor-pointer">
        <span className="text-xl">☰</span>
        <div className="bg-gray-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">U</div>
      </div>
    </nav>
  );
};

export default Navbar;
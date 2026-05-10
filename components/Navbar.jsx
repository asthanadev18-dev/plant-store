export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-5 text-white">
      <h1 className="text-2xl font-bold">
        Plants
      </h1>

      <div className="flex gap-6">
        <a href="#">Home</a>
        <a href="#">Shop</a>
        <a href="#">About</a>
      </div>
    </nav>
  );
}
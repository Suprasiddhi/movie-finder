export default function Header() {
  const reloadPage = () => {
    window.location.reload();
  };

  return (
    <header className="bg-gray-900 text-white shadow-lg">
      <div className="container mx-auto flex justify-center py-5">
        <h1 className="text-3xl font-extrabold tracking-wide">
          <button onClick={reloadPage} className="cursor-pointer">
            Movie<span className="text-blue-500">Finder</span>
          </button>
        </h1>
      </div>
    </header>
  );
}

const Navbar = ({ setPage, logout }) => {
  return (
    <div className="flex justify-between px-8 py-4 bg-slate-900">
      <h1 className="text-pink-500 font-bold text-xl">
        Student Manager
      </h1>

      <div className="flex gap-5">
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("add")}>Add</button>
        <button onClick={() => setPage("list")}>List</button>
        <button
          onClick={logout}
          className="bg-pink-600 px-3 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;

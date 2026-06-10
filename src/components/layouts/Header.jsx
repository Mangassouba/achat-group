import React from "react";

function Header() {
  return (
    <header className="flex justify-center items-center w-full border-buttom p-4">
      <div className="flex justify-between items-center w-[80%]">
        <div className="logo d-flex items-center">
          <img src="https://via.placeholder.com/50" alt="Achat-group" />
        </div>

        <div className="flex gap-4">
          <button className="bg-blue-500 p-2 text-white">Panier</button>
          <button className="bg-blue-500 p-2 text-white">Connexion</button>
        </div>
      </div>
    </header>
  );
}

export default Header;

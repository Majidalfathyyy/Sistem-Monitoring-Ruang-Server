import React from "react";

function CardItem({ icon, title, children }) {
  return (
    <div className="bg-green shadow rounded-xl p-4 text-center border">
      <div className="flex justify-center mb-2 text-2xl">
        {icon}
      </div>

      <h2 className="text-base font-semibold">{title}</h2>

      <div className="text-lg font-bold mt-1">
        {children}
      </div>
    </div>
  );
}

export default CardItem;

import React from "react";

export function Card({ children, className }) {
  return (
    <div className={`rounded-3xl shadow-xl bg-white/50 backdrop-blur-md border-2 border-blue-500 hover:border-blue-500 hover:scale-100 transition-all duration-300 ${className}`}>
      {children}
    </div>
  );
}

export function CardContent({ children, className }) {
  return (
    <div className={`p-8 text-center ${className}`}>
      {children}
    </div>
  );
}

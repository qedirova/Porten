import React from "react";

export default function Brands() {
  return (
    <div className="bg-[#0F0F0F] py-15 ">
      <h1 className="text-white text-4xl font-bold font-secondary mb-8 uppercase text-center">
        наши бренды
      </h1>

      <div className="flex flex-wrap justify-center gap-7.5 ">
        {[...Array(4)].map((_, i) => (
          <div key={i}>
            <img src="/Fine-jewelry.svg" alt="foto" />
          </div>
        ))}
      </div>
    </div>
  );
}

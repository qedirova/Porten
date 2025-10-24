import React from "react";

export default function NewCollection() {
  return (
    <div className="text-white flex items-center justify-center flex-col gap-13 uppercase bg-collection min-h-182.5">
      <h1 className="font-bold text-3xl sm:text-4xl text-center font-secondary">
        Новая коллекция
      </h1>
      <button className="text-lg font-normal border border-white py-3 px-7 tracking-[3px] uppercase">
        Каталог
      </button>
    </div>
  );
}

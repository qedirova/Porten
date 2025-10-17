import React from "react";
import Container from "./Container";

export default function Watches() {
  return (
    <div className="text-white flex justify-center items-center flex-col py-40 ">
      <Container>
        <h1 className="font-bold text-4xl font-secondary mb-30 uppercase text-center">
          новые поступления
        </h1>
        <div className="flex flex-wrap gap-x-6 gap-y-10 justify-center ">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="flex flex-col gap-6 w-60">
              <img src="/watches.jpg" alt="foto" />
              <div>
                <h5 className="mb-2.5 font-normal font-secondary text-lg">
                  Louis XVI ATHOS
                </h5>
                <p className="text-base font-bold font-secondary text-[#D0D0D0]">
                  {" "}
                  165 000 руб.
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

import React from "react";

export default function Collection2018() {
  return (
    <div className="grid text-white grid-cols-1 xl:grid-cols-2">
      <img src="/Collection2018.jpg" alt="foto" />
      <div className="py-15 flex  items-center justify-center flex-col gap-15">
        <h1 className=" font-normal text-4xl font-secondary uppercase">
          коллекция 2018
        </h1>
        <p className="max-w-117.5 text-sm font-normal text-center">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Non rutrum
          ornare ut mattis habitant dui arcu. Sagittis amet nunc ut neque quis
          nibh arcu. Vivamus vestibulum nisi et venenatis sed scelerisque magna
          consectetur. Amet convallis quis gravida facilisis vulputate. Faucibus
          facilisi habitasse ipsum interdum dictum aliquet. Velit quis
          ullamcorper pulvinar nulla malesuada integer. Aenean praesent viverra
          nulla nullam natoque volutpat curabitur auctor. Viverra viverra
          ullamcorper scelerisque risus dignissim egestas. Id aliquam a aliquam
          egestas leo orci pharetra sed diam.
        </p>
        <button className="text-lg font-normal tracking-[3px] uppercase border border-white py-3 px-7">
          посмотреть коллекцию
        </button>
      </div>
    </div>
  );
}

// sm: 640px
// md: 768px
// lg: 1024px
// xl: 1280px
// 2xl: 1580px

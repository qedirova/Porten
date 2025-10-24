import React from "react";
import Container from "./Container";

export default function Footer() {
  const footerLinks = [
    { id: 1, title: "часы", href: "#" },
    { id: 2, title: "браслеты", href: "#" },
    { id: 3, title: "ремни", href: "#" },
    { id: 4, title: "ювелирные изделия", href: "#" },
    { id: 5, title: "запонки", href: "#" },
  ];
  return (
    <footer className="bg-footer pt-20 pb-25">
      <Container className="flex justify-between">
        <div className="text-white">
          <h3 className="text-2xl font-normal uppercase font-secondary mb-8">
            О магазине
          </h3>
          <p className="text-sm font-normal max-w-87.5 ">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mi semper
            viverra nunc cursus tortor lectus nunc nulla nibh. Egestas amet
            consectetur vel vitae aliquam dictum suspendisse. Lobortis eget
            consequat, tellus et et sed turpis. Pretium quisque vitae, amet,
            porttitor odio ultricies massa pharetra leo. Et ipsum urna fames in
            sit mi ultrices nisi, nunc.
          </p>
        </div>
        <div className="text-white">
          <h3 className="text-2xl font-normal uppercase font-secondary text-center mb-8  ">
            Категории
          </h3>
          <ul className="flex gap-5 flex-wrap items-center justify-center ">
            {footerLinks.map((item) => (
              <li key={item.id} className="bg-[#0F0F0F] py-2.5 px-5 ">
                <a href={item.href}>{item.title}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="text-white">
          <h3 className="text-2xl font-normal uppercase font-secondary mb-8">
            рассылка
          </h3>
          <div className="felx gap-9.25">
            <p className="text-sm font-normal  max-w-87.5 ">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mi semper
              viverra nunc cursus tortor lectus nunc nulla nibh.
            </p>
            <div className="flex ">
              <input
                type="email"
                placeholder="Ваша почта"
                className="bg-[#e5e5e5] placeholder:text-gray-600 text-gray-600 outline-none w-52.5 py-2.5 px-4"
              />
              <button>ПОДПИСАТЬСЯ</button>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}

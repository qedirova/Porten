import Container from "./Container";

export default function TopNav() {
  return (
  <Container>
      <div className=" py-3.5 flex items-center justify-between text-[#969696] text-xs font-normal">
        <div className="flex items-center gap-3">
            <span className="flex items-center gap-3.75 border-r border-[#969696] pr-3"> <img src="/topNavPhone.svg" alt="icon" />8 (812) 123-45-67   </span>
            <span className="border-r border-[#969696] pr-3">Работаем 7 дней в неделю </span>
            <span>9:00 — 18:00</span>
        </div>
        <button>Войти / Регистрация</button>
    </div>
  </Container>
  )
}

export default function FooterColumn({ title, children }) {
  return (
    <div className="flex flex-col gap-8 text-white">
      <h3 className="text-2xl font-normal uppercase font-secondary">{title}</h3>
      {children}
    </div>
  );
}

export default function Faq({ items, title = '자주 묻는 질문' }: { items: { q: string; a: string }[]; title?: string }) {
  return (
    <>
      <h2>{title}</h2>
      {items.map((f) => (
        <details key={f.q} className="faq"><summary>{f.q}</summary><p>{f.a}</p></details>
      ))}
    </>
  );
}

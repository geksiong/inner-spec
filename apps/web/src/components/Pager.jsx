/* Previous, all, next. items: [{ id, label, href }], going round in a circle. */
export default function Pager({ items, current, all, label }) {
  const i = items.findIndex((x) => x.id === current);
  const before = items[(i - 1 + items.length) % items.length];
  const after = items[(i + 1) % items.length];
  return (
    <nav class="pager" aria-label={label}>
      <a href={before.href}>← {before.label}</a>
      <a href={all}>See all</a>
      <a href={after.href}>{after.label} →</a>
    </nav>
  );
}

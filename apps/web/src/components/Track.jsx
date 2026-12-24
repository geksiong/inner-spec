/* One scale from -1 to 1 with a marker on it. Browser only: it sets the position with a style. */
export default function Track({ low = 'Lower', high = 'Higher', value, colour, children }) {
  const End = value < 0 ? 'b' : 'span';
  const Other = value > 0 ? 'b' : 'span';
  return (
    <div class={`track ${colour}`}>
      <div class="ends">
        <End>{low}</End>
        <Other>{high}</Other>
      </div>
      <div class="rail">
        <i style={{ left: `calc(13px + (100% - 26px) * ${(value + 1) / 2})` }} />
      </div>
      {children}
    </div>
  );
}

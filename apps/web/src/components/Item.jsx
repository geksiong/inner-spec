import Icon from './Icon.jsx';

/* One row of a list. icon: an id from Icon.jsx, or one to four characters. */
export default function Item({ href, colour, icon, wide, title, text, note, aside, children }) {
  return (
    <li>
      <a class={`item ${colour || ''}`} href={href}>
        {icon && (
          <span class={wide ? 'orb wide' : 'orb'}>
            <Icon id={icon} />
          </span>
        )}
        <span class="words">
          <b>{title}</b>
          {text}
          {note && <small>{note}</small>}
          {children}
        </span>
        {aside && <em>{aside}</em>}
      </a>
    </li>
  );
}

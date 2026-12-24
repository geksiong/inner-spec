import { useLayoutEffect, useRef } from 'preact/hooks';

/* A row of small buttons. options: [[id, label]]. chosen: an id or a list of ids.
   Without `wrap` the row scrolls sideways, and starts at the chosen one. */
export function Chips({ options, chosen, onChoose, wrap, tag, children }) {
  const row = useRef();
  const on = (id) => (Array.isArray(chosen) ? chosen.includes(id) : chosen === id);
  useLayoutEffect(() => {
    const first = !wrap && row.current.querySelector('[aria-pressed=true]');
    if (first) row.current.scrollLeft = first.offsetLeft - row.current.offsetLeft - 20;
  }, [chosen]);
  return (
    <div ref={row} class={`chips${wrap ? ' wrap' : ''}${tag ? ' tag' : ''}`}>
      {options.map(([id, label]) => (
        <button key={id} type="button" aria-pressed={on(id)} onClick={() => onChoose(id)}>
          {label}
        </button>
      ))}
      {children}
    </div>
  );
}

/* A question with a few answers side by side. options: [[value, label]] */
export function Choose({ legend, quiet, options, chosen, onChoose, three }) {
  return (
    <fieldset class={three ? 'seg three' : 'seg'}>
      {legend && <legend class={quiet ? 'small' : ''}>{legend}</legend>}
      {options.map(([value, label]) => (
        <button key={value} type="button" aria-pressed={chosen === value} onClick={() => onChoose(value)}>
          {label}
        </button>
      ))}
    </fieldset>
  );
}

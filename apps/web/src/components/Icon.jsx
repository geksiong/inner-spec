/* Line drawings, by id. Lenses use a character in place of a drawing. */
import { lenses } from '@inner-spec/core';

const drawings = {
  mindful: <path d="M3 9q4.5-5 9 0t9 0M3 16q4.5-5 9 0t9 0" />,
  stoic: <path d="M4 5h16M6 20h12M8 5v15M12 5v15M16 5v15" />,
  zen: <circle cx="12" cy="12" r="9" />,
  tao: (
    <>
      <circle cx="12" cy="12" r="9.5" fill="#fff" stroke-width="1" />
      <path d="M12 2a5 5 0 0 1 0 10 5 5 0 0 0 0 10 10 10 0 0 0 0-20z" fill="currentColor" stroke="none" />
      <circle cx="12" cy="7" r="1.7" fill="currentColor" stroke="none" />
      <circle cx="12" cy="17" r="1.7" fill="#fff" stroke="none" />
    </>
  ),
  ru: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <circle cx="6" cy="16.5" r="3.5" />
      <circle cx="18" cy="16.5" r="3.5" />
    </>
  ),
  exist: <path d="M12 21v-8M12 13L5 5M12 13l7-8M5 10V5h5M14 5h5v5" />,

  values: <path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" />,
  needs: <path d="M6 20V12M12 20V5M18 20V9" />,
  close: <path d="M3 12a4.5 4.5 0 0 1 9 0 4.5 4.5 0 0 0 9 0M3 12a4.5 4.5 0 0 0 9 0 4.5 4.5 0 0 1 9 0" />,
  parts: <path d="M4 5h10v7H8l-4 3zM20 10v10l-4-3h-6" />,
  joys: <path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h2a2.5 2.5 0 0 1 0 5h-2M8 3v2M12 3v2" />,
  story: <path d="M3 18q3-9 6-4t5-5 7-4" />,

  today: (
    <>
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </>
  ),
  lenses: (
    <>
      <circle cx="9" cy="12" r="6.5" />
      <circle cx="15" cy="12" r="6.5" />
    </>
  ),
  library: (
    <>
      <path d="M12 6.5C10 5 7 4.5 3 4.5v14c4 0 7 .5 9 2 2-1.5 5-2 9-2v-14c-4 0-7 .5-9 2z" />
      <path d="M12 6.5v14" />
    </>
  ),
  others: (
    <>
      <circle cx="8" cy="8" r="3.5" />
      <circle cx="17" cy="9.5" r="2.5" />
      <path d="M2 20c0-4 2.5-6 6-6s6 2 6 6zM16.5 14.5c3 0 5 1.8 5 5h-4" />
    </>
  ),
  practice: <path d="M17 5.5A8.6 8.6 0 1 0 20.4 11" />,
  me: (
    <>
      <path d="M6 3h9l4 4v14H6z" />
      <path d="M9.5 11h6M9.5 15h4" />
    </>
  ),
};

export default function Icon({ id }) {
  const drawing = drawings[id];
  if (!drawing) return lenses.find((l) => l.id === id)?.glyph ?? id;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {drawing}
    </svg>
  );
}

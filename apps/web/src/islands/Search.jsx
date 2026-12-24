import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import Item from '../components/Item.jsx';
import { useSession } from '../lib/hooks.js';
import { file } from '../lib/paths.js';

/* The index is made at build time (pages/search.json.js) and fetched once someone starts to type */
let index;
const load = () => (index ||= fetch(file('search.json')).then((r) => r.json()));

/* children: what to show while the box is empty */
export default function Search({ children }) {
  const [query, setQuery] = useSession('search', '');
  const [books, setBooks] = useState(null);
  const [ready, setReady] = useState(false);
  const box = useRef();
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  /* Someone may have started to type before this script arrived */
  useLayoutEffect(() => {
    if (box.current.value) setQuery(box.current.value);
    setReady(true);
  }, []);
  useEffect(() => {
    if (words.length && !books)
      load().then(setBooks, () => {
        index = null;
      });
  }, [query]);
  return (
    <div class="flow">
      <div>
        <label for="find">Search</label>
        <input
          ref={box}
          type="text"
          id="find"
          autocomplete="off"
          placeholder="Try stress, INTP or anger"
          value={ready ? query : undefined}
          onFocus={load}
          onInput={(e) => setQuery(e.currentTarget.value)}
        />
      </div>
      <div hidden={words.length > 0}>{children}</div>
      {words.length > 0 && books && <Found books={books} words={words} query={query.trim()} />}
    </div>
  );
}

function Found({ books, words, query }) {
  const inName = (b) => words.every((w) => b.title.toLowerCase().includes(w));
  const hits = books.filter((b) => words.every((w) => b.text.includes(w)));
  const ordered = [...hits.filter(inName), ...hits.filter((b) => !inName(b))];
  return (
    <>
      <p class="mute" role="status">
        {hits.length
          ? `${hits.length} found`
          : `Nothing matches "${query}". Try a single word, such as conflict or planning, or clear the search to browse.`}
      </p>
      {[...new Set(ordered.map((b) => b.group))].map((group) => (
        <>
          <h2>{group}</h2>
          <ul class="list">
            {ordered
              .filter((b) => b.group === group)
              .map(({ href, colour, icon, title, note }) => (
                <Item key={href} href={href} colour={colour} icon={icon} title={title} note={note} />
              ))}
          </ul>
        </>
      ))}
    </>
  );
}

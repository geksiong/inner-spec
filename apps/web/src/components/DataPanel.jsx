/* Where the data is, backups, the profile for other programs, and deleting it all */
import { useState } from 'preact/hooks';
import { makeBackup, parseBackup, snapshot } from '@inner-spec/core';
import { forgetSession } from '../lib/hooks.js';
import { installed } from '../lib/offline.js';
import { copy, leaveFor, toast } from '../lib/toast.js';
import { whereItIsSaved } from '../lib/words.js';
import { to } from '../lib/paths.js';

const backupOf = (s) => makeBackup(s.list().map(({ k, v }) => [k, v]));

function download(name, data) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' }));
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
}

export default function DataPanel({ s, me }) {
  const [restoring, setRestoring] = useState(false);
  const [sure, setSure] = useState(false);
  const wipe = () => {
    if (!sure) return setSure(true);
    s.clear();
    forgetSession();
    leaveFor(to.home, 'Everything is deleted');
  };
  return (
    <>
      <h2>Your data</h2>
      <p>
        {s.works()
          ? whereItIsSaved
          : 'This browser is not letting the site save, so your answers will be lost when you leave this page.'}{' '}
        <a href={to.privacy}>Privacy note</a>
      </p>
      {!installed() && (
        <div class="note">
          <h3>Keep it safe</h3>
          <p>
            Safari can delete what a website has saved if you use Safari for seven days without opening the
            site. Adding this app to your home screen avoids that. On an iPhone, tap Share and then "Add to
            Home Screen". Do it early, because the home screen app may start empty. A backup lets you bring
            your answers across.
          </p>
        </div>
      )}
      <h3>Backup</h3>
      <p>
        A backup holds everything you have written here, private pages included. Use it to move to another
        device or browser, and keep it somewhere safe.
      </p>
      <div class="row">
        <button
          type="button"
          class="btn alt"
          onClick={() =>
            download(`inner-spec-backup-${new Date().toISOString().slice(0, 10)}.json`, backupOf(s))
          }
        >
          Save a backup file
        </button>
        <button
          type="button"
          class="btn alt"
          onClick={() => copy(JSON.stringify(backupOf(s)), 'Backup copied. Paste it somewhere safe')}
        >
          Copy a backup
        </button>
        <button
          type="button"
          class="btn alt"
          aria-expanded={restoring}
          onClick={() => setRestoring(!restoring)}
        >
          Restore
        </button>
      </div>
      {restoring && <Restore s={s} onDone={() => setRestoring(false)} />}
      <h3>Share or delete</h3>
      <p>
        The profile holds your results, top values and "how to work with me" as data, for a tool or an AI
        assistant. It leaves out your private pages.
      </p>
      <div class="row">
        <button
          type="button"
          class="btn alt"
          onClick={() =>
            copy(JSON.stringify(snapshot(me.profile, me.values), null, 2), 'Your profile is copied as JSON')
          }
        >
          Copy my profile as data
        </button>
        <button type="button" class="btn alt" onClick={wipe}>
          {sure ? 'Tap again to delete everything' : 'Delete everything'}
        </button>
      </div>
    </>
  );
}

function Restore({ s, onDone }) {
  const [text, setText] = useState('');
  const choose = async (e) => {
    const [file] = e.currentTarget.files;
    if (file) setText(await file.text());
  };
  const restore = () => {
    const backup = parseBackup(text.trim());
    if (!backup) return toast('That is not an Inner spec backup');
    if (!backup.ok.length) return toast('That backup is empty');
    backup.ok.forEach(([k, v]) => s.set(k, v));
    onDone();
    toast(`Restored ${backup.ok.length} entries${backup.skipped ? `, skipped ${backup.skipped}` : ''}`);
  };
  return (
    <div class="note">
      <label for="backup">Paste a backup here, or choose a file</label>
      <textarea id="backup" value={text} onInput={(e) => setText(e.currentTarget.value)} />
      <input
        type="file"
        accept=".json,application/json"
        aria-label="Choose a backup file"
        onChange={choose}
      />
      <p class="small mute">
        Entries in the backup replace the same entries here. Anything else you have stays.
      </p>
      <button type="button" class="btn" onClick={restore}>
        Restore from this
      </button>
    </div>
  );
}

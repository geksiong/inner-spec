import { useEffect, useState } from 'preact/hooks';

const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

/* A countdown, with a breathing circle for the breathing practices: four seconds in, six out */
export default function PracticeTimer({ mins, breath }) {
  const [state, setState] = useState('ready'); // ready, running, done
  const [seconds, setSeconds] = useState(0);
  const total = mins * 60;

  useEffect(() => {
    if (state !== 'running') return;
    const start = Date.now();
    setSeconds(0);
    const timer = setInterval(() => {
      const passed = Math.floor((Date.now() - start) / 1000);
      setSeconds(passed);
      if (passed >= total) setState('done');
    }, 200);
    return () => clearInterval(timer);
  }, [state]);

  const running = state === 'running';
  const left = clock(Math.max(0, total - seconds));
  const cue = {
    ready: `${mins} min`,
    done: 'Done',
    running: breath ? (seconds % 10 < 4 ? 'In' : 'Out') : left,
  }[state];
  return (
    <>
      <div class={`breath${running && breath ? ' go' : ''}`}>
        <div>
          <div class="big">{cue}</div>
          <div>{running && breath && `${left} left`}</div>
        </div>
      </div>
      <div class="row">
        <button type="button" class="btn" onClick={() => setState(running ? 'ready' : 'running')}>
          {{ ready: 'Start', running: 'Stop', done: 'Again' }[state]}
        </button>
      </div>
    </>
  );
}

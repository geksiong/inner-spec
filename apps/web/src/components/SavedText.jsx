/* A text field that saves as you type. k: the key in the store. */
export default function SavedText({ s, k, label, help, short, line, max, value }) {
  const props = {
    id: k,
    value: value ?? s.get(k) ?? '',
    onInput: (e) => s.set(k, e.currentTarget.value),
  };
  return (
    <div>
      <label for={k}>{label}</label>
      {help && <p class="help">{help}</p>}
      {line ? (
        <input type="text" maxLength={max} autocomplete="off" {...props} />
      ) : (
        <textarea class={short ? 'short' : ''} {...props} />
      )}
    </div>
  );
}

/* The short facts about a type or style */
export default function Facts({ kind }) {
  const { want, fear, gifts, watch, others, ask } = kind;
  return (
    <div class="facts">
      {want && (
        <div class="two">
          <Fact title="Longs for" text={want} />
          <Fact title="Fears" text={fear} />
        </div>
      )}
      <Fact title="Gifts" text={gifts} />
      <Fact title="Watch for" text={watch} />
      <Fact title="Working with others" text={others} />
      {ask && <Fact title="A question to carry" text={ask} />}
    </div>
  );
}

const Fact = ({ title, text }) => (
  <div>
    <h3>{title}</h3>
    <p>{text}</p>
  </div>
);

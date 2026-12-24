/* Types that are easily confused, beyond the one each article already compares. Each pair shows on both pages. */
export const lookalikes = {
  types: [
    {
      pair: ['INFJ', 'INTJ'],
      text: 'Both look for the pattern and keep most of it to themselves. When a plan is sound but will hurt somebody, an INFJ hesitates over the person, and an INTJ over the plan.',
    },
    {
      pair: ['INFJ', 'INFP'],
      text: 'Both are private and idealistic. An INFJ reads the people in the room and wants things settled. An INFP checks with their own values and would rather leave it open.',
    },
    {
      pair: ['INFJ', 'ISFJ'],
      text: 'Both take quiet care of people. An INFJ is drawn to what someone might become, and an ISFJ to what they need this week.',
    },
    {
      pair: ['INTJ', 'ISTJ'],
      text: 'Both are private, decided and thorough. An ISTJ asks how it was done before, and an INTJ asks why it was done that way at all.',
    },
    {
      pair: ['INTP', 'INFP'],
      text: 'Both are private, curious and slow to close a question. An INTP is bothered most by a contradiction, and an INFP by a compromise of something they believe in.',
    },
    {
      pair: ['INTP', 'ENTP'],
      text: 'Both love to take ideas apart. An ENTP finds out what they think by saying it to someone. An INTP would rather work it out first, and may never mention it.',
    },
    {
      pair: ['ENFP', 'INFP'],
      text: 'Both care about meaning and possibility. An ENFP goes out to meet it and needs time alone afterwards more than people expect. An INFP begins alone and shares it later.',
    },
    {
      pair: ['ENFP', 'ENFJ'],
      text: 'Both are warm and encouraging. An ENFJ steers a group toward an outcome, and an ENFP opens up possibilities and leaves people to choose.',
    },
    {
      pair: ['ENTP', 'ENTJ'],
      text: 'Both are quick, confident and fond of an argument. An ENTJ argues to reach a decision, and an ENTP often argues to see what happens to the idea.',
    },
    {
      pair: ['ESTP', 'ENTP'],
      text: 'Both are quick on their feet and enjoy a challenge. An ESTP works with what is in front of them, and an ENTP with what could be.',
    },
    {
      pair: ['ESTP', 'ISTP'],
      text: 'Both are practical and calm in a crisis. An ESTP works through people and momentum, and an ISTP prefers to be left alone with the problem.',
    },
    {
      pair: ['ISFP', 'ISTP'],
      text: 'Both are private, hands-on and dislike being managed. An ISTP asks if it works, and an ISFP asks if it feels right.',
    },
    {
      pair: ['ESFP', 'ISFP'],
      text: 'Both live through the senses and accept people as they are. An ESFP shares the moment as it happens, and an ISFP may not mention how much it meant.',
    },
    {
      pair: ['ESTJ', 'ESFJ'],
      text: 'Both organise people and keep things running. When the rule and a person collide, an ESTJ begins with the rule and an ESFJ with the person.',
    },
    {
      pair: ['ESFJ', 'ISFJ'],
      text: 'Both are practical and caring. An ESFJ brings people together to help, and an ISFJ quietly does it themselves.',
    },
  ],
  ennea: [
    {
      pair: ['1', '3'],
      text: 'Both work hard and hold high standards. A One asks if it is right, and a Three asks if it succeeds. A One finds it harder to cut a corner that nobody will see.',
    },
    {
      pair: ['1', '8'],
      text: 'Both step in when something is unfair. A One holds anger back and appeals to a principle. An Eight lets it out and relies on their own strength.',
    },
    {
      pair: ['2', '3'],
      text: 'Both are warm, able and aware of how they come across. A Two wants to be needed, and a Three wants to be admired.',
    },
    {
      pair: ['2', '6'],
      text: 'Both are loyal and quick to help. A Two helps to be close, and a Six helps in part to be sure of where they stand.',
    },
    {
      pair: ['3', '8'],
      text: 'Both are driven and like to lead. A Three adapts to win people over. An Eight would rather be respected than liked.',
    },
    {
      pair: ['4', '5'],
      text: 'Both withdraw and feel like outsiders. A Four goes toward the feeling, and a Five steps back from it to think.',
    },
    {
      pair: ['4', '6'],
      text: 'Both can be intense, doubtful and quick to react. A Four fears being ordinary or unseen, and a Six fears being left without support.',
    },
    {
      pair: ['4', '9'],
      text: 'Both can be dreamy and withdrawn. A Four turns the feeling up and wants to be seen as different. A Nine turns it down and prefers not to stand out.',
    },
    {
      pair: ['5', '6'],
      text: 'Both think a great deal before acting. A Five trusts their own conclusions and wants to be left alone with them. A Six tests theirs against other people, and still doubts.',
    },
    {
      pair: ['5', '9'],
      text: 'Both are quiet and need space. A Five becomes sharper and more private when pressed, and a Nine becomes vaguer.',
    },
    {
      pair: ['6', '8'],
      text: 'A Six who charges at fear can look like an Eight. The Six is still arguing with a doubt, and the Eight has usually stopped.',
    },
    {
      pair: ['7', '8'],
      text: 'Both are bold and dislike limits. A Seven avoids pain by moving on, and an Eight meets trouble head on.',
    },
    {
      pair: ['7', '9'],
      text: 'Both like to keep things pleasant. A Seven does it by adding something new, and a Nine by not disturbing what is there.',
    },
  ],
};

/* The pairs one type is in, each as { other, text }. Leaves out the type its article already compares. */
export const lookalikesOf = (lens, code, compared) =>
  (lookalikes[lens] || [])
    .filter(({ pair }) => pair.includes(code))
    .map(({ pair, text }) => ({ other: pair.find((x) => x !== code), text }))
    .filter(({ other }) => other !== compared);

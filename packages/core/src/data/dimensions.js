/* The six shared dimensions, from -1 (lo) to 1 (hi). Everything outside the lenses reads only these. */
export const dims = [
  {
    id: 'energy',
    name: 'Energy',
    lo: 'Inward',
    hi: 'Outward',
    is: {
      hi: 'You recharge and think in company.',
      lo: 'You recharge and think in quiet.',
      mid: 'You move between company and quiet as needed.',
    },
    spec: {
      hi: [
        'I bring energy to a room and get people talking.',
        'I think best out loud, so let me talk it through before I commit.',
        'I may fill silences and take up more airtime than I notice.',
      ],
      lo: [
        'I bring considered thoughts, usually after some quiet.',
        'Send me the topic beforehand and I will arrive with something useful.',
        'I may go quiet, which can look like disagreement when it is only thinking.',
      ],
    },
    see: {
      hi: 'Thinks out loud',
      lo: 'Thinks it over privately',
    },
    meet: {
      hi: 'Give them time to talk it through. Their first sentence is a draft, not a position.',
      lo: 'Send the question ahead, then ask for their view directly and wait for the answer.',
    },
    bridge: {
      hilo: 'You think by talking and they think before talking. Send your question ahead, then leave a real pause after you ask it.',
      lohi: 'They think by talking, so what sounds like a decision may be a draft. Ask "is that settled, or are you exploring?" And tell them when you need time, so your quiet is not read as a no.',
      hihi: 'You will have lively conversations and may both leave without having listened. End by each saying what you heard.',
      lolo: "You will respect each other's quiet, and important things may go unsaid for weeks. Put a regular short check-in on the calendar.",
    },
  },
  {
    id: 'drive',
    name: 'Drive',
    lo: 'Yielding',
    hi: 'Assertive',
    is: {
      hi: 'You step in, decide and push.',
      lo: 'You make room, adapt and wait for the right moment.',
      mid: 'You lead or follow depending on what is at stake.',
    },
    spec: {
      hi: [
        'I bring momentum and will make the call when nobody else does.',
        'Be direct with me. Give me the headline first and room to act.',
        'I may push harder and listen less.',
      ],
      lo: [
        "I bring steadiness and make space for other people's views.",
        'Ask me what I actually think. I may not volunteer that I disagree.',
        'I may say yes to keep things smooth and regret it later.',
      ],
    },
    see: {
      hi: 'Speaks up early, moves fast',
      lo: 'Listens first, takes time',
    },
    meet: {
      hi: 'Lead with the point and the decision you need. Push back plainly, because they usually respect it.',
      lo: 'Slow down and invite disagreement out loud. Treat "fine" as the start of the conversation.',
    },
    bridge: {
      hilo: 'Your pace can close the conversation before they have entered it. Ask for their view first, and check that a yes is a real yes.',
      lohi: 'They may read your silence as agreement. Say your concern early and in one sentence, even if it is not fully formed.',
      hihi: 'You will move fast and may end up competing for the wheel. Agree who decides what before you start.',
      lolo: 'You will be considerate, and the decision may never get made. Set a date and name who makes the call.',
    },
  },
  {
    id: 'warmth',
    name: 'Focus',
    lo: 'Task and logic',
    hi: 'People and feeling',
    is: {
      hi: 'You weigh how things land on people.',
      lo: 'You weigh whether things are right and make sense.',
      mid: 'You weigh both the logic and the people.',
    },
    spec: {
      hi: [
        'I bring care and notice how a decision lands on people.',
        'A moment of human contact before the agenda goes a long way with me.',
        'I may take blunt words personally or soften a message until it is unclear.',
      ],
      lo: [
        'I bring clear, even-handed analysis.',
        'Critique the idea freely. I will not take it as an attack.',
        'I may sound colder than I feel and skip straight to fixing.',
      ],
    },
    see: {
      hi: 'Talks about the people first',
      lo: 'Talks about the task first',
    },
    meet: {
      hi: 'Start with the person, then the problem. Say what you appreciated before what needs to change.',
      lo: 'Bring reasons and evidence. Do not mistake their brevity for dislike.',
    },
    bridge: {
      hilo: 'Their bluntness is usually about the work, not about you. Give them your reasoning along with the feeling.',
      lohi: 'You may skip a step that matters to them. Acknowledge the person before you solve the problem.',
      hihi: 'You will look after each other and may avoid the hard message. Agree that honesty counts as care.',
      lolo: 'You will be efficient and may miss that someone is hurt, including one of you. Ask "how is this landing?" once per conversation.',
    },
  },
  {
    id: 'ideas',
    name: 'Attention',
    lo: 'Concrete',
    hi: 'Abstract',
    is: {
      hi: 'You notice patterns, meanings and what could be.',
      lo: 'You notice facts, details and what works now.',
      mid: 'You move between the details and the bigger pattern.',
    },
    spec: {
      hi: [
        'I bring connections and possibilities others may not see yet.',
        'Tell me why it matters before you tell me how it works.',
        'I may drift from the practical step that is needed today.',
      ],
      lo: [
        'I bring realism and an eye for what will actually work.',
        'Give me a concrete example and I am with you.',
        'I may dismiss an idea too early because it is untested.',
      ],
    },
    see: {
      hi: 'Starts from the big picture',
      lo: 'Starts from specifics',
    },
    meet: {
      hi: 'Open with the purpose and the pattern. Let the idea breathe before you list the problems.',
      lo: 'Open with a real example, the facts and the next step.',
    },
    bridge: {
      hilo: 'They need ground under the idea. Bring one worked example before the vision.',
      lohi: 'They are sketching, not planning. Ask what the idea is for before you test the details.',
      hihi: 'You will generate more ideas than either of you finishes. Choose one, and choose a first step.',
      lolo: 'You will get it done, and may not ask whether it should be done. Pause once to question the goal.',
    },
  },
  {
    id: 'order',
    name: 'Structure',
    lo: 'Open-ended',
    hi: 'Planned',
    is: {
      hi: 'You like things decided, planned and finished.',
      lo: 'You like room to adapt and discover.',
      mid: 'You plan the important parts and leave the rest loose.',
    },
    spec: {
      hi: [
        'I bring follow-through. If I said it, it is on a list.',
        'Tell me early when plans change.',
        'I may grip the plan after it has stopped being useful.',
      ],
      lo: [
        'I bring flexibility and stay calm when plans change.',
        'Give me the goal and the real deadline, then leave the route to me.',
        'I may leave things open until someone else is anxious.',
      ],
    },
    see: {
      hi: 'Wants things settled',
      lo: 'Keeps options open',
    },
    meet: {
      hi: 'Agree the plan and the date, and warn them early about changes.',
      lo: 'Agree the outcome and the one deadline that matters. Leave the rest loose.',
    },
    bridge: {
      hilo: 'Your plan can feel like a cage to them. Fix the outcome and the date, and let go of the route.',
      lohi: 'Your openness can feel like unreliability to them. Tell them what is certain, and when the rest will be.',
      hihi: 'You will be organised, and rattled together when the plan breaks. Decide in advance what may slip.',
      lolo: 'You will adapt easily and may miss the deadline together. Choose one date that cannot move.',
    },
  },
  {
    id: 'tide',
    name: 'Emotional tide',
    lo: 'Steady',
    hi: 'Sensitive',
    is: {
      hi: 'You feel things strongly and pick up trouble early.',
      lo: 'You stay level when things get rough.',
      mid: 'You feel the waves and usually find your footing.',
    },
    spec: {
      hi: [
        'I bring early warning. I often sense a problem before it has a name.',
        'Be clear about where things stand. Uncertainty costs me more than bad news.',
        'I may replay a small comment for days.',
      ],
      lo: [
        'I bring calm when things go wrong.',
        'Tell me plainly if something is urgent for you, because I may not feel it.',
        'I may underplay a real problem or seem not to care.',
      ],
    },
  },
];

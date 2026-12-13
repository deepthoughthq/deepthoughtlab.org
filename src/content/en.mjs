// English copy. Keep sentences plain. No statistics without a source.
export default {
  lang: 'en',
  langName: 'English',
  otherLangLabel: '한국어',
  site: {
    name: 'Deep Thought Lab',
    tagline: 'An independent lab for the practice of asking better questions.',
    description:
      'Deep Thought Lab is an independent lab that studies the practice of asking better questions. One question every Monday, open experiments, and free tools.',
  },
  nav: { newsletter: 'Newsletter', questions: 'Questions', engine: 'Engine', diary: 'Diary', experiments: 'Experiments', about: 'About' },
  ui: {
    skip: 'Skip to content',
    menu: 'Menu',
    theme: 'Switch between light and dark',
    now: 'This week',
    next: 'Upcoming',
    past: 'Asked',
    published: 'Published',
    starts: 'First question',
    count: 'Question {n} of 42',
    open: 'Open the question card',
    list: 'See it in the syllabus',
    all: 'All 42 questions',
    feedTitle: 'Deep Thought Lab · Weekly question',
  },
  chapters: [
    { title: 'Questions', text: 'What a question is, and what makes one good.' },
    { title: 'How to think', text: 'Thinking versus reacting. Belief versus evidence.' },
    { title: 'Mastery', text: 'Practice, teachers, and what repetition makes of us.' },
    { title: 'AI', text: 'What to hand over, what to keep, and who should lead.' },
    { title: 'Quantum mechanics', text: 'Observation, two possibilities at once, and acting without certainty.' },
    { title: 'Poverty', text: 'Money, belief, inheritance, and how much is enough.' },
    { title: 'War', text: 'The fights we are in, and the ones we keep repeating.' },
    { title: 'Life', text: 'The path so far, the next one, and the question not yet asked.' },
  ],
  qnotes: {
    40: { tag: 'Soft launch' },
    41: { note: 'A homework week: ask your parents, or the oldest person you can reach, and bring back what you hear.' },
    42: { tag: 'Official opening', note: 'Asked on a Wednesday, the day the lab officially opens.' },
  },
  footer: {
    explore: 'Explore',
    lab: 'Lab',
    contact: 'Contact',
    charter: 'Charter',
    privacy: 'Privacy',
    support: 'Support the lab',
    feed: 'RSS feed',
    promise: 'Free to read. No ads. No tracking.',
    rights: '© 2026 Deep Thought Lab',
  },

  home: {
    title: 'Deep Thought Lab · A lab for better questions',
    hero: {
      eyebrow: 'An independent lab for the practice of questioning',
      title1: 'Answers are everywhere.',
      title2: 'Good questions are rare.',
      lead:
        'Deep Thought Lab studies how questions are built, how they can be tested, and what they change. We publish one question every Monday, run small experiments in the open, and share every tool for free.',
      cta1: 'Read this week’s question',
      cta2: 'About the lab',
    },
    facts: [
      ['42', 'questions, one each week'],
      ['8', 'chapters, from questions to life'],
      ['6', 'experiments, run in the open'],
      ['0', 'ads, trackers or paywalls'],
    ],
    work: {
      eyebrow: 'What the lab does',
      title: 'Four things, all of them free.',
      intro:
        'The lab is small on purpose. It keeps a syllabus, two tools and a set of experiments, and it publishes all of them.',
      items: [
        {
          title: 'The Questions',
          text: 'A 42-week syllabus. One question each Monday from 7 December 2026 to 22 September 2027, each with a short card you can use alone or in a group.',
          link: 'See the syllabus',
          to: 'questions',
        },
        {
          title: 'Question Engine',
          text: 'A scoring sheet for questions. Check any question against eight criteria, get a score from 1 to 10, then rewrite it until it earns a better one.',
          link: 'Score a question',
          to: 'engine',
        },
        {
          title: '30-Day Diary',
          text: 'One question a day for thirty days, in four weeks: discover, believe, act, and live as yourself. Start on any day you like.',
          link: 'Open the diary',
          to: 'diary',
        },
        {
          title: 'Experiments',
          text: 'Claims about questions are easy to make. We turn ours into small experiments with a method, a measure and a published result.',
          link: 'Read the experiments',
          to: 'experiments',
        },
      ],
    },
    method: {
      eyebrow: 'The method',
      title: 'Three ways to turn a question around.',
      intro:
        'Our working premise is simple: a mind goes looking for answers to whatever question it is handed. So before we look for a better answer, we rewrite the question.',
      moves: [
        { k: 'From why to how', before: 'Why did this happen to me?', after: 'How can I solve this?' },
        { k: 'From problem to solution', before: 'This is impossible.', after: 'What would it take to make this possible?' },
        { k: 'From limit to possibility', before: 'This is all I am capable of.', after: 'What have I not tried yet?' },
      ],
      note: 'This is a premise, not a proven law. That is why it is also the lab’s first experiment.',
      noteLink: 'See Experiment E1',
    },
    chapters: {
      eyebrow: 'The syllabus',
      title: 'Eight chapters, forty-two weeks.',
      intro:
        'The questions start with the question itself and widen from there: to how we think, how we master things, how we work with AI, and how we live with uncertainty, poverty, conflict and time.',
      range: 'Questions {a}–{b}',
    },
    beliefs: {
      eyebrow: 'What we believe',
      title: 'Five working beliefs.',
      intro: 'They are held firmly and tested regularly. If an experiment contradicts one, the belief changes, not the result.',
      items: [
        ['The quality of a question shapes the quality of a life.', ''],
        ['Answers are abundant. Questions are what is missing.', ''],
        ['Questioning is a muscle. It grows a little every day.', ''],
        ['We check our own sources first.', ''],
        ['Nobody asks alone. We ask together.', ''],
      ],
    },
    timeline: {
      eyebrow: 'Road to opening',
      title: 'From the first question to the forty-second.',
      items: [
        { date: '7 Dec 2026', title: 'Question 1', text: 'The lab opens its notebook. One question every Monday from here.', now: true },
        { date: 'January 2027', title: 'Diary and Engine', text: 'Planned: an open run of the 30-Day Diary, and the first test of the Question Engine.' },
        { date: '6 Sep 2027', title: 'Soft launch', text: 'Question 40: What is my next path?' },
        { date: '22 Sep 2027', title: 'Official opening', text: 'Question 42, and the results of the experiments that ran all year.' },
      ],
    },
    follow: {
      eyebrow: 'Follow along',
      title: 'A new question, every Monday.',
      text: 'Subscribe to the feed, or write to us and we will let you know when the lab officially opens.',
      feed: 'Subscribe by RSS',
    },
  },

  questions: {
    title: 'The 42 Questions · Deep Thought Lab',
    eyebrow: 'The syllabus',
    h1: 'Forty-two questions.',
    lead:
      'One question each Monday, from 7 December 2026 to 22 September 2027. The whole syllabus is public from the first day. Each week the current question gets a card: why it matters, a better way to ask it, and one small experiment to try.',
    meta: ['42 weeks', '8 chapters', 'Free to use'],
    description:
      'The full syllabus of Deep Thought Lab: forty-two questions in eight chapters, one each Monday from 7 December 2026 to 22 September 2027.',
  },

  card: {
    back: 'All questions',
    labels: {
      why: 'Why this question',
      rewrite: 'Ask it better',
      experiment: 'This week’s experiment',
      alone: 'Ask alone',
      together: 'Ask together',
      source: 'Source',
    },
    rules: 'Ground rules for groups: three or four people, about thirty minutes. No debates about politics or religion. Nobody is singled out, and nobody is blamed.',
    next: 'Next question',
    scoreIt: 'Score your own question',
  },

  cards: {
    1: {
      description:
        'Question 1 of 42 from Deep Thought Lab: What question am I living inside right now? Why it matters, a better way to ask it, and a three-day experiment.',
      why: [
        'We ask ourselves questions all day, and most of them run on autoplay: the same few questions, repeated, without our noticing that we are asking them.',
        'The lab’s working premise is that a mind goes looking for answers to whatever question it is handed. Hold on to “Why do I keep failing?” and you will collect reasons. Hold on to “What can I learn here?” and you will find a next step.',
        'So the first question of the series is about the question you are already inside.',
      ],
      rewrite: {
        before: { q: 'Why am I always the one falling behind?', s: 2 },
        after: { q: 'What have I not tried yet?', s: 8 },
        note: 'The first looks backward, at something you cannot change. The second looks at something you can still do.',
      },
      experiment: [
        'For three days, write down the questions that cross your mind, exactly as they come. Do not tidy them.',
        'Pick the one that shows up most often. Give it a score from 1 to 10, then rewrite it until it would score a 10.',
      ],
      alone: 'What pattern do my most frequent questions follow?',
      together:
        'Each person shares the question they are living inside right now. Then everyone rewrites one other person’s question, once.',
      source: 'Chapter 1, “Questions decide a life”, and Chapter 4, “Change the frame with a question”, of the lab’s source text.',
    },
  },

  engine: {
    title: 'Question Engine · Deep Thought Lab',
    description:
      'Score any question from 1 to 10 against eight criteria, then rewrite it. A free self-check tool from Deep Thought Lab. Nothing you type leaves your browser.',
    eyebrow: 'Tool · v0, self-check edition',
    h1: 'Question Engine',
    lead:
      'A scoring sheet for questions. Write one down, check it against eight criteria, and see what it scores from 1 to 10. Then rewrite it and score it again.',
    meta: ['Free', 'Runs in your browser', 'Nothing is sent anywhere'],
    steps: {
      s1: { title: 'Write your question', hint: 'The one you keep coming back to. Write it the way you actually say it to yourself.', placeholder: 'Why am I always behind?' },
      s2: { title: 'Check the eight criteria', hint: 'Tick each one your question really meets. Be strict. Each adds a point.' },
      s3: { title: 'Check for three traps', hint: 'Each trap costs a point.' },
      s4: { title: 'Rewrite it', hint: 'Use one of the three moves, then score the new version.' },
    },
    criteria: [
      ['Clear purpose', 'It is obvious what this question is for.'],
      ['Within my control', 'It focuses on what I can influence, not on what I cannot.'],
      ['Depth', 'It makes me think past the first, surface answer.'],
      ['New angle', 'It opens a view I have not been using.'],
      ['Wider possibilities', 'It expands the options instead of narrowing them.'],
      ['Concrete', 'It can lead to a specific answer I could act on.'],
      ['Growth, not blame', 'It points toward growth rather than criticism.'],
      ['Forward', 'It admits what is hard, and still moves toward what can be built.'],
    ],
    traps: [
      ['Closed', 'It can be answered with a yes or a no.'],
      ['Comparing or blaming', 'It measures me against someone, or looks for someone at fault.'],
      ['Leading', 'The answer I want is already built into it.'],
    ],
    rewrites: [
      ['From why to how', 'How can I …?'],
      ['From problem to solution', 'What would it take to …?'],
      ['From limit to possibility', 'What have I not tried …?'],
    ],
    rewriteBtn: 'Score this version',
    panel: {
      label: 'Score',
      how: 'Every question starts at 2. Each criterion adds 1 and each trap takes 1 away. The lowest score is 1, the highest is 10.',
      keep: 'Save to my list',
      history: 'My questions',
      empty: 'Saved questions appear here. They are stored in this browser only.',
      clear: 'Clear',
    },
    verdicts: {
      empty: 'Write a question to begin.',
      low: 'A question that closes doors. Rewrite it.',
      mid: 'A workable question. One rewrite will lift it.',
      high: 'A strong question. Worth sitting with.',
      top: 'A question worth living inside for a while.',
    },
    hints: {
      statement: 'This reads as a statement. End it with a question mark before you score it.',
      why: 'It starts from “why”. Try the first move: from why to how.',
      closed: 'This looks like a yes-or-no question. Check the first trap.',
      absolute: 'Words like “always”, “never” or “only me” often hide a limit. Try the third move.',
    },
    note:
      '<strong>About this version.</strong> The eight criteria come from the lab’s source text. In v0 you are the judge, which is part of the training. An AI-assisted version is being prepared as Experiment E2, which asks a simple thing: does a machine score a question the way three people do?',
  },

  diary: {
    title: '30-Day Question Diary · Deep Thought Lab',
    description:
      'One question a day for thirty days, in four weeks: discover, believe, act, and live as yourself. A free diary from Deep Thought Lab, with a printable layout.',
    eyebrow: 'Tool · 30 days',
    h1: '30-Day Question Diary',
    lead:
      'One question a day for thirty days. Ask it in the morning, carry it through the day, and write a few lines at night. Four weeks, four movements: discover, believe, act, and live as yourself.',
    meta: ['Free', 'Start any day', 'Printable'],
    howto: [
      ['One question a day', 'Start with one. Do not read ahead, and do not double up to catch up.'],
      ['Do not force an answer', 'A question is a seed. Some take a day to answer, some take a year.'],
      ['Write it down', 'A few honest lines are enough. The record is what lets you see the change.'],
    ],
    progress: '{n} of 30 days',
    reset: 'Reset',
    print: 'Print the diary',
    dayLabel: 'Day',
    weekLabel: 'Week {n}',
    taskLabel: 'This week’s task',
    weeks: [
      {
        title: 'Questions that discover me',
        task: 'Choose the one word that describes you best.',
        days: [
          'Who am I?',
          'What is happiness to me?',
          'What is success to me?',
          'What is freedom to me?',
          'What do I believe?',
          'Which value do I hold most dear?',
          'When do I feel most alive?',
        ],
      },
      {
        title: 'Questions that strengthen belief',
        task: 'Take one answer from this week and ask “why?” five times in a row.',
        days: [
          'Why am I living this life, now?',
          'If I cannot begin here and now, will I be able to begin there and later?',
          'Why? Why did I choose this path?',
          'Why not? What is the reason I could not try?',
          'Why not you? Why do I think I could not be the one to do it?',
          'Why not now? If not now, when?',
          'How much do I trust myself?',
        ],
      },
      {
        title: 'Questions that design action',
        task: 'Make the smallest change you can, and write about it that evening.',
        days: [
          'What is the smallest challenge I can take on today?',
          'Why am I afraid of change?',
          'What was the biggest turning point of my life, and which choice created it?',
          'In what kind of environment do I do my best work?',
          'When does my motivation drop?',
          'Which change do I want most?',
          'What do I want to create in my life?',
        ],
      },
      {
        title: 'Questions for living as myself',
        task: 'Say one genuinely kind thing to yourself, and note how it feels.',
        days: [
          'How much do I respect myself?',
          'What is money to me?',
          'Am I fully living this moment?',
          'What should I be most grateful for?',
          'What do I need to say to myself more often?',
          'What do I need to put down?',
          'How might my life affect someone else’s?',
          'Which one sentence describes me best?',
          'What is the most powerful question I can ask today?',
        ],
      },
    ],
    footnote: 'Day 27 is missing from the 2025 edition of the lab’s source text. The lab wrote this one to fill the gap.',
    routine: {
      eyebrow: 'A short daily routine',
      title: 'Three questions in the morning, three at night.',
      intro: 'If thirty days feels like too much, start here. It takes a few minutes at each end of the day.',
      morning: ['Morning', ['Who do I want to be today?', 'What is the one thing that matters most today?', 'What can I do today that helps someone?']],
      evening: ['Evening', ['What is the most important thing I learned today?', 'What could I do differently tomorrow?', 'What am I grateful for today?']],
    },
    closing: { eyebrow: 'Day 31', q: 'Now choose the one question you will ask yourself every day.' },
    note:
      '<strong>Doing it together.</strong> The lab plans to run the diary in the open in January 2027, as Experiment E3. Details will be posted on this page.',
  },

  experiments: {
    title: 'Experiments · Deep Thought Lab',
    description:
      'Six small, open experiments from Deep Thought Lab. Each takes a claim about questions and gives it a method, a measure and a published result.',
    eyebrow: 'Open lab notebook',
    h1: 'Experiments',
    lead:
      'Claims about questions are easy to make and rarely tested. The lab turns its own claims into small experiments, each with a method, a measure and a published result, including the ones that fail.',
    meta: ['6 experiments', 'Small enough to run yourself', 'Results published here'],
    labels: { claim: 'Claim', method: 'Method', measure: 'Measure', when: 'When' },
    status: { open: 'Open', planned: 'Planned' },
    items: [
      {
        id: 'E1',
        status: 'open',
        title: 'Change the question, change the answers.',
        claim: 'A “how” question produces more usable answers than a “why” question about the same concern.',
        method: 'Pick one concern. Write for five minutes on a “why” version of it, then five minutes on a “how” version.',
        measure: 'The number of answers each produced, and how many of them you could act on this week.',
        when: 'December 2026, alongside Questions 1 to 3.',
      },
      {
        id: 'E2',
        status: 'planned',
        title: 'Can a question be scored?',
        claim: 'The quality of a question can be scored from 1 to 10 in a way that different judges agree on.',
        method: 'Twenty questions, scored separately by three people and by the Question Engine.',
        measure: 'How closely the scores agree, between people and between people and machine.',
        when: 'Question 3, then again in the AI chapter, Questions 18 to 21.',
      },
      {
        id: 'E3',
        status: 'planned',
        title: 'Thirty days, then sixty.',
        claim: 'A daily question becomes deliberate practice in about thirty days and a habit of mind after about sixty.',
        method: 'An open run of the 30-Day Question Diary, with a self-assessment on day 30 and again on day 60.',
        measure: 'How many people finish, and what they report at each checkpoint.',
        when: 'Planned to start on 4 January 2027.',
      },
      {
        id: 'E4',
        status: 'planned',
        title: 'Three questions a day.',
        claim: 'Recording three questions a day, for long enough, reveals the handful of questions that actually run a life.',
        method: 'One person records three questions a day until the lab opens, and publishes the log.',
        measure: 'The questions that keep returning, narrowed to the twenty that matter most.',
        when: 'Through 22 September 2027.',
      },
      {
        id: 'E5',
        status: 'planned',
        title: 'We see what we believe.',
        claim: 'Once something is on your mind, you start noticing it everywhere.',
        method: 'Choose one word for a week. Each day, record how many times you noticed it.',
        measure: 'The daily count, from the first day to the last.',
        when: 'During the chapter on how to think, January to February 2027.',
      },
      {
        id: 'E6',
        status: 'open',
        title: 'Four questions, forty-two weeks apart.',
        claim: 'Four root questions run through a life, and our answers to them move.',
        method: 'Answer the same four questions in week 1 and in week 42: What is happiness, success, freedom and money to me?',
        measure: 'What changed between the two sets of answers, in your own words.',
        when: 'Now, and again on 22 September 2027.',
      },
    ],
    report: {
      title: 'How we report',
      body: [
        'Every experiment is written up the same way: what we expected, what we did, the numbers, and what we learned. A result that contradicts the claim is published the same way as one that supports it.',
        'Each experiment is small enough to run yourself in a week or less. If you try one, we would like to hear what you found.',
      ],
    },
    check: {
      title: 'Source check',
      body: [
        'The lab’s method comes from a book, and books collect numbers and quotations that are repeated more often than they are verified. So the lab checks its own source first.',
        'Any figure or quotation we cannot trace to an original source is corrected or removed in the next edition, and the correction is noted here.',
      ],
    },
  },

  // Used only when NEWSLETTER_ACTION is set at build time.
  newsletter: {
    form: {
      label: 'Your email address',
      placeholder: 'Your email address',
      button: 'Send me the Monday question',
    },
    popup: {
      close: 'Close',
      title: 'One question. One word. Every Monday.',
      lines: [
        'Join the lab’s Monday letter.',
        'Every Monday, one question to help you think for yourself, notice what matters, and decide what is yours.',
        'A few minutes to read. A question to keep for life.',
      ],
      button: 'Send me the free letter',
      later: 'Not now',
      note: 'No spam. No ads.',
    },
    strip: {
      title: 'Start your week with a better question.',
      text: 'One question and one word every Monday, dug all the way down. Written by Quinn Wren.',
      noteLead: 'First letter:',
      note: 'Monday, 4 January 2027.',
    },
    band: {
      eyebrow: 'Keep asking',
      title: 'Get next Monday’s question in your inbox.',
      note: 'Free. No ads, no spam. Leave with one click.',
    },
    page: {
      title: 'The Monday Question · Deep Thought Lab',
      description: 'Every Monday, one question and one word, dug all the way down: where the word comes from, what wise people said, a better way to ask, and one thing to try. Free.',
      h1: 'One question. One word. Every Monday. For free.',
      quote: '“Answers are everywhere. Good questions are rare.”',
      body: [
        'Every Monday, Quinn Wren takes one question from the lab’s notebook and one word inside it, and digs: where the word comes from in many languages, what wise people across the world have said, what it means for how we live, and one small thing to try that week.',
        'It takes a few minutes, as long as the thought stays focused. Subscribers get each letter first, and four weeks later it opens to everyone in the archive. The first letter goes out on Monday, 4 January 2027.',
      ],
      ps: 'P.S. No spam. No ads. No hot takes. Just one question you can use.',
      inside: {
        title: 'What each letter holds.',
        items: [
          ['A warm-up', 'A few questions to wake the mind before we begin.'],
          ['The question', 'One line. The same question for everyone that week.'],
          ['The word', 'One word inside the question, traced through many languages.'],
          ['Other minds', 'What thinkers and traditions across the world have said.'],
          ['What the lab means by it', 'Quinn’s own working answer, held open.'],
          ['Ask it better', 'The question, rewritten so it opens more than it closes.'],
          ['This week', 'Notice one thing. Write one page.'],
          ['Your reply', 'One line back, if you like. Every reply is read.'],
        ],
        note: 'Unsubscribe from any letter with one click. Your address is used for this letter and nothing else.',
      },
    },
    thanks: {
      title: 'Check your inbox · Deep Thought Lab',
      h1: 'One more step: check your inbox.',
      body: [
        'We just sent you a short email. Open it and tap the button to confirm, and you are in.',
        'Can’t find it? Look in Promotions or Spam, and move it to your inbox so Monday’s letter lands where you will see it.',
      ],
      link: 'Meanwhile, read the questions so far →',
    },
    confirmed: {
      title: 'You’re in · Deep Thought Lab',
      h1: 'You’re in. See you on Monday.',
      body: [
        'Your first letter arrives on Monday, 4 January 2027: one question, one word, dug all the way down.',
        'Reply to any letter if a question stays with you. Quinn reads every reply.',
      ],
      link: 'Until then, read the questions so far →',
    },
  },

  support: {
    title: 'Support the lab · Deep Thought Lab',
    description: 'Everything at Deep Thought Lab is free. If it helped you, you can help keep it that way with a one-time gift.',
    eyebrow: 'Support',
    h1: 'Support the lab',
    lead: 'Everything here is free to read and free to use. If a question or a tool helped you, a gift helps us keep it that way.',
    meta: ['Optional', 'One-time gift', 'Paid through Stripe'],
    give: {
      title: 'Make a gift',
      body: ['Gifts pay for the domain, the tools and the time it takes to write and test each question. Nothing is locked behind a gift, and nobody is asked twice.'],
      cta: 'Give through Stripe',
      note: 'You will leave this site for a secure Stripe page. We never see your card details.',
    },
    promise: {
      title: 'What stays the same',
      list: ['Every question, tool and experiment stays free.', 'No ads, no trackers, no paywalls.', 'Gifts never change what we publish or who we publish it for.'],
    },
  },

  about: {
    title: 'About · Deep Thought Lab',
    description:
      'What Deep Thought Lab is, what it believes, how it works, and how to reach it. An independent, self-funded lab for the practice of asking better questions.',
    eyebrow: 'Charter · v0.1',
    h1: 'About the lab',
    lead: 'Deep Thought Lab is a small, independent lab with one subject: the practice of asking better questions.',
    meta: ['Independent', 'Self-funded', 'Open to everyone'],
    mission: { eyebrow: 'Mission', text: 'To help people find deeper questions, and make their own path with them.' },
    sections: [
      {
        id: 'name',
        title: 'The name',
        body: [
          'In Douglas Adams’s <em>The Hitchhiker’s Guide to the Galaxy</em>, a computer called Deep Thought is asked for the answer to life, the universe and everything. After a very long time it delivers one. The answer is useless, it explains, because nobody ever worked out what the question was.',
          'The lab takes that as its brief. Answers have never been cheaper to produce. What is still scarce, and still ours to do, is the question.',
        ],
      },
      {
        id: 'work',
        title: 'How it works',
        body: [
          'The lab publishes one question every Monday for forty-two weeks, keeps two free tools, and runs a small set of experiments in the open.',
          '<strong>The source is the method.</strong> The lab’s approach comes from a book on the practice of questioning, written by the lab’s founder. The current edition dates from 2025. A revised and expanded edition is planned for 22 September 2027.',
          '<strong>The lab is the experiment.</strong> Everything the book claims is treated here as something to test.',
        ],
      },
      {
        id: 'not',
        title: 'What we do not do',
        list: [
          'We do not use numbers or quotations we cannot trace to a source.',
          'We do not sell answers.',
          'We do not run ads, and we do not accept donations.',
          'We do not host arguments about politics or religion.',
        ],
      },
      {
        id: 'independence',
        title: 'Independence',
        body: [
          'The lab is self-funded and has no sponsors, investors or advertisers. It is not affiliated with any company, school or other organisation.',
        ],
      },
      {
        id: 'privacy',
        title: 'Privacy',
        body: [
          'This site sets no cookies, runs no analytics and loads nothing from third parties. The Question Engine and the Diary save what you enter, and the light or dark choice you make, in your own browser only, and you can clear it at any time.',
          'The site is served by GitHub Pages, which, like any web host, may log technical details such as IP addresses for security purposes.',
          'The Monday Question is sent with Kit. When you sign up, your email address goes to Kit and is used for this letter and nothing else. Like most email services, Kit counts whether each email is opened and which links are clicked. We look at those counts only to learn whether the letter is useful. We never sell or share your address, and you can leave with one click from any letter. The sign-up box that appears on this site remembers, in your browser only, that you have already seen it.',
        ],
      },
      {
        id: 'contact',
        title: 'Contact',
        body: ['Questions are welcome, especially good ones: <a href="mailto:hello@deepthoughtlab.org">hello@deepthoughtlab.org</a>'],
      },
    ],
    promises: {
      eyebrow: 'Three promises',
      title: 'What you can hold us to.',
      items: [
        ['Show first', 'We show our own work first: our questions, our experiments and our mistakes.'],
        ['Trust first', 'An answer may come late. We never force one.'],
        ['Keep the space', 'Free to read, free of ads, and free of quarrels.'],
      ],
    },
  },

  lost: {
    title: 'Page not found · Deep Thought Lab',
    code: 'Error 404',
    h1: 'Don’t panic.',
    text: 'The page you were looking for is not here. It may have moved, or it may never have existed. A better question might be: where did you want to go?',
    home: 'Back to the home page',
    all: 'See all 42 questions',
  },
};

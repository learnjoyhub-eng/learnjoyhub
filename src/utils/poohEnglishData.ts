import type { WorkbookTopic } from './gkWorkbookData';

// 3rd Standard ICSE English: "Pooh Gets into a Tight Hole" and its worksheets.
// Passages are our own short retellings/writing, not textbook text.
// Topic ids share one saved-stars store with the other workbooks, so keep them unique ("pooh-" prefix).

const TF = ['True', 'False'];
const MM = ['many', 'much'];
const BLENDS = ['fr', 'gr', 'sm', 'sn'];

const POOH_STORY = [
  'One day, Pooh Bear was walking through the forest, humming a little song. He came to a hole in a bank and thought, "That hole means Rabbit, and Rabbit means food!"',
  'Pooh squeezed in. Rabbit was polite and gave him honey and milk. Pooh ate and ate until nothing was left.',
  'Then Pooh tried to go home. His head and paws came out of the hole, but his round tummy did not. He was stuck! He could not go out and he could not go back.',
  'Rabbit went out by the back door and ran to fetch Christopher Robin. "You must wait until you are thin again," said Christopher Robin kindly. "It will take a week, and you cannot eat anything."',
  'A big tear rolled down Pooh\'s cheek. Every day Christopher Robin read him a story to cheer him up.',
  'After a week, Christopher Robin, Rabbit and all their friends pulled together. Pop! Pooh came out like a cork from a bottle. He thanked his friends and went on with his walk, humming happily.',
];

const CROW_STORY = [
  'A thirsty crow flew over a dry field. Under a tree he saw a tall pot with a little water at the bottom. He pushed his beak in, but he could not reach it.',
  'The crow did not give up. He saw many small stones nearby. One by one, he dropped them into the pot. Slowly, the water came up to the top.',
  'The clever crow drank the cool water and flew away happily.',
];

export const POOH_ENGLISH_TOPICS: WorkbookTopic[] = [
  {
    id: 'pooh-story', name: 'Story Time', em: '🍯', color: '#d97706', sub: 'Comprehension: Pooh gets stuck',
    acts: [
      { type: 'mcq', kind: 'Read & answer', title: 'Pooh Gets into a Tight Hole', hint: 'Read the story. Then tap the best answer.', passage: POOH_STORY, qs: [
        { e: '🕳️', q: 'Whose home was in the hole?', opts: ["Owl's", "Rabbit's", "Christopher Robin's"], a: 1 },
        { e: '💭', q: 'Why was Pooh happy to find the hole?', opts: ['He thought he would get food', 'He wanted to sleep', 'He was lost'], a: 0 },
        { e: '🍯', q: 'What did Pooh eat and drink?', opts: ['Cake and tea', 'Carrots and juice', 'Honey and milk'], a: 2 },
        { e: '😮', q: 'Why did Pooh get stuck?', opts: ['The door was locked', 'He had eaten too much', 'Rabbit held his leg'], a: 1, why: 'His tummy was too round to fit through the hole.' },
        { e: '🚪', q: 'How did Rabbit get out to find help?', opts: ['By the back door', 'Through a window', 'He climbed over Pooh'], a: 0 },
        { e: '📅', q: 'How long did Pooh have to wait to get thin?', opts: ['One day', 'One month', 'One week'], a: 2 },
        { e: '📖', q: 'How did Christopher Robin cheer Pooh up?', opts: ['He gave him honey', 'He read him stories', 'He laughed at him'], a: 1 },
        { e: '🍾', q: 'Pooh came out "like a cork from a bottle". What does this mean?', opts: ['He came out suddenly, with a pop', 'He came out very slowly', 'He was made of cork'], a: 0 },
      ] },
      { type: 'mcq', kind: 'True or False', title: 'True or false?', hint: 'Think about the Pooh story.', passage: POOH_STORY, qs: [
        { e: '🎵', q: 'Pooh was humming as he walked.', opts: TF, a: 0 },
        { e: '🐰', q: 'Rabbit was rude and gave Pooh nothing.', opts: TF, a: 1, why: 'Rabbit was polite and shared his food.' },
        { e: '🍽️', q: 'Pooh ate lots of food while he was stuck.', opts: TF, a: 1, why: 'He had to stop eating until he was thin again.' },
        { e: '🤝', q: 'Friends pulled together to free Pooh.', opts: TF, a: 0 },
      ] },
      { type: 'mcq', kind: 'Think', title: 'Think about it', hint: 'Choose the answer that makes the best sense.', qs: [
        { e: '😢', q: 'How did Pooh feel when he heard he could not eat for a week?', opts: ['Sad', 'Proud', 'Sleepy'], a: 0 },
        { e: '💛', q: 'What kind of friend was Christopher Robin?', opts: ['Selfish', 'Kind', 'Lazy'], a: 1 },
        { e: '💡', q: 'What can we learn from this story?', opts: ['Never visit friends', 'Holes are always safe', 'Do not be greedy'], a: 2 },
        { e: '🙏', q: 'What should Pooh say to his friends at the end?', opts: ['Go away!', 'Thank you for helping me.', 'Give me more honey!'], a: 1 },
      ] },
    ],
  },
  {
    id: 'pooh-animals', name: 'Animals in Stories', em: '🦊', color: '#16a34a', sub: 'Comprehension: more reading',
    acts: [
      { type: 'mcq', kind: 'True or False', title: 'Animals in stories', hint: 'Think of the fairy tales you know.', qs: [
        { e: '🗣️', q: 'In most fairy tales, animals act like humans.', opts: TF, a: 0 },
        { e: '🐺', q: 'Animals in stories are always shown as good animals.', opts: TF, a: 1, why: 'Some are bad or tricky, like the wolf in Little Red Riding Hood.' },
        { e: '🐢', q: 'Characters like the hare and tortoise, and the fox and crow, were real.', opts: TF, a: 1, why: 'They are made-up characters.' },
        { e: '✍️', q: 'Writers can teach difficult thoughts and values through animal characters.', opts: TF, a: 0 },
        { e: '🔬', q: 'Some scientists think children should learn about the real nature of animals.', opts: TF, a: 0 },
      ] },
      { type: 'mcq', kind: 'Think', title: 'Writers and scientists', hint: 'There are two views. Think about why each one makes sense.', qs: [
        { e: '✍️', q: 'Why do writers make animals talk and act like humans?', opts: ['To make stories fun and teach good values', 'Because animals really talk'], a: 0 },
        { e: '🔬', q: 'Why do some scientists want animals shown only as animals?', opts: ['So children learn how animals really live', 'Because animals are boring'], a: 0 },
        { e: '🦁', q: 'A story shows a lion who is friendly and wears a crown. What is TRUE about real lions?', opts: ['They are wild and can be dangerous', 'They wear crowns'], a: 0, why: 'Stories are fun, but in real life we must keep away from wild animals.' },
        { e: '🤝', q: 'Can a story be fun AND teach us real facts about animals?', opts: ['Yes', 'No'], a: 0, why: 'Many good stories do both! Think about this for your homework answer.' },
      ] },
      { type: 'sort', title: 'Real life or only in stories?', hint: 'Drag each one, or tap it and then tap the box.',
        buckets: ['🌳 Real animals do this', '📖 Only in stories'],
        items: [['A rabbit digs a hole', 0], ['A bear says "Good morning"', 1], ['A bear eats honey', 0], ['A rabbit opens its front door', 1], ['A tortoise walks slowly', 0], ['A fox wears a coat and hat', 1]],
      },
      { type: 'mcq', kind: 'Read & answer', title: 'The Thirsty Crow', hint: 'Read the story. Then tap the best answer.', passage: CROW_STORY, qs: [
        { e: '🐦‍⬛', q: 'What did the crow want?', opts: ['Food', 'Water', 'A nest'], a: 1 },
        { e: '🏺', q: 'Why could the crow not drink at first?', opts: ['The water was too low', 'The water was hot', 'The pot was closed'], a: 0 },
        { e: '🪨', q: 'What did he drop into the pot?', opts: ['Leaves', 'Sticks', 'Stones'], a: 2 },
        { e: '🧠', q: 'Which word describes the crow best?', opts: ['Lazy', 'Clever', 'Angry'], a: 1 },
        { e: '💡', q: 'What does the story teach us?', opts: ['Keep trying and think', 'Never drink water', 'Always fly alone'], a: 0 },
      ] },
    ],
  },
  {
    id: 'pooh-synonyms', name: 'Synonyms', em: '👯', color: '#db2777', sub: 'Words with the same meaning',
    acts: [
      { type: 'match', title: 'Match each word with its synonym', hint: 'Tap a word, then tap its box. You can drag it too.', pairs: [
        ['pretty', 'beautiful'], ['also', 'too'], ['scared', 'afraid'], ['start', 'begin'], ['small', 'little'], ['difficult', 'tough'],
      ] },
      { type: 'match', title: 'More synonyms', hint: 'Tap a word, then tap its box. You can drag it too.', pairs: [
        ['🤒 sick', 'unwell'], ['💧 damp', 'wet'], ['🟥 carpet', 'rug'], ['👀 see', 'look'], ['😊 glad', 'happy'], ['😠 annoyed', 'angry'],
      ] },
      { type: 'mcq', title: 'Swap the word', hint: 'Which word means the same as the word in CAPITALS?', qs: [
        { e: '🐻', q: 'Pooh was STUCK in the hole.', opts: ['trapped', 'free', 'asleep'], a: 0 },
        { e: '🏃', q: 'Rabbit ran FAST to get help.', opts: ['slowly', 'quickly', 'sadly'], a: 1 },
        { e: '🎁', q: 'The hole was too TIGHT for Pooh.', opts: ['wide', 'bright', 'narrow'], a: 2 },
        { e: '🔊', q: 'Pooh came out with a LOUD pop.', opts: ['noisy', 'quiet', 'soft'], a: 0 },
        { e: '🏁', q: 'Let us FINISH our homework.', opts: ['start', 'complete', 'forget'], a: 1 },
      ] },
    ],
  },
  {
    id: 'pooh-adjectives', name: 'Adjectives', em: '🌈', color: '#7c3aed', sub: 'Grammar: describing words',
    acts: [
      { type: 'mcq', kind: 'Fill up', title: 'Adjectives of quality', hint: 'What kind? Pick the word that fits best.', qs: [
        { e: '🪜', q: 'Many old people find it difficult to climb ____ stairs. Ramps are far better.', opts: ['steep', 'sweet', 'fresh'], a: 0 },
        { e: '🍵', q: 'Be careful! The tea is ____ and can burn your tongue.', opts: ['stale', 'hot', 'steep'], a: 1 },
        { e: '🥕', q: 'This shop is good. It always stocks ____ fruits and vegetables.', opts: ['rotten', 'sleepy', 'fresh'], a: 2 },
        { e: '🧊', q: 'This food came straight from the fridge. Grandma cannot have ____ food.', opts: ['cold', 'hot', 'steep'], a: 0 },
        { e: '🍞', q: 'It is ____ bread. Throw it away.', opts: ['fresh', 'stale', 'tasty'], a: 1 },
      ] },
      { type: 'mcq', kind: 'Fill up', title: 'Adjectives of quantity', hint: 'How much? Pick the right word.', qs: [
        { e: '🫓', q: 'There are ____ rotis left. Would you like to have them?', opts: ['any', 'a few'], a: 1 },
        { e: '💰', q: 'I have ____ money to buy snacks.', opts: ['enough', 'many'], a: 0 },
        { e: '🧂', q: 'Add ____ salt. The soup will taste better.', opts: ['few', 'some'], a: 1 },
        { e: '🎲', q: 'No, I have ____ interest in board games.', opts: ['many', 'little'], a: 1 },
        { e: '🥭', q: 'During mango season, shops sell mangoes for ____ price.', opts: ['half', 'lot of'], a: 0 },
      ] },
      { type: 'mcq', kind: 'Fill up', title: 'Adjectives of number', hint: 'How many, or in which order?', qs: [
        { e: '🎨', q: '____ students are taking part in the painting workshop.', opts: ['Ten', 'Tenth', 'Much'], a: 0 },
        { e: '🗣️', q: 'My uncle can speak ____ languages.', opts: ['fifth', 'much', 'five'], a: 2 },
        { e: '🐱', q: '____ kittens are sleeping on a rug.', opts: ['Second', 'Two', 'Little'], a: 1 },
        { e: '🏆', q: 'Shailu ran the fastest and got the ____ prize in the race.', opts: ['one', 'first', 'last'], a: 1 },
        { e: '🏪', q: 'The store will remain closed for ____ hours.', opts: ['ten', 'tenth', 'much'], a: 0 },
      ] },
      { type: 'sort', title: 'Quality or number?', hint: 'Drag each adjective, or tap it and then tap the box.',
        buckets: ['🌟 Quality (what kind?)', '🔢 Number (how many?)'],
        items: [['fresh', 0], ['seven', 1], ['stale', 0], ['round', 0], ['third', 1], ['kind', 0], ['twelve', 1], ['first', 1]],
      },
      { type: 'mcq', title: 'Spot the adjective', hint: 'Tap the describing word in each sentence.', qs: [
        { e: '🐻', q: 'Pooh has a round tummy.', opts: ['Pooh', 'round', 'tummy'], a: 1 },
        { e: '🐰', q: 'The polite rabbit shared his food.', opts: ['polite', 'rabbit', 'shared'], a: 0 },
        { e: '🕳️', q: 'Pooh was in a tight hole.', opts: ['was', 'hole', 'tight'], a: 2 },
        { e: '📅', q: 'He waited for seven days.', opts: ['waited', 'seven', 'days'], a: 1 },
      ] },
    ],
  },
  {
    id: 'pooh-many', name: 'Many or Much?', em: '🔢', color: '#2563eb', sub: 'Grammar: can we count it?',
    acts: [
      { type: 'sort', title: 'Can we count it?', hint: 'We use MANY for things we can count and MUCH for things we cannot.',
        buckets: ['🖐️ many (we can count)', '🌊 much (we cannot count)'],
        items: [['bananas', 0], ['water', 1], ['coins', 0], ['sand', 1], ['toys', 0], ['milk', 1], ['vegetables', 0], ['rice', 1], ['time', 1], ['fingers', 0], ['juice', 1], ['balloons', 0]],
      },
      { type: 'mcq', title: 'Learn the rule', hint: 'MANY is for nouns we can count. MUCH is for nouns we cannot count.', qs: [
        { e: '🖐️', q: 'We use MANY with nouns that…', opts: ['we can count', 'we cannot count'], a: 0 },
        { e: '🌊', q: 'We use MUCH with nouns that…', opts: ['we can count', 'we cannot count'], a: 1 },
        { e: '🍎', q: 'Which noun has a plural form (one ___, many ___s)?', opts: ['apple', 'water', 'sand'], a: 0, why: 'Nouns we can count have singular and plural forms: one apple, two apples.' },
        { e: '🥛', q: 'Can we say "two milks" when we mean the drink?', opts: ['Yes', 'No'], a: 1, why: 'We cannot count milk, so it has no plural. We use much: How much milk?' },
      ] },
      { type: 'mcq', kind: 'Fill up', title: 'Many or much?', hint: 'Can you count it? Then use many.', qs: [
        { e: '⏰', q: 'How ____ time have we got to finish the work?', opts: MM, a: 1 },
        { e: '🎉', q: 'There are ____ people at the party.', opts: MM, a: 0 },
        { e: '🧈', q: 'How ____ butter is left in the bowl?', opts: MM, a: 1 },
        { e: '🍌', q: 'How ____ bananas do you want?', opts: MM, a: 0 },
        { e: '👭', q: 'Vani has ____ friends. Everyone likes her.', opts: MM, a: 0 },
        { e: '👗', q: 'Not ____ money was spent on these dresses. Mum bought them in a sale.', opts: MM, a: 1 },
        { e: '🎈', q: 'Do not tie too ____ balloons there. Bring a few here.', opts: MM, a: 0 },
        { e: '📚', q: 'We spent ____ weekends in the library.', opts: MM, a: 0 },
        { e: '🎨', q: 'My aunt spends ____ of her time painting in her studio.', opts: MM, a: 1 },
        { e: '😷', q: 'Cover your face! There is too ____ dust.', opts: MM, a: 1 },
        { e: '🧍', q: 'There were ____ people in the queue.', opts: MM, a: 0 },
        { e: '🐟', q: 'How ____ slices of fish are you going to fry?', opts: MM, a: 0 },
        { e: '🍰', q: 'Do not add too ____ sugar to the dessert.', opts: MM, a: 1 },
      ] },
      { type: 'mcq', kind: 'Fix it', title: 'At the wedding', hint: 'Is the word in CAPITALS right or wrong?', qs: [
        { e: '👨‍👩‍👧', q: 'My brother and I met MANY of our relatives.', opts: ['Right', 'Wrong: it should be much'], a: 0 },
        { e: '🤝', q: 'Mum introduced us to MUCH of them.', opts: ['Right', 'Wrong: it should be many'], a: 1 },
        { e: '🍛', q: 'There were way too MANY dishes.', opts: ['Right', 'Wrong: it should be much'], a: 0 },
        { e: '🥡', q: 'MANY of the leftover food was given away.', opts: ['Right', 'Wrong: it should be Much'], a: 1 },
        { e: '💸', q: 'Dad and Mum talked about how MANY money people spend on weddings.', opts: ['Right', 'Wrong: it should be much'], a: 1 },
      ] },
    ],
  },
  {
    id: 'pooh-blends', name: 'Say and Spell', em: '🔤', color: '#0d9488', sub: 'Blends: fr, gr, sm, sn',
    acts: [
      { type: 'mcq', kind: 'Fill up', title: 'Pick the blend', hint: 'Use the clue to complete the word.', qs: [
        { e: '🍇', q: '____uits (apples, bananas and grapes)', opts: BLENDS, a: 0 },
        { e: '❄️', q: '____ow (white and cold, falls from the sky)', opts: BLENDS, a: 3 },
        { e: '🌱', q: '____ow (to become bigger)', opts: BLENDS, a: 1 },
        { e: '🐜', q: '____all (not big)', opts: BLENDS, a: 2 },
        { e: '👟', q: '____eakers (shoes)', opts: BLENDS, a: 3 },
        { e: '👋', q: '____eet (to say hello)', opts: BLENDS, a: 1 },
        { e: '🕊️', q: '____eedom (being free)', opts: BLENDS, a: 0 },
        { e: '💥', q: '____ash (to break into pieces)', opts: BLENDS, a: 2 },
        { e: '🌾', q: '____ind (to crush into powder)', opts: BLENDS, a: 1 },
        { e: '🧠', q: '____art (clever)', opts: BLENDS, a: 2 },
        { e: '🫰', q: '____ap (a sound you make with your fingers)', opts: BLENDS, a: 3 },
        { e: '🍢', q: '____ill (to cook over a fire)', opts: BLENDS, a: 1 },
      ] },
      { type: 'mcq', kind: 'Fill up', title: 'More blend words', hint: 'Words from your book. Use the clue!', qs: [
        { e: '👗', q: '____ock (a dress for a girl)', opts: BLENDS, a: 0 },
        { e: '🌿', q: '____ass (it grows on the lawn)', opts: BLENDS, a: 1 },
        { e: '🥤', q: '____oothie (a thick fruit drink)', opts: BLENDS, a: 2 },
        { e: '🤧', q: '____eeze (Achoo!)', opts: BLENDS, a: 3 },
        { e: '🐶', q: '____iff (what a dog does to smell something)', opts: BLENDS, a: 3 },
        { e: '🌾', q: '____ains (small seeds like rice and wheat)', opts: BLENDS, a: 1 },
        { e: '🎀', q: '____ill (a pretty wavy edge on a dress)', opts: BLENDS, a: 0 },
        { e: '👃', q: '____ell (what your nose does)', opts: BLENDS, a: 2 },
      ] },
      { type: 'sort', title: 'Sort by blend', hint: 'Say the word aloud. Which blend does it start with?',
        buckets: ['fr-', 'gr-', 'sm-', 'sn-'],
        items: [['🐸 frog', 0], ['friend', 0], ['frock', 0], ['🍇 grapes', 1], ['green', 1], ['grass', 1], ['😊 smile', 2], ['smell', 2], ['small', 2], ['🐍 snake', 3], ['🐌 snail', 3], ['sneeze', 3]],
      },
    ],
  },
  {
    id: 'pooh-compose', name: 'Composition', em: '✏️', color: '#ea580c', sub: 'Build sentences and stories',
    acts: [
      { type: 'order', kind: 'Build it', title: 'Make a sentence', hint: 'Tap the words in order. Start with the capital letter and end with the full stop.',
        tryAgain: 'Not that word yet. Read the sentence aloud!', allDone: 'All sentences made! 🎉', sets: [
          ['I', 'eat', 'fresh', 'fruits', 'every', 'day.'],
          ['The', 'small', 'bird', 'can', 'fly.'],
          ['Smart', 'children', 'greet', 'their', 'teacher.'],
          ['Plants', 'grow', 'well', 'in', 'the', 'rain.'],
          ['I', 'wear', 'my', 'sneakers', 'to', 'school.'],
        ] },
      { type: 'order', kind: 'Story order', title: 'Put the Pooh story in order', hint: 'What happened first? Tap the sentences in order.',
        tryAgain: 'Hmm, something else happened before that!', allDone: 'You told the whole story! 🎉', sets: [
          ["Pooh found Rabbit's hole.", "Pooh ate all of Rabbit's honey.", 'Pooh got stuck in the hole.', 'Christopher Robin read stories to Pooh for a week.', 'Everyone pulled and Pooh popped out!'],
        ] },
      { type: 'mcq', title: 'Choose the correct sentence', hint: 'Look at the capital letters, full stops and question marks.', qs: [
        { e: '🐻', q: 'Which sentence is written correctly?', opts: ['pooh likes honey.', 'Pooh likes honey.', 'Pooh likes honey'], a: 1 },
        { e: '❓', q: 'Which question is written correctly?', opts: ['Where is Rabbit?', 'where is Rabbit?', 'Where is Rabbit.'], a: 0 },
        { e: '🐰', q: 'Which sentence is correct?', opts: ['Rabbit are kind.', 'Rabbit am kind.', 'Rabbit is kind.'], a: 2 },
        { e: '🌈', q: 'Which sentence describes the most?', opts: ['The bear ate.', 'The hungry bear ate the sweet, golden honey.', 'The bear ate honey.'], a: 1, why: 'Adjectives like hungry, sweet and golden make a sentence more interesting.' },
      ] },
      { type: 'mcq', kind: 'Compose', title: 'Write a story: A Visit to My Friend', hint: 'Choose the best sentence for each part of the story.', qs: [
        { e: '1️⃣', q: 'How should the story begin?', opts: ['At last, I went home.', 'On Sunday, I went to visit my friend Meera.', 'Then we ate some more.'], a: 1 },
        { e: '2️⃣', q: 'What comes next?', opts: ['She opened the door and greeted me with a smile.', 'The sun is a star.', 'I have never met Meera.'], a: 0 },
        { e: '3️⃣', q: 'Choose a good middle.', opts: ['Goodbye, Meera!', 'My shoes are blue.', 'We played games and shared some fresh fruits.'], a: 2 },
        { e: '4️⃣', q: 'How should the story end?', opts: ['One day, I woke up.', 'I thanked her and went home happily.', 'She opened the door.'], a: 1 },
      ] },
    ],
  },
];

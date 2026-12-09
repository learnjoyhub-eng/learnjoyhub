// 3rd Standard ICSE General Knowledge workbook activities.

export interface MCQItem {
  e: string;
  q: string;
  opts: string[];
  a: number;
  why?: string;
}

export type WorkbookActivity =
  | { type: 'mcq'; title: string; hint: string; qs: MCQItem[] }
  | { type: 'match'; title: string; hint: string; pairs: [string, string][] }
  | { type: 'sort'; title: string; hint: string; buckets: string[]; items: [string, number][] }
  | { type: 'order'; title: string; hint: string; sets: string[][] };

export interface WorkbookTopic {
  id: string;
  name: string;
  em: string;
  color: string;
  sub: string;
  acts: WorkbookActivity[];
}

export const GK_WORKBOOK_TOPICS: WorkbookTopic[] = [
  {
    id: 'body', name: 'About Our Bodies', em: '🫀', color: '#3b82f6', sub: 'Science and Us',
    acts: [
      { type: 'mcq', title: 'How many does an adult have?', hint: 'Tap the right answer.', qs: [
        { e: '🧠', q: 'How many brains?', opts: ['One', 'Two', 'Three'], a: 0 },
        { e: '🍽️', q: 'How many stomachs?', opts: ['Two', 'One', 'Four'], a: 1 },
        { e: '🫘', q: 'How many kidneys?', opts: ['One', 'Three', 'Two'], a: 2 },
        { e: '🦷', q: 'How many teeth?', opts: ['20', '32', '50'], a: 1, why: 'An adult has 32 teeth. Children have 20 milk teeth.' },
        { e: '❤️', q: 'How many hearts?', opts: ['One', 'Two', 'Three'], a: 0 },
        { e: '🫁', q: 'How many lungs?', opts: ['One', 'Two', 'Four'], a: 1 },
      ] },
      { type: 'match', title: 'Match them', hint: 'Drag each word to its box, or tap a word and then tap the box.', pairs: [
        ['People who smoke have difficulty breathing because these get damaged', 'Lungs'],
        ['Hard, outer covering of our teeth', 'Enamel'],
        ['A doctor holds it to check your pulse', 'Wrist'],
      ] },
      { type: 'match', title: 'Match the illness with the body part', hint: 'Which part of the body does it affect?', pairs: [
        ['Cataract', 'Eyes 👁️'],
        ['Prickly heat', 'Skin ✋'],
        ['Diarrhoea', 'Stomach'],
        ['Migraine', 'Head 🙆'],
        ['Fracture', 'Bones 🦴'],
        ['Tonsillitis', 'Throat'],
      ] },
      { type: 'mcq', title: 'A healthy diet!', hint: 'Choose the healthy word.', qs: [
        { e: '💧', q: 'We need to drink plenty of ____.', opts: ['water', 'cola'], a: 0 },
        { e: '🍎', q: 'It is better to eat fruit ____.', opts: ['cut', 'whole'], a: 1 },
        { e: '🦴', q: 'For strong bones, we should drink ____.', opts: ['soda', 'milk'], a: 1 },
        { e: '🥦', q: 'We should eat plenty of ____.', opts: ['vegetables', 'sweets'], a: 0 },
      ] },
    ],
  },
  {
    id: 'inv', name: 'Inventors', em: '💡', color: '#f59e0b', sub: 'Science and Us',
    acts: [
      { type: 'match', title: 'Who invented it?', hint: 'Drag the invention to the inventor.', pairs: [
        ['Martin Cooper', '📱 Mobile phone'],
        ['Orville and Wilbur Wright', '✈️ Aeroplane'],
        ['Samuel Morse', '📟 Telegraph'],
        ['Thomas Edison', '💡 Light bulb'],
      ] },
      { type: 'match', title: 'Who invented it? (part 2)', hint: 'Drag the invention to the inventor.', pairs: [
        ['Hans Lippershey', '🔭 Telescope'],
        ['Rudolf Diesel', '🚂 Diesel engine'],
        ['Alexander Graham Bell', '☎️ Telephone'],
        ['John Logie Baird and Philo Farnsworth', '📺 Television'],
      ] },
      { type: 'mcq', title: 'Quick check!', hint: 'Tap the right answer.', qs: [
        { e: '✈️', q: 'Who made the first aeroplane?', opts: ['Thomas Edison', 'The Wright brothers', 'Samuel Morse'], a: 1 },
        { e: '💡', q: 'Who invented the electric light bulb?', opts: ['Thomas Edison', 'Rudolf Diesel', 'Martin Cooper'], a: 0 },
        { e: '☎️', q: 'Who invented the telephone?', opts: ['Hans Lippershey', 'Alexander Graham Bell', 'John Logie Baird'], a: 1 },
        { e: '📱', q: 'Who invented the mobile phone?', opts: ['Martin Cooper', 'Samuel Morse', 'Rudolf Diesel'], a: 0 },
      ] },
    ],
  },
  {
    id: 'find', name: 'Where Will You Find Them?', em: '📚', color: '#e11d48', sub: 'Language and Literature',
    acts: [
      { type: 'mcq', title: 'Choose the right word', hint: 'menu · information · catalogue', qs: [
        { e: '🍝', q: 'A ____ lists names of dishes and prices.', opts: ['menu', 'catalogue', 'information'], a: 0 },
        { e: '📖', q: 'An encyclopedia contains ____.', opts: ['menu', 'information', 'catalogue'], a: 1 },
        { e: '🛍️', q: 'A ____ lists products that are available with a short description of each.', opts: ['menu', 'information', 'catalogue'], a: 2 },
      ] },
      { type: 'order', title: 'ABC order', hint: 'Tap the words in alphabetical (A, B, C) order.', sets: [
        ['Bachchan, Amitabh', 'Kapoor, Anil', 'Singh, Ranveer'],
        ['Tea', 'Tree', 'Tyres'],
        ['Walk', 'Whistle', 'Work'],
      ] },
      { type: 'sort', title: 'Which encyclopedia volume?', hint: 'Drag each topic into the right volume.',
        buckets: ['⚽ Vol 1 Sports', '🔬 Vol 2 Science', '🪐 Vol 3 Space', '🎵 Vol 4 Music'],
        items: [['Sitar', 3], ['Binoculars', 1], ['Rivers', 1], ['Umpire', 0], ['Choir', 3], ['Planets', 2], ['Electrical goods', 1], ['Trophies', 0], ['Illnesses and medicines', 1]],
      },
    ],
  },
  {
    id: 'tribe', name: 'Tribes of the World', em: '🌍', color: '#0d9488', sub: 'The Environment, World and Its People',
    acts: [
      { type: 'match', title: 'Where do they live?', hint: 'Drag the country to the tribe.', pairs: [
        ['Ainus', '🇯🇵 Japan'],
        ['Zulus', '🇿🇦 South Africa'],
        ['Māoris', '🇳🇿 New Zealand'],
        ['Aborigines', '🇦🇺 Australia'],
        ['Gauchos', '🇦🇷 Argentina'],
      ] },
      { type: 'mcq', title: 'Tribes of India', hint: 'From the "Did You Know?" box.', qs: [
        { e: '🏔️', q: 'Where will you meet the Todas?', opts: ['Nilgiris', 'Assam', 'Punjab'], a: 0 },
        { e: '🌄', q: 'Where will you meet the Nyishis?', opts: ['Kerala', 'Arunachal Pradesh', 'Gujarat'], a: 1 },
        { e: '🎨', q: 'Where will you meet the Warlis?', opts: ['Maharashtra', 'Odisha', 'Assam'], a: 0 },
        { e: '🌳', q: 'Where will you meet the Garos?', opts: ['Rajasthan', 'Meghalaya', 'Tamil Nadu'], a: 1 },
      ] },
    ],
  },
  {
    id: 'odd', name: 'Spot the Odd One Out', em: '🔍', color: '#16a34a', sub: 'The Environment, World and Its People',
    acts: [
      { type: 'mcq', title: 'Odd one out', hint: 'Which one does not belong?', qs: [
        { e: '🎶', q: 'Which is the odd one?', opts: ['dholak', 'sitar', 'veena', 'tanpura'], a: 0, why: 'Dholak is a drum. The others are string instruments.' },
        { e: '🛠️', q: 'Which is the odd one?', opts: ['hammer', 'saw', 'screwdriver', 'nail'], a: 3, why: 'A nail is not a tool. The others are tools.' },
        { e: '🏃', q: 'Which is the odd one?', opts: ['discus', 'marathon', 'hurdles', 'relay'], a: 0, why: 'Discus is a throwing event. The others are running races.' },
        { e: '🐒', q: 'Which is the odd one?', opts: ['cheetah', 'baboon', 'orangutan', 'chimpanzee'], a: 0, why: 'Cheetah is a big cat. The others are monkeys and apes.' },
        { e: '💻', q: 'Which is the odd one?', opts: ['laptop', 'tablet', 'smartphone', 'calculator'], a: 3, why: 'A calculator cannot go on the internet. The others can.' },
        { e: '🔢', q: 'Which is the odd one?', opts: ['36', '16', '40', '72', '80'], a: 0, why: '16, 40, 72 and 80 are in the 8 times table. 36 is not.' },
        { e: '🔷', q: 'Which shape is the odd one?', opts: ['rectangle ▭', 'square ◻', 'parallelogram ▱', 'pentagon ⬠'], a: 3, why: 'A pentagon has 5 sides. The others have 4 sides.' },
      ] },
      { type: 'mcq', title: 'Odd one out (part 2)', hint: 'Which one does not belong?', qs: [
        { e: '🍋', q: 'Which is the odd one?', opts: ['orange', 'grapefruit', 'lemon', 'banana'], a: 3, why: 'Orange, grapefruit and lemon are citrus fruits. Banana is not.' },
        { e: '🧣', q: 'Which is the odd one?', opts: ['necklace', 'tie', 'sweater', 'muffler'], a: 2, why: 'Necklace, tie and muffler are worn around the neck. A sweater is not.' },
        { e: '🏪', q: 'Which is the odd one?', opts: ['bazaar', 'supermarket', 'bank', 'shopping mall'], a: 2, why: 'At a bank we keep money. At the others we buy things.' },
        { e: '☕', q: 'Which is the odd one?', opts: ['restaurant', 'grocery shop', 'snack bar', 'cafe'], a: 1, why: 'At the others we sit and eat. At a grocery shop we buy food to take home.' },
        { e: '👩‍🏫', q: 'Which is the odd one?', opts: ['professor', 'teacher', 'trainer or coach', 'engineer'], a: 3, why: 'The others teach people. An engineer builds things.' },
        { e: '➕', q: 'Which is the odd one?', opts: ['+', '−', '×', '÷', '='], a: 4, why: '+ − × ÷ are ways to work out sums. = means "equals".' },
        { e: '🗺️', q: 'Which is the odd one?', opts: ['Ludhiana', 'Odisha', 'Assam', 'Kerala', 'Punjab'], a: 0, why: 'Ludhiana is a city. The others are states.' },
        { e: '✉️', q: 'Which is the odd one?', opts: ['phone call', 'e-mail', 'letter', 'book'], a: 3, why: 'We use phone calls, e-mails and letters to talk to each other. A book is for reading.' },
      ] },
    ],
  },
  {
    id: 'film', name: 'Cartoons and Films', em: '🎬', color: '#ea580c', sub: 'Culture, Sports and Fun',
    acts: [
      { type: 'mcq', title: 'Tick the right answer', hint: 'Tap the right answer.', qs: [
        { e: '💛', q: 'We are small, yellow, pill-shaped creatures. Who are we?', opts: ['Chipmunks', 'Minions'], a: 1 },
        { e: '🐟', q: 'What is the name of the blue fish who goes to find her family?', opts: ['Dory', 'Nemo'], a: 0 },
        { e: '😬', q: '‘Anxiety’ and ‘Envy’ joined Joy, Sadness, Fear, Disgust and Anger in this 2024 movie.', opts: ['Kung Fu Panda 4', 'Inside Out 2'], a: 1 },
        { e: '🐉', q: 'What is the name of the dragon in "How to Train Your Dragon"?', opts: ['Toothless', 'Toothpick'], a: 0 },
        { e: '🎈', q: 'In which film does an old man wish to save his home?', opts: ['Up', 'Coco'], a: 0 },
        { e: '🟢', q: 'Name the film with the big green ogre.', opts: ['Megamind', 'Shrek'], a: 1 },
        { e: '💪', q: 'Identify this character: a strong little boy who loves laddoos.', opts: ['Chhota Bheem', 'Shaktimaan'], a: 0 },
        { e: '🎥', q: 'The place where most American films are made is called…', opts: ['Tollywood', 'Hollywood'], a: 1 },
        { e: '🏹', q: 'Name the princess who is an excellent archer in the movie Brave.', opts: ['Merida', 'Belle'], a: 0 },
        { e: '🎨', q: 'A film where the characters are drawn and only the voices are real people is a…', opts: ['unreal movie', 'animated movie'], a: 1 },
      ] },
    ],
  },
];

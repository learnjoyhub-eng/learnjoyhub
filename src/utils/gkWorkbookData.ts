// 3rd Standard ICSE General Knowledge workbook activities.

export interface MCQItem {
  e: string;
  q: string;
  opts: string[];
  a: number;
  why?: string;
}

export type WorkbookActivity =
  | { type: 'mcq'; kind?: string; title: string; hint: string; passage?: string[]; qs: MCQItem[] }
  | { type: 'match'; title: string; hint: string; pairs: [string, string][] }
  | { type: 'sort'; title: string; hint: string; buckets: string[]; items: [string, number][] }
  | { type: 'order'; kind?: string; title: string; hint: string; tryAgain?: string; allDone?: string; sets: string[][] };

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
  {
    id: 'sport', name: 'Spot the Sport', em: '🏅', color: '#db2777', sub: 'Culture, Sports and Fun',
    acts: [
      { type: 'mcq', title: 'Name the sport', hint: 'Read the clue and tap the sport.', qs: [
        { e: '💪', q: 'An athlete throws a heavy metal ball as far as possible. What is this event?', opts: ['shot put', 'discus', 'javelin'], a: 0, why: 'Shot put is part of athletics.' },
        { e: '🤼', q: 'Two people grapple on a mat, trying to pin each other to the floor.', opts: ['wrestling', 'boxing', 'fencing'], a: 0 },
        { e: '🥋', q: 'Players in white or blue jackets try to throw each other using holds.', opts: ['tennis', 'judo', 'rowing'], a: 1 },
        { e: '⛷️', q: 'Sliding down snowy slopes on two long boards, holding poles.', opts: ['skating', 'surfing', 'skiing'], a: 2 },
        { e: '🚣', q: 'A team sits in a long, thin boat and pulls oars to move fast.', opts: ['rowing', 'sailing', 'swimming'], a: 0 },
        { e: '🤺', q: 'Two players in white suits and masks fight with long, thin swords.', opts: ['archery', 'fencing', 'boxing'], a: 1 },
        { e: '🤸', q: 'Swinging, flipping and balancing on bars, rings and beams.', opts: ['cycling', 'golf', 'gymnastics'], a: 2 },
        { e: '🏊', q: 'Jumping head-first into a pool from a high board, with twists and somersaults.', opts: ['diving', 'rowing', 'surfing'], a: 0 },
      ] },
      { type: 'match', title: 'What do they use?', hint: 'Drag the equipment to the sport.', pairs: [
        ['Fencing', '🗡️ Sword'],
        ['Rowing', '🚣 Oars'],
        ['Skiing', '🎿 Skis and poles'],
        ['Shot put', '⚫ Heavy metal ball'],
        ['Diving', '🏊 Diving board'],
      ] },
      { type: 'mcq', title: 'Olympics quick check', hint: 'Tap the right answer.', qs: [
        { e: '🏅', q: 'All eight of these sports are played at the Olympics. True or false?', opts: ['True', 'False'], a: 0, why: 'Shot put, wrestling, judo, rowing, fencing, gymnastics and diving are in the Summer Olympics. Skiing is in the Winter Olympics.' },
        { e: '❄️', q: 'Skiing is played at the ____ Olympics.', opts: ['Summer', 'Winter'], a: 1, why: 'The Winter Olympics have snow and ice sports like skiing and skating.' },
        { e: '🏏', q: 'Which sport will be played at the 2028 Los Angeles Olympics for the first time since 1900?', opts: ['cricket', 'kabaddi', 'carrom'], a: 0 },
        { e: '🇯🇵', q: 'Which of these sports comes from Japan?', opts: ['fencing', 'judo', 'rowing'], a: 1 },
      ] },
    ],
  },
  {
    id: 'proverb', name: 'Proverbs and Similes', em: '💬', color: '#9333ea', sub: 'Language and Literature',
    acts: [
      { type: 'match', title: 'Complete the proverbs', hint: 'Drag the ending to the start of each proverb.', pairs: [
        ['Never judge a …', 'book by its cover'],
        ['Actions speak …', 'louder than words'],
        ['Out of sight …', 'out of mind'],
        ['A bird in hand …', 'is worth two in the bush'],
        ['Where there is a …', 'will, there is a way'],
      ] },
      { type: 'mcq', title: 'What does it mean?', hint: 'Pick the proverb that matches.', qs: [
        { e: '📕', q: 'Do not decide about someone just by how they look.', opts: ['Never judge a book by its cover', 'Out of sight, out of mind'], a: 0 },
        { e: '🏃', q: 'What a person does shows who they really are, not what they say.', opts: ['Where there is a will, there is a way', 'Actions speak louder than words'], a: 1 },
        { e: '🙈', q: 'When you do not see something, you forget about it.', opts: ['Out of sight, out of mind', 'A bird in hand is worth two in the bush'], a: 0 },
        { e: '🐦', q: 'What you already have is better than hoping for more.', opts: ['Actions speak louder than words', 'A bird in hand is worth two in the bush'], a: 1 },
        { e: '💪', q: 'If you really want to do something and try your best, you will succeed.', opts: ['Where there is a will, there is a way', 'Never judge a book by its cover'], a: 0 },
      ] },
      { type: 'mcq', title: 'Similes', hint: 'Similes compare one thing with another. Fill in the blank.', qs: [
        { e: '🔩', q: 'as hard as a n____', opts: ['nail', 'nest', 'noodle'], a: 0 },
        { e: '🐝', q: 'as b____ as a bee', opts: ['big', 'busy', 'blue'], a: 1 },
        { e: '🥒', q: 'as c____ as a cucumber', opts: ['cool', 'cute', 'cross'], a: 0 },
        { e: '🖼️', q: 'as pretty as a p____', opts: ['pencil', 'potato', 'picture'], a: 2 },
        { e: '🪨', q: 'as heavy as l____', opts: ['lead', 'leaf', 'lemon'], a: 0 },
        { e: '🧊', q: 'as c____ as ice', opts: ['cosy', 'cold', 'clever'], a: 1 },
        { e: '🦊', q: 'as s____ as a fox', opts: ['slow', 'sleepy', 'sly'], a: 2 },
        { e: '🐺', q: 'as hungry as a w____', opts: ['wolf', 'whale', 'worm'], a: 0 },
        { e: '🍯', q: 'as s____ as honey', opts: ['sour', 'sweet', 'salty'], a: 1 },
        { e: '😗', q: 'as clean as a w____', opts: ['window', 'whistle', 'wheel'], a: 1 },
      ] },
    ],
  },
  {
    id: 'insect', name: 'Insect Quiz', em: '🐞', color: '#65a30d', sub: 'Plants and Animals',
    acts: [
      { type: 'mcq', title: 'Name these insects', hint: 'Read the clue. The jumbled letters are a hint!', qs: [
        { e: '🙏', q: 'Its front legs bend so it looks like it is praying. (GPAYRIN MASNTI)', opts: ['grasshopper', 'praying mantis', 'stick insect'], a: 1, why: 'The female praying mantis does not fly, while the male takes short flights.' },
        { e: '🪽', q: 'A flying champion! Millions of years ago it was as large as a bird. Its wings stay open when it rests. (ONDRAGLFY)', opts: ['dragonfly', 'butterfly', 'housefly'], a: 0 },
        { e: '🦟', q: 'A small, thin insect. If the female bites you, you could get malaria. (QUOSMITO)', opts: ['ant', 'mosquito', 'bee'], a: 1 },
        { e: '🏏', q: 'It eats plants and other insects. Its name is also the name of a sport. (CTRIECK)', opts: ['cricket', 'beetle', 'locust'], a: 0 },
        { e: '🐝', q: 'It looks like a bee and makes a nest from paper. (AWSP)', opts: ['moth', 'ladybird', 'wasp'], a: 2 },
        { e: '🪵', q: "Called the 'silent destroyer' because it chews through wood. (TTEMRIE)", opts: ['termite', 'cockroach', 'ant'], a: 0 },
      ] },
      { type: 'mcq', title: 'Did you know? Find out!', hint: 'Tap the right answer.', qs: [
        { e: '🕷️', q: 'Is a spider an insect?', opts: ['Yes', 'No'], a: 1, why: 'A spider has 8 legs and 2 body parts. Insects have 6 legs and 3 body parts.' },
        { e: '🐜', q: "What is the part between an insect's head and its abdomen called?", opts: ['antenna', 'thorax', 'wing'], a: 1, why: "An insect's legs and wings are joined to its thorax." },
        { e: '🥚', q: 'What is common to insects and birds?', opts: ['Both have feathers', 'Both have 6 legs', 'Both lay eggs'], a: 2, why: 'Insects and birds both lay eggs, and most of them can fly.' },
        { e: '🌾', q: 'Which large grasshoppers fly in huge swarms and destroy crops?', opts: ['locusts', 'crickets', 'termites'], a: 0 },
        { e: '👃', q: 'How do ants talk to each other?', opts: ['By singing', 'With smells and by touching antennae', 'By drawing pictures'], a: 1, why: 'Ants leave smelly chemical trails for others to follow and tap each other with their antennae.' },
        { e: '🪺', q: 'Why is the cuckoo wasp named after the cuckoo?', opts: ["It lays its eggs in other insects' nests", 'It sings like a cuckoo'], a: 0, why: "Just like a cuckoo bird, it lays its eggs in others' nests (bees and wasps)." },
        { e: '🎻', q: 'Why is the violin beetle called so?', opts: ['It plays music', 'Its body is shaped like a violin'], a: 1 },
      ] },
    ],
  },
  {
    id: 'whatami', name: 'What Am I?', em: '🦎', color: '#a16207', sub: 'Plants and Animals',
    acts: [
      { type: 'match', title: 'What am I?', hint: 'Drag the animal to its clue.', pairs: [
        ['I am the largest living lizard in the world. People call me a dragon.', '🦎 Komodo dragon'],
        ['I am a small bird, the size of a chicken. I cannot fly. New Zealand is my home.', '🥝 Kiwi'],
        ['I hang in the trees most of the time. It takes me 30 days to digest a leaf.', '🦥 Sloth'],
        ['I am very colourful. I have a long beak and like fishing.', '🐦 Kingfisher'],
        ['I am graceful and majestic. Many fairytales and music pieces are about me.', '🦢 Swan'],
        ["My name means 'person of the forest'. I am a shy, intelligent ape.", '🦧 Orangutan'],
      ] },
      { type: 'mcq', title: 'Animal check', hint: 'Tap the right answer.', qs: [
        { e: '🦎', q: 'A Komodo dragon is really a…', opts: ['dragon', 'reptile', 'bird'], a: 1 },
        { e: '🥝', q: 'Which country is home to the kiwi bird?', opts: ['New Zealand', 'India', 'Japan'], a: 0 },
        { e: '🦥', q: 'How long does a sloth take to digest a leaf?', opts: ['1 day', '30 days', '1 hour'], a: 1 },
        { e: '🦧', q: "Which ape's name means 'person of the forest'?", opts: ['gorilla', 'chimpanzee', 'orangutan'], a: 2 },
        { e: '🐜', q: 'How does an anteater eat ants?', opts: ['With sharp teeth', 'With its long, sticky tongue', 'With a net'], a: 1, why: 'Anteaters have no teeth. They flick a long, sticky tongue in and out of ant nests very fast.' },
      ] },
    ],
  },
  {
    id: 'assign', name: 'Assignments', em: '📝', color: '#0891b2', sub: 'Science and Us',
    acts: [
      { type: 'mcq', title: 'Assignment 1', hint: 'Tap the right answer.', qs: [
        { e: '💍', q: 'This ring is quite ____ on your finger.', opts: ['loose', 'lose'], a: 0, why: 'Loose means not tight. Lose means you cannot find it.' },
        { e: '💍', q: 'It may fall off and you could ____ it.', opts: ['loose', 'lose'], a: 1 },
        { e: '🐕', q: 'Which word is a part of a tree and also the sound a dog makes?', opts: ['bark', 'root', 'woof'], a: 0 },
        { e: '🐆', q: 'Which big cat has spots?', opts: ['tiger', 'leopard'], a: 1, why: 'A leopard has spots and a tiger has stripes.' },
        { e: '🌳', q: 'We should let animals stay in their natural home, the jungle. True or false?', opts: ['True', 'False'], a: 0 },
        { e: '🔺', q: "When you see 'tri' or 'triple', which number do you think of?", opts: ['two', 'three', 'four'], a: 1 },
        { e: '🪣', q: 'It means everything is fine. You can also take water from it. What is the word?', opts: ['well', 'good', 'tap'], a: 0 },
        { e: '🌬️', q: 'We need it. Trees release it. It is a gas. Name it.', opts: ['smoke', 'oxygen', 'steam'], a: 1 },
        { e: '🌹', q: '"Charlie and the Chocolate Factory", "____ and the Beast"', opts: ['Beauty', 'Belle', 'Princess'], a: 0 },
        { e: '🚌', q: 'He guides and manages a choir. He also sells tickets on a bus. Who is he?', opts: ['driver', 'conductor', 'teacher'], a: 1 },
        { e: '🇮🇳', q: 'When a very important person dies, the national flag is flown at ____.', opts: ['half-mast', 'full-mast', 'night'], a: 0 },
      ] },
      { type: 'mcq', title: 'Assignment 2', hint: 'Tap the right answer.', qs: [
        { e: '🌿', q: 'The ____ of the neem tree are used to make medicines.', opts: ['leaves', 'stones', 'flowers only'], a: 0 },
        { e: '🩹', q: 'You wear clothes made from it. It is a plant. You need it when you hurt yourself and are bleeding.', opts: ['wool', 'cotton', 'silk'], a: 1 },
        { e: '📚', q: 'Children should be studying and playing, not working to earn money. True or false?', opts: ['True', 'False'], a: 0 },
        { e: '🎬', q: 'Hollywood is in this city, which will also host the 2028 Olympic Games.', opts: ['New York', 'Los Angeles', 'London'], a: 1 },
        { e: '♟️', q: 'Divya Deshmukh is one of the best women ____ players in the world.', opts: ['chess', 'tennis', 'cricket'], a: 0 },
        { e: '🎶', q: 'Which of these are wind instruments: shehnai, flute, santoor?', opts: ['shehnai and flute', 'flute and santoor', 'shehnai and santoor'], a: 0, why: 'You blow into a shehnai and a flute. A santoor has strings.' },
        { e: '🛶', q: 'This beautiful lake in Srinagar is spelt like something we eat almost every day.', opts: ['Dal Lake', 'Rice Lake', 'Roti Lake'], a: 0 },
        { e: '🏔️', q: 'Which are you most likely to see in the mountains?', opts: ['speed boat', 'yacht', 'cable car'], a: 2 },
        { e: '⛰️', q: 'In hilly areas, do people grow coconut or tea?', opts: ['coconut', 'tea'], a: 1 },
        { e: '🚭', q: "Smoking harms and damages a person's lungs. True or false?", opts: ['True', 'False'], a: 0 },
      ] },
    ],
  },
];

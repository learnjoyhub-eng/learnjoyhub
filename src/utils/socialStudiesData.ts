import type { WorkbookTopic } from './gkWorkbookData';

// 3rd Standard ICSE Social Studies: Transport and Communication, and History and Timelines.
// Topic ids share one saved-stars store with the other workbooks, so keep them unique ("soc-" prefix).

const TF = ['True', 'False'];

export const SOCIAL_STUDIES_TOPICS: WorkbookTopic[] = [
  {
    id: 'soc-transport', name: 'Transport', em: '🚌', color: '#2563eb', sub: 'How do we travel?',
    acts: [
      { type: 'mcq', title: 'Choose the best answer', hint: 'Think, then tap.', qs: [
        { e: '☁️', q: 'Which of these is a means of air transport?', opts: ['Truck', 'Aeroplane', 'Ship', 'Boat'], a: 1 },
        { e: '🍎', q: 'What does a hawker use to sell fruits and vegetables?', opts: ['Ambulance', 'Tractor', 'Cart', 'Police van'], a: 2 },
        { e: '⚡', q: 'Which pair has the fastest means of transport?', opts: ['Aeroplane and bullet train', 'Bicycle and bullock cart', 'Boat and rickshaw'], a: 0 },
        { e: '🦽', q: 'How is a wheelchair useful?', opts: ['It carries heavy goods', 'It helps people who cannot walk to move around', 'It flies in the air'], a: 1 },
        { e: '🤔', q: 'What should we think about when we choose how to travel?', opts: ['Only the colour of the vehicle', 'The name of the driver', 'The distance, time and cost'], a: 2 },
        { e: '🎡', q: 'Naveen has a meeting in London in 2 days. How should he travel from Delhi?', opts: ['By aeroplane', 'By ship', 'By car'], a: 0, why: 'London is very far away. An aeroplane is the fastest, so he will reach on time.' },
        { e: '🏫', q: 'Your school is a 5-minute walk away. What is the best way to go?', opts: ['By aeroplane', 'Walk', 'By truck'], a: 1, why: 'Walking is free, healthy and keeps the air clean.' },
      ] },
      { type: 'sort', title: 'Land, water or air?', hint: 'Drag each one, or tap it and then tap the box.',
        buckets: ['🛣️ Land', '🌊 Water', '☁️ Air'],
        items: [['🚌 Bus', 0], ['🚢 Ship', 1], ['✈️ Aeroplane', 2], ['🚆 Train', 0], ['🛶 Boat', 1], ['🚁 Helicopter', 2], ['🚲 Bicycle', 0], ['⛴️ Ferry', 1]],
      },
      { type: 'match', title: 'What goes together?', hint: 'Tap a word, then tap its box. You can drag it too.', pairs: [
        ['🚋 Tram', 'public transport'],
        ['🎫 Train ticket', 'PNR number'],
        ['🚐 Postal van', 'special vehicle'],
        ['✉️ Letter', 'pin code'],
        ['🌐 Internet', 'email'],
      ] },
    ],
  },
  {
    id: 'soc-fuel', name: 'Fuel for Vehicles', em: '⛽', color: '#ea580c', sub: 'What makes them move?',
    acts: [
      { type: 'sort', title: 'What makes it move?', hint: 'Drag each vehicle, or tap it and then tap the box.',
        buckets: ['🐂 Animals', '⛽ Petrol, diesel, gas or electricity', '💪 No fuel (people)'],
        items: [['Bullock cart', 0], ['Horse carriage', 0], ['Bus', 1], ['Car', 1], ['Truck', 1], ['Scooter', 1], ['Train', 1], ['Aeroplane', 1], ['Bicycle', 2], ['Cycle rickshaw', 2], ['Rowing boat', 2], ['Hand cart', 2]],
      },
      { type: 'mcq', title: 'Save fuel, keep the air clean', hint: 'Choose the best answer.', qs: [
        { e: '🚗', q: 'What do we call it when people going to the same place travel together in one car?', opts: ['Car racing', 'Carpooling', 'Car parking'], a: 1 },
        { e: '💨', q: 'Why should we use less petrol and diesel?', opts: ['They are costly and pollute the air', 'They smell like flowers', 'They make cars slow'], a: 0 },
        { e: '🌍', q: 'Which of these keeps the air cleanest?', opts: ['Truck', 'Motorcycle', 'Bicycle'], a: 2 },
        { e: '🚦', q: 'What is a good way to reduce traffic?', opts: ['Every person takes their own car', 'Use buses and trains', 'Honk loudly'], a: 1 },
        { e: '🔇', q: 'How can we reduce noise on the road?', opts: ['Do not honk without need', 'Play loud music', 'Shout at others'], a: 0 },
        { e: '👨‍👩‍👧‍👦', q: 'Four friends go to the same office in four cars. What should they do?', opts: ['Buy a fifth car', 'Drive faster', 'Share one car'], a: 2, why: 'One car uses less fuel than four. That is carpooling!' },
      ] },
    ],
  },
  {
    id: 'soc-comm', name: 'Communication', em: '📞', color: '#db2777', sub: 'Sending and receiving messages',
    acts: [
      { type: 'mcq', title: 'Choose the best answer', hint: 'Think, then tap.', qs: [
        { e: '💬', q: 'What is the process of sending and receiving messages called?', opts: ['Transport', 'Communication', 'History'], a: 1 },
        { e: '🌐', q: 'We need the internet to send ____.', opts: ['a newspaper', 'a speed post', 'an email', 'a courier'], a: 2 },
        { e: '📺', q: 'Which can give us instant news about what is happening around the world?', opts: ['Television', 'Magazines', 'Books', 'Newspapers'], a: 0, why: 'Television shows news as it happens. A newspaper is printed first and reaches us later.' },
        { e: '📮', q: 'What helps the post office send a letter to the right area?', opts: ['PNR number', 'Pin code', 'Phone number'], a: 1 },
        { e: '🎂', q: 'You want to wish your grandmother in another city right now. What is the quickest way?', opts: ['Send a letter', 'Print it in a magazine', 'Call her on the phone'], a: 2 },
        { e: '🌧️', q: 'A city must warn everyone about heavy rain. What is the best way?', opts: ['Television and radio', 'One letter', 'A phone call to one person'], a: 0, why: 'Television and radio reach a very large number of people at once.' },
      ] },
      { type: 'sort', title: 'Personal or mass communication?', hint: 'Personal is for one or a few people. Mass is for a very large number of people.',
        buckets: ['👤 Personal', '👥 Mass'],
        items: [['Telephone', 0], ['Television', 1], ['Letter', 0], ['Radio', 1], ['Fax', 0], ['Magazine', 1], ['Newspaper', 1]],
      },
    ],
  },
  {
    id: 'soc-history', name: 'History and Timelines', em: '⏳', color: '#7c3aed', sub: 'Learning about the past',
    acts: [
      { type: 'mcq', kind: 'Fill up', title: 'Pick the missing word', hint: 'No typing! Just tap the right word.', qs: [
        { e: '📜', q: "The word 'history' has its origin in the Latin word ____.", opts: ['modo', 'historia', 'media'], a: 1 },
        { e: '🪙', q: 'Coins and inscriptions are some examples of the ____ of history.', opts: ['sources', 'kings', 'tribes'], a: 0 },
        { e: '🏇', q: 'The tribe of ____ came to India from Central Asia.', opts: ['Mughals', 'Cholas', 'Indo-Aryans'], a: 2 },
        { e: '👑', q: 'The Mughal empire was founded by ____.', opts: ['Ashoka', 'Babur', 'Jahangir'], a: 1 },
        { e: '🆕', q: "The term 'modern' comes from the Latin word ____.", opts: ['modo', 'historia', 'novel'], a: 0 },
        { e: '🧐', q: 'People who study history are called ____.', opts: ['scientists', 'hawkers', 'historians'], a: 2 },
        { e: '➖', q: 'Important events are written in order on a ____.', opts: ['timeline', 'ticket', 'map'], a: 0 },
      ] },
      { type: 'mcq', title: 'BCE or CE?', hint: 'BCE is before the birth of Jesus Christ. CE is after it.', qs: [
        { e: '⬅️', q: 'An event happened before the birth of Jesus Christ. What do we write?', opts: ['BCE', 'CE'], a: 0 },
        { e: '🇮🇳', q: 'India became independent in 1947. Is that BCE or CE?', opts: ['BCE', 'CE'], a: 1 },
        { e: '🤔', q: 'Which came first?', opts: ['300 CE', '300 BCE'], a: 1, why: 'All BCE years come before all CE years.' },
        { e: '🎂', q: 'In which year were you born: a BCE year or a CE year?', opts: ['CE', 'BCE'], a: 0 },
      ] },
      { type: 'mcq', title: 'Think like a historian', hint: 'We learn about the past from sources.', qs: [
        { e: '⛏️', q: 'You dig up a very old coin with a king on it. What can it tell you?', opts: ["Tomorrow's weather", 'Who ruled long ago', 'Your exam marks'], a: 1 },
        { e: '🪨', q: 'What is an inscription?', opts: ['Writing cut into stone or metal', 'A kind of food', 'A fast train'], a: 0 },
        { e: '🏰', q: 'Which of these is a source of history?', opts: ['A new pencil', 'A cloud', 'An old fort'], a: 2 },
      ] },
    ],
  },
  {
    id: 'soc-periods', name: 'Kings and Periods', em: '👑', color: '#a16207', sub: 'Ancient, Medieval and Modern India',
    acts: [
      { type: 'match', title: 'Match the ruler', hint: 'Tap a name, then tap its box. You can drag it too.', pairs: [
        ['Qutbuddin Aibak', 'Slave dynasty'],
        ['Mahmud of Ghazni', 'Central Asia'],
        ['King Rajaraja I', 'Chola dynasty'],
        ['Ashoka', 'Mauryan dynasty'],
        ['Jahangir', 'Mughal dynasty'],
      ] },
      { type: 'match', title: 'Match the period', hint: 'When was it? Tap a period, then tap its box.', pairs: [
        ['From prehistoric times to about 700 CE', 'Ancient Period'],
        ['From about 700 CE to 1750 CE', 'Medieval Period'],
        ['After the Mughal empire became weak', 'Modern Period'],
      ] },
      { type: 'order', kind: 'Timeline', title: 'Make a timeline', hint: 'Tap from the oldest to the newest.',
        tryAgain: 'Not yet. Something else came before that!', allDone: 'Your timelines are ready! 🎉', sets: [
          ['Ancient Period', 'Medieval Period', 'Modern Period'],
          ['Ashoka ruled (about 268 BCE)', 'Rajaraja I became king (985 CE)', 'Babur founded the Mughal empire (1526 CE)', 'India became independent (1947 CE)'],
        ] },
      { type: 'mcq', title: 'Which period?', hint: 'Ancient: up to 700 CE. Medieval: 700 to 1750 CE. Modern: after that.', qs: [
        { e: '🕊️', q: "India's struggle for independence", opts: ['Ancient', 'Medieval', 'Modern'], a: 2 },
        { e: '🦁', q: 'Ashoka of the Mauryan dynasty (about 268 BCE)', opts: ['Ancient', 'Medieval', 'Modern'], a: 0 },
        { e: '🏯', q: 'Babur founded the Mughal empire (1526 CE)', opts: ['Ancient', 'Medieval', 'Modern'], a: 1 },
        { e: '🚢', q: 'European trading companies became more powerful', opts: ['Ancient', 'Medieval', 'Modern'], a: 2 },
      ] },
    ],
  },
  {
    id: 'soc-tf', name: 'True or False', em: '✅', color: '#16a34a', sub: 'Is it right or wrong?',
    acts: [
      { type: 'mcq', kind: 'True or False', title: 'Transport and communication', hint: 'Read carefully, then tap True or False.', qs: [
        { e: '🚗', q: 'Carpooling saves fuel and keeps the air clean.', opts: TF, a: 0 },
        { e: '🚲', q: 'A bicycle needs petrol.', opts: TF, a: 1, why: 'A bicycle moves when we pedal it. It needs no fuel.' },
        { e: '📻', q: 'Radio is a means of mass communication.', opts: TF, a: 0 },
        { e: '✉️', q: 'A letter is a means of mass communication.', opts: TF, a: 1, why: 'A letter is personal. It is written to one person or a few people.' },
        { e: '🐂', q: 'Some means of transport are pulled by animals.', opts: TF, a: 0 },
      ] },
      { type: 'mcq', kind: 'True or False', title: 'History', hint: 'Read carefully, then tap True or False.', qs: [
        { e: '📜', q: 'History is the study of past events.', opts: TF, a: 0 },
        { e: '🔮', q: 'Historians study what will happen tomorrow.', opts: TF, a: 1, why: 'Historians study the past.' },
        { e: '3️⃣', q: 'Indian history is divided into Ancient, Medieval and Modern periods.', opts: TF, a: 0 },
        { e: '👑', q: 'Ashoka was a Mughal king.', opts: TF, a: 1, why: 'Ashoka belonged to the Mauryan dynasty.' },
        { e: '⏳', q: 'The Medieval Period came before the Ancient Period.', opts: TF, a: 1, why: 'The order is Ancient, Medieval, then Modern.' },
      ] },
    ],
  },
];

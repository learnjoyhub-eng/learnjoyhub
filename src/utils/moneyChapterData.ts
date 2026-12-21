import type { WorkbookTopic } from './gkWorkbookData';

// 3rd Standard ICSE Maths, Chapter 8: Money.
// Ideas, conversions and story sums as tap questions. Column sums are for the notebook.
// Topic ids share one saved-stars store with the other workbooks, so keep them unique ("money-" prefix).

const TF = ['True', 'False'];

const MENU = ['🍽️ Restaurant menu', '🍕 Pizza: ₹69', '🥪 Sandwich: ₹25', '🍰 Pastry: ₹35', '🥛 Badam milk: ₹20', '🍿 Popcorn: ₹36'];
const TRAVEL = [
  'Jassi and her brother live in Delhi. They want to go to Chandigarh. The fare is for one person:',
  '✈️ Flight: 1 h 5 mins, ₹2913',
  '🚆 Train: 2 h 48 mins, ₹1575',
  '🚕 Cab: 4 h 17 mins, ₹3837',
  '🚌 Bus: 4 h 45 mins, ₹563',
];

export const MONEY_TOPICS: WorkbookTopic[] = [
  {
    id: 'money-notes', name: 'Notes and Coins', em: '💵', color: '#16a34a', sub: 'Count our money',
    acts: [
      { type: 'mcq', title: 'How many make it?', hint: 'Think in equal jumps.', qs: [
        { e: '💯', q: 'How many ₹100 notes make ₹500?', opts: ['5', '50', '10'], a: 0 },
        { e: '🔟', q: 'How many ₹10 notes make ₹100?', opts: ['100', '10', '1'], a: 1 },
        { e: '🪙', q: 'How many ₹5 coins make ₹20?', opts: ['5', '15', '4'], a: 2 },
        { e: '💰', q: 'Our money is made of rupees and ____.', opts: ['paise', 'dollars', 'pounds'], a: 0 },
      ] },
      { type: 'mcq', title: 'Add the money', hint: 'Add the notes first, then the coins.', qs: [
        { e: '💵', q: '₹50 note + ₹10 note + ₹5 coin = ?', opts: ['₹65', '₹60', '₹75'], a: 0 },
        { e: '💵', q: '₹100 note + ₹50 note + ₹20 note + ₹10 coin = ?', opts: ['₹170', '₹180', '₹190'], a: 1 },
        { e: '💵', q: '₹50 note + ₹20 note + ₹10 coin + ₹5 coin + ₹2 coin = ?', opts: ['₹85', '₹77', '₹87'], a: 2 },
      ] },
    ],
  },
  {
    id: 'money-write', name: 'Writing Money', em: '✍️', color: '#7c3aed', sub: 'Rupees, dot, paise',
    acts: [
      { type: 'mcq', title: 'Read ₹2.50', hint: '₹ is the rupee symbol. Rupees come before the dot and paise after it.', qs: [
        { e: '🔍', q: 'In ₹2.50, what does 50 stand for?', opts: ['Rupees', 'Paise', 'Notes'], a: 1 },
        { e: '🗣️', q: 'How do we say ₹2.50 in words?', opts: ['Two rupees fifty paise', 'Fifty rupees two paise', 'Two hundred fifty rupees'], a: 0 },
        { e: '₹', q: 'In which year was the rupee symbol ₹ adopted?', opts: ['1947', '2010', '2000'], a: 1, why: 'It blends the Devanagari letter र (Ra) and the Roman capital letter R.' },
        { e: '⚠️', q: 'How do we write 7 paise in rupees?', opts: ['₹0.70', '₹7.00', '₹0.07'], a: 2, why: '₹0.70 is 70 paise. 7 paise is ₹0.07.' },
      ] },
      { type: 'match', title: 'Words and figures', hint: 'Tap the figures, then tap the words. You can drag them too.', pairs: [
        ['Seven rupees seventy-five paise', '₹7.75'],
        ['Fifteen rupees forty paise', '₹15.40'],
        ['Twenty-nine rupees sixty paise', '₹29.60'],
        ['Twelve rupees five paise', '₹12.05'],
        ['Ninety rupees eleven paise', '₹90.11'],
        ['Twenty-four rupees sixty-five paise', '₹24.65'],
      ] },
    ],
  },
  {
    id: 'money-convert', name: 'Rupees and Paise', em: '🔄', color: '#2563eb', sub: '₹1 = 100 paise',
    acts: [
      { type: 'mcq', title: 'Change it', hint: 'Remember: ₹1 = 100 paise.', qs: [
        { e: '🔄', q: '300 paise = ?', opts: ['₹30', '₹3', '₹300'], a: 1 },
        { e: '🔄', q: '750 paise = ?', opts: ['₹7 50 p', '₹75 0 p', '₹0 75 p'], a: 0, why: '750 p = 700 p + 50 p = ₹7 + 50 p.' },
        { e: '🔄', q: '₹10 = ? paise', opts: ['100 p', '10 p', '1000 p'], a: 2 },
        { e: '🔄', q: '₹5 50 p = ? paise', opts: ['550 p', '505 p', '5050 p'], a: 0, why: '₹5 = 500 p, and 500 p + 50 p = 550 p.' },
        { e: '😄', q: 'Jassi says, "I have 500 paise. Let me swap it for your 100 rupees!" Why did Mum laugh?', opts: ['500 paise is more than ₹100', '500 paise is only ₹5', 'Paise are not money'], a: 1 },
      ] },
      { type: 'match', title: 'Match the same amount', hint: 'Tap the paise, then tap the rupees. You can drag them too.', pairs: [
        ['475 p', '₹4 75 p'],
        ['830 p', '₹8 30 p'],
        ['149 p', '₹1 49 p'],
        ['2500 p', '₹25'],
        ['725 p', '₹7 25 p'],
      ] },
    ],
  },
  {
    id: 'money-addsub', name: 'Add and Subtract', em: '➕', color: '#db2777', sub: 'Paise first, then rupees',
    acts: [
      { type: 'mcq', title: 'Adding money', hint: 'Add the paise first, then the rupees. 100 paise make ₹1.', qs: [
        { e: '⛽', q: 'Rahul spends ₹75 50 p and then ₹55 on fuel. How much in all?', opts: ['₹130 50 p', '₹120 50 p', '₹130'], a: 0 },
        { e: '✉️', q: 'Letters cost ₹15 75 p and ₹40 50 p. Paise: 75 + 50 = 125 p. What is 125 p?', opts: ['₹12 5 p', '₹1 25 p', '₹125'], a: 1 },
        { e: '✉️', q: 'So how much does Nisha pay for both letters?', opts: ['₹55 25 p', '₹56 25 p', '₹55 125 p'], a: 1, why: '₹15 + ₹40 + ₹1 = ₹56, and 25 p is left. So ₹56 25 p.' },
        { e: '🧮', q: '₹65 30 p + ₹15 20 p = ?', opts: ['₹80 50 p', '₹80 10 p', '₹50 50 p'], a: 0 },
      ] },
      { type: 'mcq', title: 'Subtracting money', hint: 'When paise are not enough, change ₹1 into 100 paise.', qs: [
        { e: '📰', q: 'Sagar pays ₹50 for a newspaper costing ₹35 50 p. How much change does he get?', opts: ['₹15 50 p', '₹14 50 p', '₹15'], a: 1, why: '₹50 becomes ₹49 100 p. Then ₹49 − ₹35 = ₹14 and 100 p − 50 p = 50 p.' },
        { e: '🔁', q: 'To take 50 paise away from ₹50 00 p, we change ₹50 into…', opts: ['₹49 100 p', '₹50 100 p', '₹40 10 p'], a: 0 },
        { e: '🧮', q: '₹65 50 p − ₹35 50 p = ?', opts: ['₹30 50 p', '₹30', '₹100'], a: 1 },
        { e: '🧮', q: '₹65 − ₹45 25 p = ?', opts: ['₹20 25 p', '₹19 75 p', '₹14 75 p'], a: 1, why: '₹65 becomes ₹64 100 p. Then ₹64 − ₹45 = ₹19 and 100 p − 25 p = 75 p.' },
        { e: '🐷', q: 'Riya got ₹100 and spent ₹64. Rohan saved ₹20 and then ₹15. Who saved more, and by how much?', opts: ['Riya, by ₹1', 'Rohan, by ₹1', 'They saved the same'], a: 0, why: 'Riya saved ₹100 − ₹64 = ₹36. Rohan saved ₹20 + ₹15 = ₹35.' },
      ] },
    ],
  },
  {
    id: 'money-muldiv', name: 'Multiply and Divide', em: '✖️', color: '#ea580c', sub: 'Many of the same price',
    acts: [
      { type: 'mcq', title: 'Multiplying money', hint: 'Multiply the rupees and the paise separately.', qs: [
        { e: '✉️', q: 'An envelope costs ₹7 50 p. How much do 5 envelopes cost?', opts: ['₹35 50 p', '₹37 50 p', '₹35 250 p'], a: 1, why: '₹7 × 5 = ₹35 and 50 p × 5 = 250 p = ₹2 50 p. Together ₹37 50 p.' },
        { e: '📮', q: 'A postcard costs ₹9. What is the cost of 6 postcards?', opts: ['₹54', '₹15', '₹45'], a: 0 },
        { e: '🕯️', q: 'A candle box costs ₹10. How much for 35 boxes?', opts: ['₹45', '₹305', '₹350'], a: 2 },
        { e: '⛴️', q: 'A ferry ticket costs ₹56 50 p. Which sum gives the price of 3 tickets?', opts: ['₹56 50 p × 3', '₹56 50 p + 3', '₹56 50 p ÷ 3'], a: 0, why: 'The answer is ₹169 50 p.' },
      ] },
      { type: 'mcq', title: 'Dividing money', hint: 'Total ÷ number of things = price of one.', qs: [
        { e: '🖍️', q: 'Palzor spent ₹49 on crayon packets. One packet costs ₹7. How many did he buy?', opts: ['6', '7', '42'], a: 1 },
        { e: '🧭', q: '5 compasses cost ₹250. What is the price of 1 compass?', opts: ['₹50', '₹25', '₹245'], a: 0 },
        { e: '🚌', q: 'Mira paid ₹150 for 2 bus tickets. What is the price of 1 ticket?', opts: ['₹300', '₹75', '₹148'], a: 1 },
        { e: '📚', q: 'A boy spends ₹84 on 7 storybooks. What does 1 storybook cost?', opts: ['₹12', '₹14', '₹77'], a: 0 },
      ] },
    ],
  },
  {
    id: 'money-bills', name: 'Bills and Shopping', em: '🧾', color: '#0d9488', sub: 'Menus, bills and trips',
    acts: [
      { type: 'mcq', title: 'Read a bill', hint: 'A bill lists the items, their prices and the total cost.', qs: [
        { e: '🥕', q: 'Carrots cost ₹6 each. Rabbit buys 4. What is the cost?', opts: ['₹10', '₹24', '₹20'], a: 1 },
        { e: '🧾', q: 'Rabbit’s bill: ₹24 + ₹30 + ₹14 + ₹20. What is the total?', opts: ['₹88', '₹78', '₹98'], a: 0 },
        { e: '✏️', q: 'Jassi buys 3 pencils at ₹5, 2 erasers at ₹6, 1 ruler at ₹10 and 1 sharpener at ₹8. What is the total?', opts: ['₹29', '₹40', '₹45'], a: 2, why: '₹15 + ₹12 + ₹10 + ₹8 = ₹45.' },
        { e: '🧑‍🏫', q: 'Chalk box ₹20, duster ₹45, crayon box ₹40. Misha has ₹200 and wants 5 chalk boxes, 1 duster and 3 crayon boxes. How much more does she need?', opts: ['₹65', '₹265', '₹0'], a: 0, why: '₹100 + ₹45 + ₹120 = ₹265, and ₹265 − ₹200 = ₹65.' },
      ] },
      { type: 'mcq', title: 'At the restaurant', hint: 'Use the menu.', passage: MENU, qs: [
        { e: '🍕', q: 'Anita orders a pizza and a badam milk. How much does she pay?', opts: ['₹89', '₹79', '₹99'], a: 0 },
        { e: '🥪', q: 'Gurjit orders a sandwich and a pastry and pays with ₹100. How much does he get back?', opts: ['₹25', '₹60', '₹40'], a: 2, why: '₹25 + ₹35 = ₹60, and ₹100 − ₹60 = ₹40.' },
        { e: '🍿', q: 'Veena orders a sandwich, popcorn and a badam milk. How much does she spend?', opts: ['₹81', '₹71', '₹91'], a: 0 },
        { e: '🍰', q: 'Vinay has ₹100. He wants a pizza, a pastry and a badam milk. How much more does he need?', opts: ['₹14', '₹24', '₹124'], a: 1 },
        { e: '🎂', q: 'Lavanya orders 3 pastries. How much does she pay?', opts: ['₹105', '₹38', '₹95'], a: 0 },
      ] },
      { type: 'mcq', kind: 'Case study', title: 'Trip to Chandigarh', hint: 'Two people are travelling. Use the table.', passage: TRAVEL, qs: [
        { e: '🚌', q: 'Which way costs the least?', opts: ['Train', 'Bus', 'Flight'], a: 1 },
        { e: '🚆', q: 'How much for both of them by train?', opts: ['₹1575', '₹3150', '₹3050'], a: 1 },
        { e: '✈️', q: 'How much for both of them by flight?', opts: ['₹5826', '₹2913', '₹5626'], a: 0 },
        { e: '🛣️', q: 'Which two ways are by road?', opts: ['Flight and train', 'Cab and bus', 'Train and bus'], a: 1, why: 'For one person, the cab costs ₹3837 − ₹563 = ₹3274 more than the bus.' },
        { e: '👨‍👧‍👦', q: 'Their father joins them on the train. What is the total fare for 3 people?', opts: ['₹4725', '₹3150', '₹4525'], a: 0 },
        { e: '⏱️', q: 'Which way takes the longest time?', opts: ['Cab', 'Bus', 'Train'], a: 1, why: 'The bus takes 4 h 45 mins. For two people it costs ₹563 × 2 = ₹1126.' },
      ] },
      { type: 'mcq', kind: 'True or False', title: 'Money sense', hint: 'Read carefully, then tap True or False.', qs: [
        { e: '💯', q: '₹1 is the same as 100 paise.', opts: TF, a: 0 },
        { e: '🪙', q: '₹0.70 means 7 paise.', opts: TF, a: 1, why: '₹0.70 is 70 paise. 7 paise is ₹0.07.' },
        { e: '🧾', q: 'A bill shows the items, their prices and the total.', opts: TF, a: 0 },
      ] },
    ],
  },
];

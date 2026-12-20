import type { WorkbookTopic } from './gkWorkbookData';

// 3rd Standard ICSE Maths, Chapter 7: Division.
// Ideas, facts and story sums only. Long-division working is meant for the notebook.
// Topic ids share one saved-stars store with the other workbooks, so keep them unique ("div-" prefix).

const TF = ['True', 'False'];

export const DIVISION_TOPICS: WorkbookTopic[] = [
  {
    id: 'div-basics', name: 'Sharing and Terms', em: '🍫', color: '#db2777', sub: 'What is division?',
    acts: [
      { type: 'mcq', title: 'Share and group', hint: 'Make equal groups in your mind.', qs: [
        { e: '🤝', q: 'When do we use division?', opts: ['To share or group things equally', 'To join two groups', 'To count backwards from 100'], a: 0 },
        { e: '🍫', q: '10 chocolates are shared equally between Riya and Aman. How many does each get?', opts: ['2', '5', '10'], a: 1 },
        { e: '🥭', q: '12 mangoes, 3 in each group. How many groups?', opts: ['3', '9', '4'], a: 2 },
        { e: '🍒', q: '20 cherries are made into 4 equal groups. How many are in each group?', opts: ['5', '4', '16'], a: 0 },
      ] },
      { type: 'match', title: 'Name the parts of 48 ÷ 8 = 6', hint: 'Tap a word, then tap its box. You can drag it too.', pairs: [
        ['48 (the number to be divided)', 'Dividend'],
        ['8 (the number that divides)', 'Divisor'],
        ['6 (the answer)', 'Quotient'],
      ] },
      { type: 'mcq', title: 'Find the part', hint: 'Dividend ÷ Divisor = Quotient', qs: [
        { e: '🔍', q: 'In 15 ÷ 5 = 3, which number is the divisor?', opts: ['15', '5', '3'], a: 1 },
        { e: '🔍', q: 'In 50 ÷ 10 = 5, which number is the dividend?', opts: ['50', '10', '5'], a: 0 },
      ] },
    ],
  },
  {
    id: 'div-facts', name: 'Special Facts', em: '✨', color: '#7c3aed', sub: 'Dividing with 1 and 0',
    acts: [
      { type: 'mcq', title: 'Learn the rules', hint: 'Think of a small example, like 5 crayons.', qs: [
        { e: '1️⃣', q: 'When we divide a number by 1, the quotient is…', opts: ['0', '1', 'the same number'], a: 2, why: 'Example: 12 ÷ 1 = 12.' },
        { e: '🪞', q: 'When we divide a number by itself, the quotient is…', opts: ['1', '0', 'the same number'], a: 0, why: 'Example: 5 ÷ 5 = 1. Five crayons fill one box of 5.' },
        { e: '0️⃣', q: 'When we divide 0 by another number, the quotient is…', opts: ['1', '0', 'that number'], a: 1, why: 'Example: 0 ÷ 5 = 0. With no marbles, we cannot make any groups.' },
        { e: '🚫', q: 'What is 3 ÷ 0?', opts: ['0', '3', 'Not possible (not defined)'], a: 2, why: 'We can keep taking away 0 from 3, but we will never reach 0.' },
      ] },
      { type: 'sort', title: 'What is the quotient?', hint: 'Use the rules. Drag each one, or tap it and then tap the box.',
        buckets: ['Quotient is 0', 'Quotient is 1', 'Same as the dividend'],
        items: [['0 ÷ 11', 0], ['0 ÷ 23', 0], ['19 ÷ 19', 1], ['20 ÷ 20', 1], ['38 ÷ 1', 2], ['25 ÷ 1', 2]],
      },
    ],
  },
  {
    id: 'div-relate', name: 'Subtract and Multiply', em: '🔗', color: '#2563eb', sub: 'Two ways to understand division',
    acts: [
      { type: 'order', kind: 'Take away', title: 'Keep taking away 4', hint: 'Start at 20. Take away 4 each time and tap what is left, until you reach 0.',
        tryAgain: 'Count back 4 from the last number!', allDone: 'You took away 4 five times, so 20 ÷ 4 = 5! 🎉', sets: [['16', '12', '8', '4', '0']] },
      { type: 'mcq', title: 'Repeated subtraction', hint: 'How many times can you take it away?', qs: [
        { e: '🥕', q: 'Rabbit has 8 carrots. He gives 2 to each friend. How many friends get carrots?', opts: ['2', '4', '6'], a: 1, why: '8 − 2 − 2 − 2 − 2 = 0. He gave 4 times, so 8 ÷ 2 = 4.' },
        { e: '➖', q: 'How many times can 3 be taken away from 18?', opts: ['6', '5', '15'], a: 0 },
        { e: '➖', q: 'How many times can 7 be taken away from 49?', opts: ['6', '42', '7'], a: 2 },
      ] },
      { type: 'match', title: 'Multiplication and division friends', hint: 'Which division fact belongs to each multiplication fact?', pairs: [
        ['8 × 2 = 16', '16 ÷ 2 = 8'],
        ['5 × 3 = 15', '15 ÷ 3 = 5'],
        ['3 × 9 = 27', '27 ÷ 9 = 3'],
        ['5 × 6 = 30', '30 ÷ 6 = 5'],
      ] },
      { type: 'mcq', title: 'Picture facts', hint: 'Each row is one group. Count the groups, then count how many are in each.', qs: [
        { e: '🍦🍦🍦🍦\n🍦🍦🍦🍦\n🍦🍦🍦🍦', q: 'Which fact matches this picture?', opts: ['12 ÷ 3 = 4', '12 ÷ 2 = 6', '4 ÷ 4 = 1'], a: 0, why: '12 ice creams in 3 equal groups make 4 in each group.' },
        { e: '🍎🍎\n🍎🍎\n🍎🍎\n🍎🍎', q: 'Which multiplication fact matches this picture?', opts: ['4 × 4 = 16', '4 × 2 = 8', '2 × 2 = 4'], a: 1 },
      ] },
    ],
  },
  {
    id: 'div-tables', name: 'Use Your Tables', em: '⚡', color: '#ea580c', sub: 'Quick division',
    acts: [
      { type: 'match', title: 'Find the quotient', hint: 'For 49 ÷ 7, think: 7 times what makes 49?', pairs: [
        ['49 ÷ 7', '7'], ['72 ÷ 9', '8'], ['54 ÷ 6', '9'], ['24 ÷ 8', '3'], ['30 ÷ 5', '6'], ['16 ÷ 4', '4'],
      ] },
      { type: 'mcq', title: 'Quick check', hint: 'Use your tables.', qs: [
        { e: '⚡', q: '56 ÷ 8 = ____', opts: ['6', '7', '8'], a: 1 },
        { e: '⚡', q: '45 ÷ 5 = ____', opts: ['9', '8', '7'], a: 0 },
        { e: '⚡', q: '42 ÷ 6 = ____', opts: ['6', '8', '7'], a: 2 },
        { e: '🧩', q: 'Challenge! 64 ÷ 4 = 16. Which is also 16?', opts: ['8 × 8', '4 × 4', '6 × 6'], a: 1 },
      ] },
    ],
  },
  {
    id: 'div-rem', name: 'Remainders and Checking', em: '🧮', color: '#0d9488', sub: 'What is left over?',
    acts: [
      { type: 'mcq', title: 'Left over', hint: 'The remainder is what is left after making equal groups.', qs: [
        { e: '📰', q: 'Radha has 13 newspapers. She gives 3 to each neighbour. How many neighbours get them, and how many are left?', opts: ['3 neighbours, 4 left', '4 neighbours, 1 left', '4 neighbours, 0 left'], a: 1 },
        { e: '⚠️', q: 'The remainder must always be ____ than the divisor.', opts: ['smaller', 'bigger'], a: 0 },
        { e: '🕵️', q: 'Anu says 38 ÷ 4 gives quotient 8 and remainder 6. Why is she wrong?', opts: ['6 is bigger than 4, so one more group can be made', '38 cannot be divided'], a: 0, why: 'The correct answer is quotient 9 and remainder 2.' },
        { e: '🎯', q: 'Which of these has NO remainder?', opts: ['17 ÷ 2', '19 ÷ 5', '28 ÷ 4'], a: 2 },
        { e: '🍬', q: '11 candies are shared equally by 2 children. How many are left over?', opts: ['1', '2', '5'], a: 0 },
      ] },
      { type: 'mcq', title: 'Check the answer', hint: 'Dividend = (Quotient × Divisor) + Remainder', qs: [
        { e: '✅', q: 'How do we check a division answer?', opts: ['Quotient + Divisor + Remainder', 'Quotient × Divisor, then add the remainder', 'Dividend × Divisor'], a: 1 },
        { e: '✅', q: '43 ÷ 3 gives quotient 14 and remainder 1. Which one checks it?', opts: ['14 × 3 + 1 = 43', '14 + 3 + 1 = 18', '43 × 3 = 129'], a: 0 },
        { e: '🧩', q: 'Challenge! A number is divided by 6. The quotient is 15 and the remainder is 3. What is the number?', opts: ['90', '24', '93'], a: 2, why: '15 × 6 = 90, and 90 + 3 = 93.' },
      ] },
      { type: 'mcq', kind: 'True or False', title: 'Before you do long division', hint: 'These ideas will help when you work in your notebook.', qs: [
        { e: '📓', q: 'In long division, the quotient is written on top.', opts: TF, a: 0 },
        { e: '📓', q: 'For 36 ÷ 2, we divide the ones first and then the tens.', opts: TF, a: 1, why: 'In division we start from the left: first the tens, then the ones.' },
        { e: '📓', q: 'For 120 ÷ 8, 1 hundred is too small to share among 8, so we change it to 10 tens.', opts: TF, a: 0, why: '10 tens and 2 tens make 12 tens. Now we can divide by 8.' },
      ] },
    ],
  },
  {
    id: 'div-story', name: 'Story Sums', em: '🚕', color: '#16a34a', sub: 'Division in real life',
    acts: [
      { type: 'mcq', title: 'Solve the story', hint: 'Ask: what is the total, and what are we dividing by?', qs: [
        { e: '🚆', q: '54 passengers travel by train. Each compartment holds 9. How many compartments are needed?', opts: ['6', '7', '9'], a: 0 },
        { e: '🚤', q: 'A boat carries 5 passengers. There are 45 passengers. Which sum tells us how many boats we need?', opts: ['45 × 5', '45 − 5', '45 ÷ 5'], a: 2, why: '45 ÷ 5 = 9 boats.' },
        { e: '🕯️', q: 'Sree shares 40 candles equally among 4 friends. How many does each friend get?', opts: ['4', '10', '36'], a: 1 },
        { e: '🚌', q: '28 people sit equally in 4 rows of a bus. How many are in each row?', opts: ['7', '6', '24'], a: 0 },
        { e: '🧦', q: 'Partha puts 38 pairs of socks equally in 5 rows. How many in each row, and how many are left?', opts: ['6 in each, 8 left', '7 in each, 3 left', '8 in each, 2 left'], a: 1 },
        { e: '🚚', q: 'A truck holds 7 crates on each trip. There are 43 crates. How many FULL trips, and how many crates are left over?', opts: ['6 trips, 1 left', '7 trips, 0 left', '5 trips, 8 left'], a: 0 },
        { e: '✍️', q: 'Which story matches 18 ÷ 6 = 3?', opts: ['Ram has 18 chocolates and buys 6 more.', 'Ram eats 6 of his 18 chocolates.', 'Ram shares 18 chocolates equally among 6 friends.'], a: 2 },
      ] },
      { type: 'mcq', kind: 'Case study', title: 'The cab puzzle', hint: 'General cab: 5 passengers. AC cab: 4 passengers. Luxury cab: 2 passengers.', qs: [
        { e: '🚕', q: 'Which cab carries the most passengers?', opts: ['Luxury cab', 'General cab', 'AC cab'], a: 1 },
        { e: '❄️', q: 'Which sum tells us how many AC cabs are needed for 500 passengers?', opts: ['500 ÷ 4', '500 ÷ 5', '500 × 4'], a: 0, why: '500 ÷ 4 = 125 cabs. Try the working in your notebook!' },
        { e: '🎉', q: '450 passengers need 90 general cabs. 80 are running. How many more are needed?', opts: ['5', '90', '10'], a: 2, why: '90 − 80 = 10 more cabs.' },
      ] },
    ],
  },
];

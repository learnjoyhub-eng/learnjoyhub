import type { WorkbookTopic } from './gkWorkbookData';

// 3rd Standard ICSE Computer: MS Word (editing and formatting) and Tux Paint.
// Everything is tap or drag. Topic ids share one saved-stars store, so keep the "comp-" prefix.

const TF = ['True', 'False'];

export const COMPUTER_TOPICS: WorkbookTopic[] = [
  {
    id: 'comp-word-basics', name: 'MS Word Basics', em: '📝', color: '#2563eb', sub: 'Cursor, editing, selecting',
    acts: [
      { type: 'mcq', kind: 'Fill up', title: 'Fill in the blanks', hint: 'Pick the word that fits the blank.', qs: [
        { e: '📝', q: 'MS Word is a ____ program.', opts: ['word processing', 'drawing', 'game'], a: 0 },
        { e: '💼', q: 'Word 2016 is a part of ____.', opts: ['Operating System', 'MS Office Suite', 'OpenOffice.org'], a: 1 },
        { e: '▌', q: 'The small vertical blinking line on the screen is called the ____.', opts: ['mouse', 'cursor', 'font'], a: 1 },
        { e: '⌨️', q: 'Which shows where the next typed letter will appear?', opts: ['Cursor', 'Insertion point', 'Both of these'], a: 2, why: 'The cursor is also called the insertion point.' },
        { e: '✏️', q: 'Editing means…', opts: ['making changes to existing text', 'switching off the computer', 'drawing a picture'], a: 0 },
      ] },
      { type: 'order', kind: 'Steps', title: 'Select some text', hint: 'Tap the steps in the right order.',
        tryAgain: 'Not yet. What do you do first?', allDone: 'The text is selected (highlighted)! 🎉', sets: [
          ['Put the mouse pointer at the start of the text', 'Press and hold the left mouse button', 'Drag over the text'],
        ] },
    ],
  },
  {
    id: 'comp-word-keys', name: 'Copy, Cut and Undo', em: '⌨️', color: '#7c3aed', sub: 'Handy Ctrl keys',
    acts: [
      { type: 'match', title: 'Match the shortcut', hint: 'Tap the keys, then tap the job. You can drag them too.', pairs: [
        ['Undo', 'Ctrl + Z'],
        ['Redo', 'Ctrl + Y'],
        ['Copy', 'Ctrl + C'],
        ['Cut', 'Ctrl + X'],
        ['Paste', 'Ctrl + V'],
      ] },
      { type: 'mcq', kind: 'Choose', title: 'Which option?', hint: 'Think about what each option does.', qs: [
        { e: '📋', q: 'Which option saves time because we don’t have to type the same text again?', opts: ['Copy', 'Undo', 'Font'], a: 0 },
        { e: '↩️', q: 'Which option reverses (takes back) the last thing you did?', opts: ['Redo', 'Undo', 'Paste'], a: 1 },
        { e: '↪️', q: 'Which key combination is used for Redo?', opts: ['Ctrl + X', 'Ctrl + Y', 'Ctrl + Z'], a: 1 },
        { e: '🚚', q: 'Moving a text means…', opts: ['making a duplicate text', 'keeping it in the same place', 'shifting it from one place to another'], a: 2 },
        { e: '👯', q: 'Copy and Paste gives two of the text. Cut and Paste…', opts: ['moves the text', 'deletes the computer', 'makes the text bold'], a: 0, why: 'Cut takes the text away, and Paste puts it in the new place, so the text moves.' },
      ] },
      { type: 'order', kind: 'Steps', title: 'Move the text', hint: 'Tap the steps in the right order.',
        tryAgain: 'Not yet. What comes next?', allDone: 'The text has moved! 🎉', sets: [
          ['Select the text', 'Press Ctrl + X to cut', 'Put the cursor at the new place', 'Press Ctrl + V to paste'],
        ] },
    ],
  },
  {
    id: 'comp-word-format', name: 'Fonts and Formatting', em: '🔠', color: '#db2777', sub: 'Make text look nice',
    acts: [
      { type: 'match', title: 'Match the term', hint: 'Tap a word, then tap its meaning. You can drag them too.', pairs: [
        ['Reverses the last action', 'Undo'],
        ['Letters in a special style and size', 'Font'],
        ['Changing font style, size and look', 'Text formatting'],
        ['Small blinking line on the screen', 'Cursor'],
        ['Saves time in re-typing text', 'Copy option'],
      ] },
      { type: 'mcq', kind: 'Toolbar', title: 'The formatting toolbar', hint: 'Look at the button and choose its name.', qs: [
        { e: '𝐁', q: 'The B button makes text…', opts: ['Bold', 'Blue', 'Big'], a: 0 },
        { e: '𝐼', q: 'The I button makes text…', opts: ['Invisible', 'Italic (slanting)', 'Inside'], a: 1 },
        { e: 'U̲', q: 'The U button…', opts: ['Underlines text', 'Undoes text', 'Makes text upper case'], a: 0 },
        { e: '🔤', q: 'The box that shows “Calibri” lets you change the…', opts: ['font style', 'font size', 'font colour'], a: 0 },
        { e: '🔢', q: 'The box that shows “16” lets you change the…', opts: ['font colour', 'page number', 'font size'], a: 2 },
        { e: '🅰️', q: 'The A with a red line under it changes the…', opts: ['font size', 'font colour', 'font style'], a: 1 },
        { e: '🎨', q: 'Changing the font style, size and colour of text is called…', opts: ['Editing', 'Text formatting', 'Designing'], a: 1 },
      ] },
    ],
  },
  {
    id: 'comp-word-tf', name: 'Word True or False', em: '✅', color: '#16a34a', sub: 'Think and tap',
    acts: [
      { type: 'mcq', kind: 'True or False', title: 'True or False?', hint: 'Read carefully, then tap True or False.', qs: [
        { e: '🚚', q: 'Moving a text means shifting it from one location to another.', opts: TF, a: 0 },
        { e: '✂️', q: 'Cut and Paste option is used to duplicate the text.', opts: TF, a: 1, why: 'Cut and Paste moves the text. Copy and Paste duplicates it.' },
        { e: '↩️', q: 'Undo option is used to reverse the last action performed.', opts: TF, a: 0 },
        { e: '✏️', q: 'Editing a document means making changes in the text in a file.', opts: TF, a: 0 },
        { e: '▌', q: 'Cursor shows the position where the next typed character will appear.', opts: TF, a: 0 },
      ] },
    ],
  },
  {
    id: 'comp-tux-tools', name: 'Tux Paint Tools', em: '🐧', color: '#ea580c', sub: 'Draw and colour',
    acts: [
      { type: 'mcq', kind: 'Fill up', title: 'All about Tux Paint', hint: 'Pick the best answer.', qs: [
        { e: '🐧', q: 'Tux Paint is a ____ software.', opts: ['Drawing', 'Editing', 'Typing'], a: 0, why: 'In Tux Paint we can draw and colour.' },
        { e: '👨‍💻', q: 'Tux Paint was created in 2002 by…', opts: ['Thomas Knoll', 'Bill Kendrick', 'Bill Gates'], a: 1 },
        { e: '🖼️', q: 'The largest part of the screen in the centre, used for drawing, is the…', opts: ['Drawing canvas', 'Help area', 'Selector'], a: 0 },
        { e: '💡', q: 'Which part gives tips and other information while you draw?', opts: ['Drawing canvas', 'Selector', 'Help area'], a: 2 },
        { e: '🔷', q: 'Which tool draws simple filled and unfilled shapes?', opts: ['Shapes', 'Stamp', 'Label'], a: 0 },
        { e: '🔤', q: 'Which tool is used to type text in different font styles?', opts: ['Stamp', 'Label', 'Lines'], a: 1 },
        { e: '✨', q: 'Which tool draws and gives amazing effects to the picture?', opts: ['Magic', 'Paint Brush', 'Stamp'], a: 0 },
      ] },
      { type: 'match', title: 'Tool and its job', hint: 'Tap a tool, then tap its job. You can drag them too.', pairs: [
        ['Draws pictures freely', '🖌️ Paint Brush'],
        ['Adds ready-made pictures', '🦋 Stamp'],
        ['Draws straight lines', '📏 Lines'],
        ['Draws filled and unfilled shapes', '🔷 Shapes'],
        ['Types text in different fonts', '🔤 Label'],
        ['Gives amazing effects', '✨ Magic'],
      ] },
    ],
  },
  {
    id: 'comp-tux-magic', name: 'Magic and Drip', em: '✨', color: '#0d9488', sub: 'True or false and steps',
    acts: [
      { type: 'mcq', kind: 'True or False', title: 'True or False?', hint: 'Read carefully, then tap True or False.', qs: [
        { e: '🦋', q: 'Stamp tool is used to draw and give amazing effects to the picture.', opts: TF, a: 1, why: 'That is the Magic tool. Stamp adds ready-made pictures.' },
        { e: '🔤', q: 'Label tool is used to type the text in different fonts and styles.', opts: TF, a: 0 },
        { e: '👆', q: 'Selector is used to draw some simple filled and unfilled shapes.', opts: TF, a: 1, why: 'That is the Shapes tool.' },
        { e: '🖌️', q: 'Paint Brush tool is used to draw straight lines.', opts: TF, a: 1, why: 'The Lines tool draws straight lines. Paint Brush is for drawing pictures freely.' },
        { e: '💡', q: 'Help area gives tips and other information while you draw.', opts: TF, a: 0 },
        { e: '💧', q: 'Drip magic makes parts of the picture look like they are dripping.', opts: TF, a: 0 },
      ] },
      { type: 'order', kind: 'Steps', title: 'Make a drip effect', hint: 'Tap the steps in the right order.',
        tryAgain: 'Not yet. Which comes first?', allDone: 'Drip drip! Your picture is dripping! 💧', sets: [
          ['Draw a picture or type a label', 'Click the Magic tool', 'Choose Drip', 'Drag over the picture'],
        ] },
    ],
  },
  {
    id: 'comp-sort', name: 'Word or Tux Paint?', em: '🧺', color: '#9333ea', sub: 'Sort them out',
    acts: [
      { type: 'sort', title: 'Which one is it from?', hint: 'Tap a word, then tap its basket. You can drag them too.', buckets: ['📝 MS Word', '🐧 Tux Paint'], items: [
        ['Cursor', 0], ['Undo', 0], ['Font size', 0], ['Bold, Italic, Underline', 0], ['Copy and Paste', 0],
        ['Stamp', 1], ['Magic', 1], ['Drawing canvas', 1], ['Paint Brush', 1], ['Drip', 1],
      ] },
    ],
  },
];

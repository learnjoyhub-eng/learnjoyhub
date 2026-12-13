import type { WorkbookTopic } from './gkWorkbookData';

// 3rd Standard ICSE Science, Chapter 8: Light and Sound.
// Written answers from the book are turned into tap, drag and true/false questions.
// Topic ids share one saved-stars store with the GK Workbook, so keep them unique ("ls-" prefix).

const TF = ['True', 'False'];

export const LIGHT_AND_SOUND_TOPICS: WorkbookTopic[] = [
  {
    id: 'ls-light', name: 'Light', em: '💡', color: '#d97706', sub: 'What gives us light?',
    acts: [
      { type: 'mcq', title: 'Choose the best answer', hint: 'Think, then tap.', qs: [
        { e: '👀', q: 'What helps us see objects?', opts: ['Sound', 'Light', 'Wind'], a: 1 },
        { e: '🌑', q: 'You switch off all the lights and the room is fully dark. Can you see your bag?', opts: ['No, there is no light falling on it', 'Yes, bags give off light'], a: 0, why: 'We see an object only when light falls on it and is reflected back to our eyes.' },
        { e: '🪞', q: 'Light falls on a book and is thrown back to our eyes. What is this called?', opts: ['The light is eaten', 'The light is blocked', 'The light is reflected'], a: 2, why: 'Reflect means to throw back light or sound from the surface of an object.' },
        { e: '✨', q: 'What do we call objects that give off light?', opts: ['Luminous', 'Non-luminous', 'Noisy'], a: 0 },
        { e: '☀️', q: 'What is the main source of heat and light on earth?', opts: ['A candle', 'A lamp', 'The sun'], a: 2 },
        { e: '⭐', q: 'Which of these is a natural source of light?', opts: ['Torch', 'Star', 'Tube light'], a: 1, why: 'The sun and the stars are natural sources. People make torches and tube lights.' },
        { e: '🌃', q: 'Why can we see the stars only at night?', opts: ['They are very far away, and the sky is dark at night', 'They go to sleep in the day'], a: 0 },
        { e: '🌿', q: 'Which of these animals gives off its own light?', opts: ['Butterfly', 'Firefly', 'Sparrow'], a: 1 },
      ] },
      { type: 'sort', title: 'Luminous or non-luminous?', hint: 'Does it give off light? Drag it, or tap it and then tap the box.',
        buckets: ['💡 Luminous (gives light)', '📦 Non-luminous (no light)'],
        items: [['Bulb', 0], ['Book', 1], ['Tube light', 0], ['Pen', 1], ['Pencil', 1], ['Star', 0], ['Blanket', 1], ['Sun', 0], ['Table', 1], ['Lit candle', 0], ['Lamp', 0], ['Torch', 0]],
      },
      { type: 'mcq', title: 'Jumbled names', hint: 'The letters are mixed up. Which object is it?', qs: [
        { e: '🔤', q: 'UBBL', opts: ['Bulb', 'Blue', 'Ball'], a: 0 },
        { e: '🔤', q: 'HORTC', opts: ['Chart', 'Torch', 'Short'], a: 1 },
        { e: '🔤', q: 'DELNAC', opts: ['Pencil', 'Dance', 'Candle'], a: 2 },
        { e: '🔤', q: 'MAPL', opts: ['Lamp', 'Map', 'Palm tree'], a: 0 },
        { e: '🔤', q: 'KANBLET', opts: ['Basket', 'Table', 'Blanket'], a: 2 },
        { e: '🔤', q: 'RAST', opts: ['Rat', 'Star', 'Tree'], a: 1 },
      ] },
    ],
  },
  {
    id: 'ls-shadow', name: 'Shadows', em: '🌳', color: '#4f46e5', sub: 'How are shadows made?',
    acts: [
      { type: 'mcq', title: 'Torch and shadow', hint: 'Imagine holding a toy in front of a torch.', qs: [
        { e: '🔦', q: 'What is formed when an object is placed in front of the torch?', opts: ['A bright area', 'A dark area'], a: 1, why: 'The object blocks the path of light and makes a dark area called a shadow.' },
        { e: '🧸', q: 'Where is the shadow formed?', opts: ['On the opposite side from the torch', 'On the same side as the torch'], a: 0 },
        { e: '↔️', q: 'You move the object nearer to the torch or away from it. Does the size of the shadow change?', opts: ['No', 'Yes'], a: 1 },
        { e: '🔴', q: 'You hold a red ball in front of the torch. What colour is its shadow?', opts: ['Red', 'White', 'Black'], a: 2, why: 'A shadow is dark, whatever the colour of the object.' },
        { e: '✋', q: 'What does the shape of a shadow depend on?', opts: ['The object and the source of light', 'The colour of the object', 'The sound in the room'], a: 0 },
      ] },
      { type: 'mcq', title: 'Sun and shadow', hint: 'Picture a tree in the playground.', qs: [
        { e: '🕛', q: 'When are shadows shorter?', opts: ['In the morning', 'At noon', 'In the evening'], a: 1, why: 'At noon the sun is high above us, so shadows are short.' },
        { e: '🌇', q: 'When are shadows longer?', opts: ['In the morning and evening', 'Only at noon'], a: 0 },
        { e: '⬅️', q: 'The sun is on the LEFT side of the tree. Where will the shadow fall?', opts: ['On the left', 'On the right'], a: 1, why: 'A shadow always falls on the side away from the light.' },
        { e: '➡️', q: 'The sun is on the RIGHT side of the tree. Where will the shadow fall?', opts: ['On the left', 'On the right'], a: 0 },
        { e: '🧍', q: 'You stand outside under the morning sun. What will your shadow look like?', opts: ['Short and bright', 'Colourful', 'Long and dark'], a: 2 },
      ] },
      { type: 'match', title: 'The three cups', hint: 'We shine a torch on each cup. How dark is its shadow? Tap or drag.', pairs: [
        ['🥛 Glass cup (light passes through)', 'Lightest shadow'],
        ['🥤 Paper cup (a little light passes through)', 'Darker shadow'],
        ['🥫 Steel cup (no light passes through)', 'Darkest shadow'],
      ] },
      { type: 'mcq', title: 'Think like a scientist', hint: 'Transparent means light can pass through it.', qs: [
        { e: '🔍', q: 'The more transparent the object, the ____ dark the shadow.', opts: ['more', 'less'], a: 1 },
        { e: '📕', q: 'Why does a book form a dark shadow?', opts: ['It is opaque, so it blocks light', 'It is transparent, so light passes through'], a: 0 },
        { e: '🪟', q: 'Why does a clear glass window not form a dark shadow?', opts: ['It is very heavy', 'It gives off its own light', 'It is transparent, so light passes through'], a: 2 },
        { e: '⚠️', q: 'What should we never do with a torch?', opts: ['Shine it on a wall', "Shine it into someone's eyes"], a: 1 },
      ] },
    ],
  },
  {
    id: 'ls-sound', name: 'Sound', em: '🔔', color: '#0d9488', sub: 'Pleasant sounds and noise',
    acts: [
      { type: 'mcq', title: 'Choose the best answer', hint: 'Think, then tap.', qs: [
        { e: '👂', q: 'Which sense organ helps us hear sounds?', opts: ['Eyes', 'Nose', 'Ears'], a: 2 },
        { e: '🪀', q: 'You stretch a rubber band and pluck it. What happens?', opts: ['It vibrates and makes a sound', 'It gives off light', 'Nothing happens'], a: 0, why: 'Vibrate means to move quickly to and fro.' },
        { e: '🤫', q: 'Which of these is a soft sound?', opts: ['School bell', 'Whisper', 'Burning crackers'], a: 1 },
        { e: '📢', q: 'What do we call loud and unpleasant sounds?', opts: ['Music', 'Shadow', 'Noise'], a: 2 },
        { e: '📏', q: 'Which unit is used to measure sound?', opts: ['Decibel', 'Metre', 'Kilogram'], a: 0, why: 'The higher the decibel, the louder the sound.' },
        { e: '🤕', q: 'Why is too much noise harmful to us?', opts: ['It makes our shadow long', 'It can harm our ears and make us ill', 'It makes the room dark'], a: 1 },
        { e: '🤝', q: 'What is a good way to reduce noise?', opts: ['Honk again and again', 'Burst more crackers', 'Play music softly'], a: 2 },
      ] },
      { type: 'sort', title: 'Pleasant sound or noise?', hint: 'Drag each sound, or tap it and then tap the box.',
        buckets: ['😊 Pleasant', '🙉 Noise'],
        items: [['🐦 Bird chirping', 0], ['🚗 Honking car', 1], ['🚧 Construction work', 1], ['🧨 Burning crackers', 1], ['🌧️ Rain', 0], ['🏞️ Flowing river', 0], ['🎹 Playing the piano', 0]],
      },
      { type: 'mcq', title: "Sana's picnic", hint: 'Sana drove to a picnic. The road had traffic and construction work. At the park she sat under a tree, birds chirped and a man played the guitar.', qs: [
        { e: '🚦', q: 'What did Sana hear on the road?', opts: ['Guitar music', 'Traffic and construction work', 'Birds chirping'], a: 1 },
        { e: '🎸', q: 'Which sounds do you think her family enjoyed?', opts: ['Guitar music and birds chirping', 'Honking vehicles', 'Construction work'], a: 0 },
        { e: '🙉', q: 'Which of these sounds is noise?', opts: ['Birds chirping', 'Guitar music', 'Honking vehicles'], a: 2 },
        { e: '🧺', q: 'Why is the picnic spot nicer than the road?', opts: ['It has more pleasant sounds', 'It has more noise'], a: 0 },
      ] },
    ],
  },
  {
    id: 'ls-fill', name: 'Fill in the Blanks', em: '✏️', color: '#db2777', sub: 'Pick the missing word',
    acts: [
      { type: 'mcq', kind: 'Fill up', title: 'Pick the missing word', hint: 'No typing! Just tap the right word.', qs: [
        { e: '👀', q: 'We can see objects when ____ falls on them.', opts: ['light', 'sound'], a: 0 },
        { e: '👤', q: 'A ____ is dark in colour.', opts: ['source of light', 'shadow'], a: 1 },
        { e: '🕛', q: 'Shadows are ____ at noon.', opts: ['long', 'short'], a: 1 },
        { e: '🥁', q: '____ is produced when we strike an object.', opts: ['Sound', 'Light'], a: 0 },
        { e: '📢', q: 'Hearing a loud noise can damage our ____.', opts: ['eyes', 'ears'], a: 1 },
        { e: '🌳', q: 'Objects that do not give off light are called ____ objects.', opts: ['non-luminous', 'luminous'], a: 0 },
        { e: '☀️', q: 'The ____ is the main source of light on earth.', opts: ['moon', 'sun', 'lamp'], a: 1 },
        { e: '📏', q: 'The unit to measure sound is the ____.', opts: ['decibel', 'metre', 'litre'], a: 0 },
        { e: '🙉', q: 'Loud and unpleasant sounds are called ____.', opts: ['music', 'whispers', 'noise'], a: 2 },
        { e: '🎵', q: 'Soft music is ____ to the ears.', opts: ['soothing', 'harmful'], a: 0 },
      ] },
      { type: 'match', title: 'Words to know', hint: 'Tap a word, then tap its box. You can drag it too.', pairs: [
        ['To throw back light or sound', 'reflect'],
        ['An object that gives off light', 'luminous'],
        ['An object that does not give off light', 'non-luminous'],
        ['A dark area formed when light is blocked', 'shadow'],
        ['Sound that is loud and unpleasant', 'noise'],
        ['To damage something or make it weaker', 'impair'],
      ] },
    ],
  },
  {
    id: 'ls-tf', name: 'True or False', em: '✅', color: '#16a34a', sub: 'Is it right or wrong?',
    acts: [
      { type: 'mcq', kind: 'True or False', title: 'Light and shadows', hint: 'Read carefully, then tap True or False.', qs: [
        { e: '☀️', q: 'The sun has light of its own.', opts: TF, a: 0 },
        { e: '🪑', q: 'A chair is a luminous object.', opts: TF, a: 1, why: 'A chair does not give off light, so it is non-luminous.' },
        { e: '🌿', q: 'Fireflies can give off light.', opts: TF, a: 0 },
        { e: '👤', q: 'A shadow forms when an object blocks the path of light.', opts: TF, a: 0 },
        { e: '🌈', q: 'The shadow of a green leaf is green.', opts: TF, a: 1, why: 'Shadows are dark, whatever the colour of the object.' },
        { e: '🕛', q: 'Shadows are longest at noon.', opts: TF, a: 1, why: 'Shadows are short at noon. They are long in the morning and evening.' },
        { e: '🏢', q: 'Trees and buildings are non-luminous objects.', opts: TF, a: 0 },
      ] },
      { type: 'mcq', kind: 'True or False', title: 'Sound', hint: 'Read carefully, then tap True or False.', qs: [
        { e: '👂', q: 'We hear sounds with our ears.', opts: TF, a: 0 },
        { e: '🤫', q: 'A whisper is a loud sound.', opts: TF, a: 1, why: 'A whisper is a soft sound.' },
        { e: '📈', q: 'The higher the decibel, the louder the sound.', opts: TF, a: 0 },
        { e: '🚗', q: 'Continuous honking is a pleasant sound.', opts: TF, a: 1, why: 'Continuous honking is loud and unpleasant. It is noise.' },
        { e: '🎧', q: 'Listening to very loud sounds can harm our hearing.', opts: TF, a: 0 },
        { e: '🎻', q: 'Playing a violin produces sound.', opts: TF, a: 0 },
      ] },
    ],
  },
];

const assert = require('assert');
const nlp = require('./nlp.js');
const text = `Photosynthesis is the process by which green plants convert sunlight, water, and carbon dioxide into glucose and oxygen. Chlorophyll in the leaves absorbs sunlight, and this light energy drives the chemical reactions of photosynthesis. The light-dependent reactions split water molecules and release oxygen into the atmosphere. The Calvin cycle then uses the captured energy to build glucose from carbon dioxide. Photosynthesis matters because nearly all life on Earth depends on the oxygen and food that photosynthesis produces.`;
assert.strictEqual(nlp.sentences(text).length, 5);
const sum = nlp.summarize(text, 3);
assert.strictEqual(sum.length, 3);
assert.ok(sum.some(s => s.includes('Photosynthesis')));
assert.strictEqual(nlp.keywords(text, 8)[0].word, 'photosynthesis');
const quiz = nlp.quiz(text, 5);
assert.ok(quiz.length >= 3, 'quiz has questions');
for (const q of quiz) {
  assert.ok(q.question.includes('_____'));
  assert.strictEqual(q.choices.length, 4);
  assert.ok(q.choices.includes(q.answer));
}
assert.deepStrictEqual(nlp.summarize('too short'), []);
console.log('ALL TESTS PASSED: summary=' + sum.length + ' quiz=' + quiz.length +
  ' top keyword=' + nlp.keywords(text, 1)[0].word);

// NoteQuiz AI core: lightweight on-device NLP (no API key, no server).
// Sentence scoring uses term frequency with length normalisation,
// a classic extractive summarisation approach.
(function (root) {
  const STOP = new Set(('the a an and or of to in is are was were be been it its this that these those ' +
    'for on with as by at from not but can will has have had they them their we you your our i he she ' +
    'yang dan di ke dari untuk dengan adalah ini itu pada tidak akan juga atau sebagai dalam dapat ' +
    'telah oleh karena sehingga antara lebih sangat sudah ada menjadi mereka kita saya anda dia').split(' '));
  function words(text) {
    return (text.toLowerCase().match(/[a-zà-ÿ0-9]+/gi) || []).filter(w => w.length > 2 && !STOP.has(w));
  }
  function sentences(text) {
    return text.replace(/\s+/g, ' ').match(/[^.!?]+[.!?]+/g)?.map(s => s.trim()).filter(s => s.length > 25) || [];
  }
  function frequencies(text) {
    const f = new Map();
    for (const w of words(text)) f.set(w, (f.get(w) || 0) + 1);
    return f;
  }
  function summarize(text, count = 3) {
    const sents = sentences(text), freq = frequencies(text);
    if (!sents.length) return [];
    const scored = sents.map((s, i) => {
      const ws = words(s);
      const score = ws.reduce((a, w) => a + (freq.get(w) || 0), 0) / Math.sqrt(ws.length || 1);
      return { s, i, score };
    });
    return scored.sort((a, b) => b.score - a.score).slice(0, count)
      .sort((a, b) => a.i - b.i).map(o => o.s);
  }
  function keywords(text, count = 8) {
    return [...frequencies(text).entries()].sort((a, b) => b[1] - a[1])
      .slice(0, count).map(([word, n]) => ({ word, n }));
  }
  function quiz(text, count = 5) {
    const keys = keywords(text, 20).map(k => k.word);
    const out = [];
    for (const s of sentences(text)) {
      const hit = keys.find(k => new RegExp('\\b' + k + '\\b', 'i').test(s) && !out.some(q => q.answer === k));
      if (!hit) continue;
      out.push({
        question: s.replace(new RegExp('\\b' + hit + '\\b', 'i'), '_____'),
        answer: hit,
        choices: shuffle([hit, ...keys.filter(k => k !== hit).slice(0, 3)]),
      });
      if (out.length >= count) break;
    }
    return out;
  }
  function shuffle(a) {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const api = { words, sentences, summarize, keywords, quiz };
  if (typeof module !== 'undefined') module.exports = api; else root.NoteQuizNLP = api;
})(typeof window !== 'undefined' ? window : globalThis);

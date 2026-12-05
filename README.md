# NoteQuiz AI

Paste your class notes, get a summary, key terms, and a practice quiz
in seconds. No account, no API key, and your notes never leave your
browser.

## Run it

Open `index.html` in any browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Click "Try sample notes" for a one-click demo, or paste your own notes
(at least a paragraph) and press "Summarize and make my quiz".

## How the AI works

`nlp.js` is a small on-device NLP pipeline:

1. Sentence segmentation and bilingual (English/Indonesian) stopword
   removal.
2. Term-frequency scoring with length normalisation ranks sentences
   for an extractive summary.
3. The most frequent terms become the key terms.
4. Cloze questions blank out a key term in a real sentence and use
   other key terms as multiple-choice distractors, with instant scoring.

## Tests

```bash
node test_nlp.js
```

## Disclosure

Built for the Build Your First AI App hackathon on Devpost. An AI
coding assistant helped write and test the code; the idea, scope,
on-device design and end-to-end testing are the author's. The app
itself calls no external AI service.

Author: Raihan Pratama, Politeknik Caltex Riau, Indonesia.
License: MIT.

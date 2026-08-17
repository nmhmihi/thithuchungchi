import fs from 'fs';
import path from 'path';

const cache = new Map();

async function translateText(text) {
  if (!text || typeof text !== 'string' || text.trim() === '') return '';
  const trimmed = text.trim();
  if (/^[0-9A-Za-z\s\+\-\*\/\=\.\,\:\;\(\)\[\]\{\}\_\'\"\<\>\%\$\#\@\!\?\&\^\|\\]+$/.test(trimmed)) {
    return trimmed;
  }
  if (cache.has(trimmed)) {
    return cache.get(trimmed);
  }

  const encoded = encodeURIComponent(trimmed);
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=zh-TW&tl=vi&dt=t&q=${encoded}`;

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
        },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data && data[0]) {
        const trans = data[0].map((item) => item[0]).join('').trim();
        cache.set(trimmed, trans);
        return trans;
      }
      cache.set(trimmed, trimmed);
      return trimmed;
    } catch (e) {
      if (attempt === 3) {
        return trimmed;
      }
      await new Promise((r) => setTimeout(r, 200 * attempt));
    }
  }
  return trimmed;
}

// Concurrency helper
async function mapConcurrent(items, concurrency, fn) {
  const results = [];
  let index = 0;
  async function worker() {
    while (index < items.length) {
      const i = index++;
      results[i] = await fn(items[i], i);
    }
  }
  const workers = Array.from({ length: Math.min(concurrency, items.length) }, () => worker());
  await Promise.all(workers);
  return results;
}

async function processSectionFile(filename) {
  const filePath = path.resolve('src/data', filename);
  if (!fs.existsSync(filePath)) {
    console.error(`File not found: ${filePath}`);
    return;
  }

  const rawData = fs.readFileSync(filePath, 'utf8');
  const questions = JSON.parse(rawData);
  console.log(`\n=== Processing ${filename} (${questions.length} items) ===`);

  let doneCount = 0;
  await mapConcurrent(questions, 16, async (q) => {
    // 1. Question Vietnamese translation
    if (!q.questionVi) {
      q.questionVi = await translateText(q.question);
    }

    // 2. Options Vietnamese translation
    if (q.options && Array.isArray(q.options)) {
      for (const opt of q.options) {
        if (!opt.textVi) {
          opt.textVi = await translateText(opt.text);
        }
      }
    }

    // 3. Explanation in Vietnamese
    const optLabels = ['A', 'B', 'C', 'D'];
    const ansLabels = (q.answers || []).map((a) => optLabels[parseInt(a, 10) - 1] || a).join(', ');
    const ansDetails = (q.answers || [])
      .map((a) => {
        const opt = q.options.find((o) => o.id === a);
        const l = optLabels[parseInt(a, 10) - 1] || a;
        if (!opt) return `(${l})`;
        const vi = opt.textVi && opt.textVi !== opt.text ? ` - ${opt.textVi}` : '';
        return `(${l}) ${opt.text}${vi}`;
      })
      .join('\n');

    q.explanation = `【Đáp án đúng: ${ansLabels}】\n${ansDetails}`;
    q.explanationVi = `【Đáp án đúng: ${ansLabels}】\n${ansDetails}`;

    doneCount++;
    if (doneCount % 50 === 0 || doneCount === questions.length) {
      console.log(`[${filename}] Progress: ${doneCount}/${questions.length}`);
    }
  });

  fs.writeFileSync(filePath, JSON.stringify(questions, null, 2), 'utf8');
  console.log(`Finished writing ${filename}!`);
}

async function run() {
  console.log('Starting parallel translation...');
  await processSectionFile('section4.json');
  await processSectionFile('section3.json');
  await processSectionFile('section2.json');
  await processSectionFile('section1.json');
  console.log('All files translated and saved successfully!');
}

run();

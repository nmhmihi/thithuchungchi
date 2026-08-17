import fs from 'fs';
import path from 'path';

// Let's create the script to assemble all 4 sections
export function parseSectionText(sectionId, sectionName, sectionTitleVi, rawText) {
  // Regex to match question format: "123. (134) text..."
  // Remove "Page X of 63"
  const cleanText = rawText.replace(/Page\s+\d+\s+of\s+\d+/g, '');
  
  const regex = /(\d+)\.\s*\(([1-4]+)\)\s*([\s\S]*?)(?=(?:\n\d+\.\s*\([1-4]+\)|\s*$))/g;
  const questions = [];
  let match;

  while ((match = regex.exec(cleanText)) !== null) {
    const num = parseInt(match[1], 10);
    const ansStr = match[2]; // e.g. "3" or "124"
    const content = match[3].trim();

    // Parse options ① ② ③ ④ or (1) (2) (3) (4)
    // Find positions of ①, ②, ③, ④
    const opt1Idx = content.search(/[①\u2460]/);
    const opt2Idx = content.search(/[②\u2461]/);
    const opt3Idx = content.search(/[③\u2462]/);
    const opt4Idx = content.search(/[④\u2463]/);

    let qText = content;
    let opt1 = '', opt2 = '', opt3 = '', opt4 = '';

    if (opt1Idx !== -1 && opt2Idx !== -1 && opt3Idx !== -1 && opt4Idx !== -1) {
      qText = content.substring(0, opt1Idx).trim().replace(/\s+/g, ' ');
      opt1 = content.substring(opt1Idx + 1, opt2Idx).trim().replace(/\s+/g, ' ');
      opt2 = content.substring(opt2Idx + 1, opt3Idx).trim().replace(/\s+/g, ' ');
      opt3 = content.substring(opt3Idx + 1, opt4Idx).trim().replace(/\s+/g, ' ');
      opt4 = content.substring(opt4Idx + 1).trim().replace(/[。\s]+$/, '').replace(/\s+/g, ' ');
    } else {
      qText = content.replace(/\s+/g, ' ');
    }

    const answers = ansStr.split('');
    const type = answers.length > 1 ? 'multiple' : 'single';

    questions.push({
      id: `${sectionId}_${num}`,
      sectionId,
      sectionName,
      number: num,
      type,
      question: qText,
      options: [
        { id: '1', label: 'A', text: opt1 || '選項 1' },
        { id: '2', label: 'B', text: opt2 || '選項 2' },
        { id: '3', label: 'C', text: opt3 || '選項 3' },
        { id: '4', label: 'D', text: opt4 || '選項 4' },
      ],
      answers,
      explanation: generateExplanation(sectionId, num, qText, answers, [opt1, opt2, opt3, opt4])
    });
  }

  return questions;
}

function generateExplanation(sectionId, num, qText, answers, opts) {
  const ansLetters = answers.map(a => ['A', 'B', 'C', 'D'][parseInt(a, 10) - 1] || a).join(', ');
  const ansTexts = answers.map(a => `(${['A', 'B', 'C', 'D'][parseInt(a, 10) - 1]}) ${opts[parseInt(a, 10) - 1] || ''}`).join(' ; ');
  return `【Đáp án đúng: ${ansLetters}】\nChi tiết: ${ansTexts}`;
}

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoUrl,
  filterTechStack,
  formatMilestoneDisplay,
  getActiveSectionFromOffsets,
  getCharacterFlightPhase,
  validateContactForm,
} from './portfolioLogic';
import { portfolioData } from '../data/portfolioData';

test('validateContactForm rejects empty and invalid fields', () => {
  const result = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Short',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.subject);
  assert.ok(result.errors.message);
});

test('validateContactForm accepts valid input', () => {
  const result = validateContactForm({
    name: 'Rohan Sharma',
    email: 'rohan@example.com',
    subject: 'AI/ML Collaboration',
    message: 'Would love to collaborate on a machine learning study project.',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('buildMailtoUrl constructs an encoded mailto URL', () => {
  const url = buildMailtoUrl('aadityasinghnegi1005@gmail.com', {
    name: 'Rohan',
    email: 'rohan@example.com',
    subject: 'Hello Aditya',
    message: 'Let us build something together.',
  });

  assert.ok(url.startsWith('mailto:aadityasinghnegi1005@gmail.com?'));
  assert.ok(url.includes('subject=Hello%20Aditya'));
  assert.ok(url.includes('Rohan'));
});

test('filterTechStack returns all items or filters by category', () => {
  const all = filterTechStack(portfolioData.techStack.items, 'all');
  assert.equal(all.length, portfolioData.techStack.items.length);

  const aiMl = filterTechStack(portfolioData.techStack.items, 'ai-ml');
  assert.ok(aiMl.length > 0);
  assert.ok(aiMl.every((item) => item.category === 'ai-ml'));
});

test('formatMilestoneDisplay avoids fake numbers when value is null', () => {
  const nullDisplay = formatMilestoneDisplay({
    id: 'projects',
    label: 'PROJECTS BUILT',
    value: null,
    statusText: 'IN PROGRESS',
  });
  assert.deepEqual(nullDisplay, { primary: 'IN PROGRESS', isNumeric: false });

  const numericDisplay = formatMilestoneDisplay({
    id: 'projects',
    label: 'PROJECTS BUILT',
    value: 3,
    suffix: '+',
    statusText: 'IN PROGRESS',
  });
  assert.deepEqual(numericDisplay, { primary: '03+', isNumeric: true });
});

test('getActiveSectionFromOffsets resolves the section at scroll position', () => {
  const offsets = [
    { id: 'home', top: 0 },
    { id: 'about', top: 800 },
    { id: 'projects', top: 2400 },
    { id: 'ai-ml', top: 1600 },
    { id: 'contact', top: 4200 },
  ];

  assert.equal(getActiveSectionFromOffsets(offsets, 0), 'home');
  assert.equal(getActiveSectionFromOffsets(offsets, 720), 'about');
  assert.equal(getActiveSectionFromOffsets(offsets, 1800), 'ai-ml');
  assert.equal(getActiveSectionFromOffsets(offsets, 2400), 'projects');
  assert.equal(getActiveSectionFromOffsets(offsets, 5000), 'contact');
});

test('verified hackathon participation and certificate counts match portfolio records', () => {
  const hackathonsStat = portfolioData.milestones.stats.find((s) => s.id === 'hackathons');
  const certStat = portfolioData.milestones.stats.find((s) => s.id === 'certifications');

  assert.ok(hackathonsStat);
  assert.ok(certStat);
  assert.deepEqual(formatMilestoneDisplay(hackathonsStat), { primary: '01', isNumeric: true });
  assert.deepEqual(formatMilestoneDisplay(certStat), { primary: '01', isNumeric: true });

  assert.equal(portfolioData.milestones.hackathons.length, 1);
  assert.equal(portfolioData.milestones.hackathons[0].certificateId, 'CERT-2026-0006');
  assert.equal(
    portfolioData.milestones.hackathons[0].certificateUrl,
    '/assets/aistudio/certificate_Aaditya_Singh_Negi_CERT-2026-0006_a98b169e.pdf',
  );
});

test('getCharacterFlightPhase maps normalized scroll offsets to motion states', () => {
  assert.equal(getCharacterFlightPhase(0), 'seated');
  assert.equal(getCharacterFlightPhase(0.08), 'leaping');
  assert.equal(getCharacterFlightPhase(0.42), 'gliding');
  assert.equal(getCharacterFlightPhase(0.75), 'looping');
  assert.equal(getCharacterFlightPhase(0.96), 'landed');
});

import type { StatMilestone, TechCategoryId, TechItem } from '../data/portfolioData';

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};

  const name = input.name.trim();
  const email = input.email.trim();
  const subject = input.subject.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (subject.length < 3) {
    errors.subject = 'Please enter a subject (at least 3 characters).';
  }

  if (message.length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoUrl(toEmail: string, input: ContactFormInput): string {
  const subject = encodeURIComponent(input.subject.trim() || 'Portfolio Inquiry');
  const bodyLines = [
    `Name: ${input.name.trim()}`,
    `Reply Email: ${input.email.trim()}`,
    '',
    input.message.trim(),
  ];
  const body = encodeURIComponent(bodyLines.join('\n'));
  return `mailto:${toEmail}?subject=${subject}&body=${body}`;
}

export function filterTechStack(
  items: readonly TechItem[],
  category: TechCategoryId,
): TechItem[] {
  if (category === 'all') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

export function formatMilestoneDisplay(stat: StatMilestone): {
  primary: string;
  isNumeric: boolean;
} {
  if (typeof stat.value === 'number' && Number.isFinite(stat.value)) {
    const padded = stat.value < 10 ? `0${stat.value}` : String(stat.value);
    return {
      primary: `${padded}${stat.suffix ?? ''}`,
      isNumeric: true,
    };
  }
  return {
    primary: stat.statusText,
    isNumeric: false,
  };
}

export interface SectionOffset {
  id: string;
  top: number;
}

export function getActiveSectionFromOffsets(
  offsets: readonly SectionOffset[],
  scrollY: number,
  activationOffset = 140,
): string {
  if (offsets.length === 0) return 'home';

  const sorted = [...offsets].sort((a, b) => a.top - b.top);
  const threshold = scrollY + activationOffset;
  let current = sorted[0].id;

  for (const section of sorted) {
    if (section.top <= threshold) {
      current = section.id;
    }
  }

  return current;
}

export type CharacterFlightPhase =
  | 'seated'
  | 'leaping'
  | 'gliding'
  | 'looping'
  | 'landed';

export function getCharacterFlightPhase(scrollProgress: number): CharacterFlightPhase {
  const clamped = Math.max(0, Math.min(1, scrollProgress));
  if (clamped < 0.03) return 'seated';
  if (clamped < 0.14) return 'leaping';
  if (clamped < 0.64) return 'gliding';
  if (clamped < 0.89) return 'looping';
  return 'landed';
}


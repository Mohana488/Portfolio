import { CERTIFICATIONS, EDUCATION_TIMELINE, PROFILE, PROJECTS } from '../data/portfolioData';

function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, (ch) => {
      if (ch === '–' || ch === '—') return '-';
      if (ch === '’' || ch === '‘') return "'";
      if (ch === '“' || ch === '”') return '"';
      return ' ';
    })
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function buildResumePdfBytes(): Uint8Array {
  const commands: string[] = [];
  let y = 790;
  const left = 48;

  const addLine = (text: string, font: 'F1' | 'F2', size: number, leading: number) => {
    if (y < 48) return;
    commands.push(`BT /${font} ${size} Tf ${left} ${y} Td (${escapePdfText(text)}) Tj ET`);
    y -= leading;
  };

  const addSectionHeader = (title: string) => {
    y -= 6;
    if (y < 60) return;
    commands.push(`0.11 0.31 0.85 RG 0.8 w ${left} ${y + 12} m 547 ${y + 12} l S`);
    addLine(title.toUpperCase(), 'F2', 11, 16);
  };

  // Header
  addLine(PROFILE.name, 'F2', 20, 24);
  addLine(PROFILE.title, 'F1', 11.5, 16);
  addLine(
    `${PROFILE.location}  |  ${PROFILE.phoneFormatted}  |  ${PROFILE.email}`,
    'F1',
    9.5,
    13
  );
  addLine(
    `GitHub: github.com/${PROFILE.githubUsername}  |  LinkedIn: linkedin.com/in/mohana-yaddanapudi-8420bb374`,
    'F1',
    9,
    16
  );

  // Career Objective
  addSectionHeader('Profile Summary');
  for (const line of wrapText(PROFILE.heroIntro, 94)) {
    addLine(line, 'F1', 10, 14);
  }

  // Education
  addSectionHeader('Education');
  for (const edu of EDUCATION_TIMELINE) {
    addLine(`${edu.degree} - ${edu.institution}`, 'F2', 10.5, 14);
    addLine(`${edu.universityOrBoard}  |  ${edu.focus}`, 'F1', 9.5, 14);
  }

  // Technical Skills
  addSectionHeader('Technical Skills');
  const skillGroups = [
    'Languages: Python, Java, C, JavaScript',
    'Frontend: HTML5, CSS3, Bootstrap',
    'Backend & Database: Python, Django, Flask, MySQL, MySQL Workbench',
    'Generative AI & Tools: Generative AI Fundamentals, Prompt Engineering, Git, GitHub, VS Code'
  ];
  for (const group of skillGroups) {
    for (const line of wrapText(group, 94)) {
      addLine(line, 'F1', 9.5, 13.5);
    }
  }

  // Projects
  addSectionHeader('Projects');
  for (const project of PROJECTS.slice(0, 4)) {
    addLine(`${project.title} (${project.technologies.join(', ')})`, 'F2', 10.5, 14);
    for (const line of wrapText(project.shortDescription, 94)) {
      addLine(line, 'F1', 9.5, 13.5);
    }
    y -= 2;
  }

  // Certifications
  addSectionHeader('Certifications');
  for (const cert of CERTIFICATIONS) {
    addLine(`${cert.title} - ${cert.issuer} (${cert.status})`, 'F1', 9.5, 13.5);
  }

  const streamContent = commands.join('\n');
  const encoder = new TextEncoder();
  const streamLength = encoder.encode(streamContent).length;

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamLength} >>\nstream\n${streamContent}\nendstream\nendobj\n`
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(encoder.encode(pdf).length);
    pdf += obj;
  }

  const xrefOffset = encoder.encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return encoder.encode(pdf);
}

export function downloadResumePdf(): void {
  const bytes = buildResumePdfBytes();
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const blob = new Blob([copy.buffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Mohana_Yaddanapudi_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

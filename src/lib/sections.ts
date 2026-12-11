export type Section = { type: string; title: string; menu?: string; [key: string]: any };

// âncora do menu gerada a partir do título: "próximos shows" -> "proximos-shows"
export function sectionId(section: Section): string {
  return section.title
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function paragraphs(text = ''): string[] {
  return text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
}

// Build-time content loader. Reads /content/*.json and /content/notes/*.md,
// validates them with zod and checks every cross-reference. Any broken
// reference throws, which fails `next build`.
import fs from "node:fs";
import path from "node:path";
import { z } from "zod";

const DIR = path.join(process.cwd(), "content");

const str = z.string().min(1);
const missing = z.array(str).optional();

const SiteSchema = z.object({
  name: str,
  positioning: str,
  status: str,
  lede: z.array(str),
  location: str,
  sections: z.array(z.object({ id: str, label: str, kicker: str })),
  nav: z.object({
    logo: z.object({ src: str, alt: z.string() }), // alt "" : the name is real text beside the mark
    links: z.array(z.object({ label: str, href: str })),
    commandButton: z.object({ label: str, kbd: str, kbdMac: str, noJsHref: str }),
    summaryButton: z.object({ label: str, noJsHref: str }),
    resumeButton: z.object({ label: str }),
  }),
  links: z.array(z.object({ id: str, label: str, display: str, href: z.url() })),
  email: z.email(),
  resume: z.object({ href: str, downloadName: str, label: str }),
  footer: z.object({ copyright: str, builtWith: str, backToTop: str }),
  missing,
});

const HeroSchema = z.object({
  id: str,
  sheet: str,
  status: str,
  heading: str,
  lede: z.array(str),
  ctas: z.array(z.object({ label: str, href: str, variant: z.enum(["primary", "outline"]), download: str.optional() })),
  proof: z.array(z.object({ text: str, href: str })).min(1),
  summaryLink: z.object({ label: str, hint: str, href: str }),
  inid: z.array(z.object({ code: z.string(), label: str, value: str })),
  preparedFor: z.object({ template: str, templateNoRole: str }),
  note: str.optional(),
});

const Fig1Schema = z.object({
  id: str,
  kicker: str,
  heading: str,
  intro: str,
  base: str,
  output: str,
  caption: str,
  bars: z.array(
    z.object({
      id: str,
      label: str,
      direction: z.enum(["+", "-"]),
      magnitude: z.enum(["large", "medium", "small"]),
      anchor: str,
      evidence: str,
    }),
  ),
  note: str.optional(),
  noteTarget: str.optional(),
});

const ProjectSchema = z.object({
  id: str,
  name: str,
  year: str,
  kind: str,
  problem: str.optional(),
  built: z.array(str),
  role: str.optional(),
  result: str.optional(),
  stack: z.array(str),
  links: z.array(z.object({ label: str, display: str, href: z.url() })),
  figures: z.array(z.object({ n: str, label: str })),
  differently: str.optional(),
  notYet: z.array(str).optional(),
  missing,
  note: str.optional(),
});

const ProjectsSchema = z.object({
  id: str,
  kicker: str,
  heading: str,
  intro: str,
  fieldLabels: z.object({ problem: str, built: str, role: str, result: str, stack: str, links: str, differently: str, notYet: str }),
  projects: z.array(ProjectSchema).min(1),
  excluded: z.array(z.object({ name: str, reason: str })),
});

const ExperienceSchema = z.object({
  id: str,
  kicker: str,
  heading: str,
  entries: z.array(
    z.object({
      id: str,
      title: str,
      org: str,
      location: str,
      date: str,
      duration: str,
      dateLine: str,
      bullets: z.array(str),
      scope: z.array(str),
      figures: z.array(z.object({ n: str, label: str })),
      stack: z.array(str),
      missing,
    }),
  ),
  education: z.object({
    id: str,
    kind: str,
    dateLine: str,
    school: str,
    degree: str,
    start: str,
    end: str,
    facts: z.array(z.object({ label: str, value: str })),
    timelineLabel: str,
    milestones: z.array(z.object({ ref: str, label: str })),
    startLabel: str,
    endLabel: str,
  }),
  note: str.optional(),
});

const ClaimsSchema = z.object({
  id: str,
  kicker: str,
  heading: str,
  intro: str,
  preamble: str,
  claims: z.array(z.object({ id: str, number: z.number().int(), dependsOn: z.number().int().nullable(), text: str, evidence: str, evidenceNote: str.optional() })),
  note: str.optional(),
});

const SkillsSchema = z.object({
  id: str,
  kicker: str,
  heading: str,
  intro: str,
  usedInLabel: str,
  certifiedLabel: str,
  courseLabel: str,
  groups: z.array(
    z.object({
      id: str,
      name: str,
      items: z
        .array(
          z.object({
            id: str,
            name: str,
            usedIn: z.array(str).min(1),
            relation: z.enum(["used", "certified", "course"]).default("used"),
            basis: str.optional(),
          }),
        )
        .min(1),
    }),
  ),
  cut: z.array(z.object({ name: str, reason: str })),
  note: str.optional(),
});

const HistorySchema = z.object({
  id: str,
  kicker: str,
  heading: str,
  intro: str,
  entries: z.array(
    z.object({
      id: str,
      date: str,
      kind: str,
      title: str,
      body: str,
      link: str.optional(),
      figure: z
        .object({ src: str, width: z.number().int(), height: z.number().int(), alt: str, caption: str })
        .optional(),
      missing,
    }),
  ),
  note: str.optional(),
});

const NinetySchema = z.object({
  id: str,
  kicker: str,
  heading: str,
  headingTemplate: str,
  intro: str,
  defaultVariant: z.enum(["fullstack", "ml"]),
  variantLabel: str,
  variantNames: z.object({ fullstack: str, ml: str }),
  roleMatch: z.object({ ml: z.array(str), fullstack: z.array(str) }),
  phases: z.array(
    z.object({
      id: str,
      range: str,
      title: z.object({ fullstack: str, ml: str }),
      plans: z.object({ fullstack: z.array(str), ml: z.array(str) }),
    }),
  ),
});

const AskSchema = z.object({
  id: str,
  kicker: str,
  heading: str,
  intro: str,
  label: str,
  placeholder: str,
  submit: str,
  evidenceLabel: str,
  relatedLabel: str,
  metaTemplate: str,
  noMatch: str,
  emailButton: str,
  emailSubject: str,
  emailBodyTemplate: str,
  noJs: str,
  suggestions: z.array(str),
});

const ContactSchema = z.object({
  id: str,
  kicker: str,
  heading: str,
  intro: z.array(str),
  email: z.email(),
  gmail: z.object({ label: str, href: z.url() }),
  form: z.object({
    fields: z.array(z.object({ name: str, label: str, required: z.boolean() })),
    submit: str,
    subjectTemplate: str,
    subjectFallback: str,
    bodyTemplate: str,
  }),
  links: z.array(str),
  resumeLabel: str,
});

const SummarySchema = z.object({
  id: str,
  heading: str,
  bullets: z.array(str).min(1).max(5),
  resumeButton: str,
  closeLabel: str,
});

const NoteSchema = z.object({
  slug: str,
  title: str,
  keywords: z.array(str).min(1),
  sources: z.array(str).min(1),
  body: str,
});

export type Note = z.infer<typeof NoteSchema>;

function readJson<T>(file: string, schema: z.ZodType<T>): T {
  const raw = JSON.parse(fs.readFileSync(path.join(DIR, file), "utf8"));
  const r = schema.safeParse(raw);
  if (!r.success) throw new Error(`content/${file} is invalid:\n${z.prettifyError(r.error)}`);
  return r.data;
}

// Tiny frontmatter parser for the note format: scalar `key: "value"` lines and
// `key:` followed by `  - item` lists. Nothing else is supported on purpose.
function parseNote(file: string): Note {
  const text = fs.readFileSync(path.join(DIR, "notes", file), "utf8").replace(/\r\n/g, "\n");
  const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`content/notes/${file}: missing frontmatter`);
  const data: Record<string, string | string[]> = {};
  let listKey: string | null = null;
  const unquote = (s: string) => s.trim().replace(/^"(.*)"$/, "$1").replace(/^'(.*)'$/, "$1");
  for (const line of m[1].split("\n")) {
    if (!line.trim()) continue;
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item) {
      if (!listKey) throw new Error(`content/notes/${file}: list item outside a list: ${line}`);
      (data[listKey] as string[]).push(unquote(item[1]));
      continue;
    }
    const kv = line.match(/^([A-Za-z][\w-]*):\s*(.*)$/);
    if (!kv) throw new Error(`content/notes/${file}: cannot parse line: ${line}`);
    if (kv[2] === "") {
      listKey = kv[1];
      data[listKey] = [];
    } else {
      listKey = null;
      data[kv[1]] = unquote(kv[2]);
    }
  }
  const r = NoteSchema.safeParse({ ...data, slug: file.replace(/\.md$/, ""), body: m[2].trim() });
  if (!r.success) throw new Error(`content/notes/${file} is invalid:\n${z.prettifyError(r.error)}`);
  return r.data;
}

function load() {
  const site = readJson("site.json", SiteSchema);
  const hero = readJson("hero.json", HeroSchema);
  const fig1 = readJson("fig1.json", Fig1Schema);
  const projects = readJson("projects.json", ProjectsSchema);
  const experience = readJson("experience.json", ExperienceSchema);
  const claims = readJson("claims.json", ClaimsSchema);
  const skills = readJson("skills.json", SkillsSchema);
  const history = readJson("history.json", HistorySchema);
  const ninety = readJson("ninety-days.json", NinetySchema);
  const ask = readJson("ask.json", AskSchema);
  const contact = readJson("contact.json", ContactSchema);
  const summary = readJson("summary.json", SummarySchema);
  const notes = fs
    .readdirSync(path.join(DIR, "notes"))
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map(parseNote);

  // Every id that is rendered as an element id on the page, with a human label
  // for "Evidence:" / "Used in" links.
  const sectionKicker = new Map(site.sections.map((s) => [s.id, s.kicker]));
  const targets = new Map<string, { label: string; section: string }>();
  const add = (id: string, label: string, section: string) => {
    if (targets.has(id)) throw new Error(`content: duplicate id "${id}"`);
    targets.set(id, { label, section });
  };
  for (const s of site.sections) add(s.id, s.label, s.id);
  add("contents", "Contents", "contents"); // footer table of contents (Footer.tsx)
  add("main", "Main content", "main"); // skip-link target (page.tsx)
  for (const p of projects.projects) add(p.id, p.name, "work");
  for (const e of experience.entries) add(e.id, e.org, "experience");
  add(experience.education.id, experience.education.degree, "experience");
  for (const c of claims.claims) add(c.id, `Claim ${c.number}`, "claims");
  for (const g of skills.groups) {
    add(g.id, g.name, "materials");
    for (const i of g.items) add(i.id, i.name, "materials");
  }
  for (const h of history.entries) add(h.id, h.title, "history");

  const errors: string[] = [];
  const check = (where: string, id: string) => {
    if (!targets.has(id)) errors.push(`${where} -> "${id}" does not exist`);
  };
  const checkHash = (where: string, href: string) => {
    if (href.startsWith("#")) check(where, href.slice(1));
  };

  // Section ids that the page must render match the content files.
  for (const [file, id] of [
    ["hero.json", hero.id], ["fig1.json", fig1.id], ["projects.json", projects.id], ["experience.json", experience.id],
    ["claims.json", claims.id], ["skills.json", skills.id], ["history.json", history.id], ["ninety-days.json", ninety.id],
    ["ask.json", ask.id], ["contact.json", contact.id], ["summary.json", summary.id],
  ] as const) check(`${file} id`, id);

  for (const l of site.nav.links) checkHash(`site.json nav "${l.label}"`, l.href);
  checkHash("site.json nav command", site.nav.commandButton.noJsHref);
  checkHash("site.json nav summary", site.nav.summaryButton.noJsHref);
  for (const c of hero.ctas) checkHash(`hero.json cta "${c.label}"`, c.href);
  checkHash("hero.json summaryLink", hero.summaryLink.href);
  for (const p of hero.proof) checkHash(`hero.json proof "${p.text}"`, p.href);
  for (const c of claims.claims) {
    check(`claims.json ${c.id} evidence`, c.evidence);
    if (c.dependsOn !== null && !claims.claims.some((o) => o.number === c.dependsOn)) errors.push(`claims.json ${c.id} depends on missing claim ${c.dependsOn}`);
  }
  for (const g of skills.groups) for (const i of g.items) for (const u of i.usedIn) check(`skills.json ${i.id} usedIn`, u);
  for (const b of fig1.bars) check(`fig1.json ${b.id} anchor`, b.anchor);
  if (fig1.noteTarget && !fig1.bars.some((b) => b.id === fig1.noteTarget)) errors.push(`fig1.json noteTarget -> "${fig1.noteTarget}" is not a bar`);
  for (const h of history.entries) if (h.link) check(`history.json ${h.id} link`, h.link);
  for (const m of experience.education.milestones) {
    if (!history.entries.some((h) => h.id === m.ref)) errors.push(`experience.json milestone -> "${m.ref}" is not a history entry`);
  }
  for (const n of notes) for (const s of n.sources) check(`notes/${n.slug}.md source`, s);
  for (const l of contact.links) if (!site.links.some((s) => s.id === l)) errors.push(`contact.json link -> "${l}" is not in site.json links`);
  if (contact.email !== site.email) errors.push("contact.json email differs from site.json email");

  if (errors.length) throw new Error(`Broken content cross-references:\n  ${errors.join("\n  ")}`);

  const targetLabel = (id: string) => {
    const t = targets.get(id);
    if (!t) throw new Error(`unknown target ${id}`);
    const k = sectionKicker.get(t.section) ?? "";
    return { kicker: k, label: t.label };
  };

  return { site, hero, fig1, projects, experience, claims, skills, history, ninety, ask, contact, summary, notes, targetLabel };
}

export const content = load();
export type Content = typeof content;

// Static Ask fallback: map each suggested question to a note. Exact title match
// first, then the note whose title + keywords share the most words with it.
const STOP = new Set(["a", "an", "the", "is", "are", "you", "your", "what", "how", "do", "does", "did", "was", "at", "in", "into", "of", "to", "fit", "can", "i", "my", "me"]);
const words = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w && !STOP.has(w));

export function noteForQuestion(q: string): Note {
  const exact = content.notes.find((n) => n.title.toLowerCase() === q.toLowerCase());
  if (exact) return exact;
  const qw = new Set(words(q));
  let best: Note | null = null;
  let bestScore = 0;
  for (const n of content.notes) {
    const nw = new Set([...words(n.title), ...n.keywords.flatMap(words)]);
    const score = [...qw].filter((w) => nw.has(w)).length;
    if (score > bestScore) { best = n; bestScore = score; }
  }
  if (!best) throw new Error(`ask.json suggestion "${q}" matches no note`);
  return best;
}

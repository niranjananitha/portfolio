// PersonalisationBanner: ?for=Company&role=Role (PATTERNS.md pattern 6).
// Values are sanitised and only ever written with textContent / .value.
import { $, $$, fill } from "./dom";

export const sanitise = (v: string | null) =>
  (v ?? "").replace(/[<>"`{}]/g, "").replace(/\s+/g, " ").trim().slice(0, 40).trim();

function pickVariant(role: string, match: Record<string, string[]>, fallback: string): string {
  const r = ` ${role.toLowerCase()} `;
  let best = fallback;
  let bestAt = Infinity;
  for (const [variant, keys] of Object.entries(match)) {
    for (const k of keys) {
      const re = new RegExp(`(^|[^a-z])${k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z]|$)`);
      const m = re.exec(r);
      if (m && m.index < bestAt) {
        bestAt = m.index;
        best = variant;
      }
    }
  }
  return best;
}

/** Show one plan variant in §7 and keep the switch buttons in step. */
function showVariant(sec: HTMLElement, variant: string) {
  for (const v of $$("[data-variant]", sec)) v.hidden = v.dataset.variant !== variant;
  for (const b of $$("[data-show-variant]", sec)) b.setAttribute("aria-pressed", String(b.dataset.showVariant === variant));
}

function initNinetySwitch() {
  for (const sec of $$("[data-for-hidden]")) {
    const sw = $("[data-variant-switch]", sec);
    if (!sw) continue;
    sw.hidden = false;
    sw.addEventListener("click", (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>("[data-show-variant]");
      if (b?.dataset.showVariant) showVariant(sec, b.dataset.showVariant);
    });
  }
}

export function initPersonal() {
  initNinetySwitch();
  const params = new URLSearchParams(location.search);
  const company = sanitise(params.get("for"));
  const role = sanitise(params.get("role"));
  if (!company) return;

  document.documentElement.classList.add("is-personal");

  const banner = $("[data-prepared]");
  const text = $("[data-prepared-text]");
  if (banner && text) {
    const d = banner.dataset;
    text.textContent = role ? fill(d.template ?? "", { company, role }) : fill(d.templateNoRole ?? "", { company });
    banner.hidden = false;
  }

  for (const sec of $$("[data-for-hidden]")) {
    const tpl = sec.dataset.headingTemplate;
    const h2 = $("h2", sec);
    if (tpl && h2) h2.textContent = fill(tpl, { company });
    let match: Record<string, string[]> = {};
    try {
      match = JSON.parse(sec.dataset.roleMatch ?? "{}");
    } catch {
      /* keep default */
    }
    const variant = role ? pickVariant(role, match, sec.dataset.defaultVariant ?? "") : (sec.dataset.defaultVariant ?? "");
    showVariant(sec, variant);
  }

  const setVal = (id: string, v: string) => {
    const el = document.getElementById(id) as HTMLInputElement | null;
    if (el && v && !el.value) el.value = v;
  };
  setVal("f-company", company);
  setVal("f-role", role);

  document.title = `Prepared for ${company} · ${document.title}`;
}

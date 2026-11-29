// Correspondence enhancements: "Copy email" (used by the command palette) with
// a status toast, and the compose form building a proper subject and body.
// Without JS the form still posts to mailto: with the fields in the body.
import { $, copyText, fill, mailto, toast } from "./dom";

export async function copyEmail(email: string) {
  toast((await copyText(email)) ? "Email copied" : email);
}

export function initContact() {
  const form = $<HTMLFormElement>("form[data-compose]");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = form.dataset;
    const v = (n: string) => ((form.elements.namedItem(n) as HTMLInputElement | null)?.value ?? "").trim();
    const vals = { company: v("company"), role: v("role"), name: v("name") };
    const message = v("message");
    const subject = vals.company && vals.role ? fill(d.subjectTemplate ?? "", vals) : (d.subjectFallback ?? "");
    let body: string;
    if (vals.company && vals.role && vals.name) body = fill(d.bodyTemplate ?? "", vals);
    else {
      const lines = [vals.company && `Company: ${vals.company}`, vals.role && `Role: ${vals.role}`, vals.name && `Name: ${vals.name}`].filter(Boolean);
      body = `Hi Niranjan,\n\n${lines.length ? lines.join("\n") + "\n\n" : ""}`;
    }
    location.href = mailto(d.email ?? "", subject, body + message);
  });
}

const months = "jan feb mar apr may jun jul aug sep oct nov dec".split(" ");
function dateIn(text: string) {
  const iso = text.match(/\b(20\d\d)-(\d\d?)-(\d\d?)\b/);
  const us = text.match(/\b(\d\d?)[\/-](\d\d?)[\/-](20\d\d)\b/);
  const written = text.match(
    /\b([A-Za-z]{3,9})\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(20\d\d)\b/i,
  );
  const [y, m, d] = iso
    ? iso.slice(1).map(Number)
    : us
      ? [+us[3], +us[1], +us[2]]
      : written
        ? [
            +written[3],
            months.indexOf(written[1].slice(0, 3).toLowerCase()) + 1,
            +written[2],
          ]
        : [0, 0, 0];
  const dt = new Date(Date.UTC(y, m - 1, d));
  return y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d
    ? dt.toISOString().slice(0, 10)
    : "";
}
const category = (s: string) =>
  [
    [
      /\b(ai|artificial intelligence|machine learning|ml|llm|generative ai)\b/i,
      "AI",
    ],
    [/data scien(ce|tist)/i, "Data Science"],
    [/business intelligence|\bbi\b|power bi/i, "BI"],
    [
      /financial (?:data )?analy|finance analy|fp&a|investment analy/i,
      "Financial Analytics",
    ],
    [/consult(ant|ing)/i, "Consulting"],
    [/strateg(y|ic|ist)/i, "Strategy"],
    [/analy(st|tics|sis)/i, "Analytics"],
  ].find(([pattern]) => (pattern as RegExp).test(s))?.[1] as string | undefined;

export function parsePosting(raw: string) {
  const description = raw.trim();
  const lines = description
    .replace(/\u00a0/g, " ")
    .split(/[\r\n]+|\s+[|•·]\s+/)
    .map((x) => x.trim().replace(/^[•●]\s*/, ""))
    .filter(Boolean);
  const head = lines.slice(0, 16);
  function field(pattern: string) {
    const re = new RegExp(
      "^(?:" + pattern + ")(?:\\s*[:–—-]\\s*|\\s+is\\s+|$)(.*)$",
      "i",
    );
    for (const [i, line] of lines.entries()) {
      const match = line.match(re);
      if (match) {
        const v = match[1] || lines[i + 1] || "";
        if (v.length <= 140 && !/^[\w ]+:/.test(v)) return v;
      }
    }
    return "";
  }
  const loc =
    /^([A-Za-zÀ-ÿ.' -]{2,45},\s*(?:[A-Z]{2}\b|California|Wisconsin|Illinois|New York|Texas|Florida|Washington|United States))/;
  const roleLine =
    /\b(analyst|analytics|consultant|consulting|scientist|engineer|developer|strategist|associate|specialist|manager|internship|intern|co-op|coordinator|researcher|designer|accountant|director|administrator|architect|advisor|programmer|data science|business intelligence)\b/i;
  const ignore =
    /^(?:about|apply|save|share|sign in|show |posted|promoted|full[ -]time|part[ -]time|remote|hybrid|on[ -]site|jobs?$|job description|job details|easy apply|back |new$|we |you |our |the ideal|requirements|responsibilities|deadline|benefits|salary|\d+|https?:|linkedin$|indeed$)/i;
  const candidate = (x: string) =>
    !!x &&
    x.length < 95 &&
    !ignore.test(x) &&
    !loc.test(x) &&
    !/:|\$|[!?]$/.test(x) &&
    !x.includes("logo for ");
  let company = field("company(?: name)?|employer|organization|hiring company");
  let title = field(
    "(?:job |position )?title|job position|position|role|job name",
  );
  const idx = head.findIndex((x) => candidate(x) && roleLine.test(x));
  if (!title && idx >= 0) title = head[idx];
  const banner = title.match(/^(.+?)\s+(?:–|—|-)\s+(.+)$/);
  if (banner && roleLine.test(banner[1]) && loc.test(banner[2]))
    title = banner[1];
  const joined = title.match(/^(.+?)\s+(?:at|@|–|—|-)\s+(.+)$/i);
  if (
    joined &&
    !company &&
    !loc.test(joined[2]) &&
    !/remote|hybrid|onsite|new grad|full.time|\d{4}/i.test(joined[2]) &&
    (/ at /i.test(title) || roleLine.test(joined[2]) || head.length === 1)
  ) {
    const swap = !roleLine.test(joined[1]);
    title = joined[swap ? 2 : 1];
    company = joined[swap ? 1 : 2];
  }
  if (!company && idx >= 0) {
    const logo = head
      .slice(0, idx)
      .find((x) => /^Company logo for,? /i.test(x));
    if (logo)
      company = logo.replace(/^Company logo for,? /i, "").replace(/\.$/, "");
    const neighbor = [head[idx - 1], head[idx + 1]].find(
      (x) =>
        candidate(x) &&
        !roleLine.test(x) &&
        x.length < 65 &&
        !/\b(applicants|connections|hours ago|days ago|employees|reviews|ago)\b/i.test(
          x,
        ),
    );
    company = company || neighbor || "";
  }
  company = company.replace(/\s+(?:logo|\d\.\d(?:\s*stars?)?)$/i, "");
  const location =
    field("(?:job |office )?locations?|city|based in") ||
    (banner && loc.test(banner[2]) ? banner[2] : "") ||
    head.find((x) => loc.test(x))?.match(loc)?.[1] ||
    "";
  const work =
    field(
      "work (?:model|mode|arrangement|setting|type)|workplace type|location type",
    ) || head.slice(0, 9).join(" ");
  const mode = /\bhybrid\b/i.test(work)
    ? "Hybrid"
    : /\bon[- ]?site\b|not remote|in.office/i.test(work)
      ? "Onsite"
      : /\bremote\b/i.test(work)
        ? "Remote"
        : "";
  const urls =
    description
      .match(/https?:\/\/[^\s<>"']+/gi)
      ?.map((x) => x.replace(/[.,;)\]]+$/, "")) || [];
  const url =
    urls.find(
      (x) =>
        /jobs?|careers?|apply|greenhouse|lever\.co|workday/i.test(x) &&
        !/privacy|benefits/i.test(x),
    ) ||
    (urls.length === 1 && !/linkedin\.com\/in\/|privacy/.test(urls[0])
      ? urls[0]
      : "");
  const pay = description
    .match(
      /(?:USD\s*|\$\s*)\d[\d,.]*(?:\s?[kK]\b)?(?:\s*(?:-|–|—|to)\s*(?:USD\s*|\$\s*)?\d[\d,.]*(?:\s?[kK]\b)?)?(?:\s*(?:\/|per |a )?\s*(?:hours?|hr|years?|yr|annually|annual|months?|mo)\b)?/i,
    )?.[0]
    ?.trim();
  function dated(pattern: RegExp) {
    const i = lines.findIndex((x) => pattern.test(x));
    return i < 0
      ? ""
      : dateIn(lines[i].split(pattern).pop() || "") ||
          (!/\d/.test(lines[i]) ? dateIn(lines[i + 1] || "") : "");
  }
  const contactText = field(
    "recruiter(?: name)?|hiring manager|contact(?: name)?",
  );
  const contact = contactText
    .split(/\s*[<(]|\s+[-–—]\s+|\s+at\s+|,|\s+\S+@/)[0]
    .trim();
  const info = (
    contactText +
    " " +
    field("(?:contact |recruiter )?e-?mail") +
    " " +
    lines.filter((x) => /recruiter|contact|hiring manager/i.test(x)).join(" ")
  ).match(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/i)?.[0];
  const result: Record<string, string> = { description };
  for (const [k, v] of Object.entries({
    company,
    title,
    location: location || (mode === "Remote" ? "Remote" : ""),
    mode,
    url,
    postedPay: pay,
    role: category(title),
    industry: field("industry"),
    contact: contact && !contact.includes("@") ? contact : "",
    info,
    deadline: dated(
      /application deadline|deadline|apply (?:by|before)|applications? (?:close[s]?|due)|closing date|posting end date/i,
    ),
    start: dated(/start date|starts? (?:on|in)|anticipated start/i),
    applied: dated(
      /applied (?:on|date)|date applied|application submitted on/i,
    ),
  }))
    if (v) result[k] = v;
  if (result.applied) result.status = "Applied";
  return result;
}

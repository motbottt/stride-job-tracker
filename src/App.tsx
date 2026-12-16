import React from "react";
import {
  Analytics,
  Goals,
  Compare,
  Studio,
  Files,
  calendar,
  ghost,
  progress,
} from "./features";
import {
  ChartColumn,
  Columns3,
  Star,
  PenLine,
  Wallet,
  Check,
  ExternalLink,
} from "lucide-react";
import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  Users,
  CalendarDays,
  Plus,
  Search,
  ChevronDown,
  ChevronRight,
  X,
  MessagesSquare,
  Trophy,
  Clock3,
  Mail,
  ClipboardList,
  Sun,
  Moon,
  Target,
} from "lucide-react";
import { parsePosting } from "./posting";
import { ClipboardPaste, PencilLine } from "lucide-react";
const roles = [
    "Analytics",
    "BI",
    "Strategy",
    "Consulting",
    "Financial Analytics",
    "Data Science",
    "AI",
    "Other",
  ],
  statuses = [
    "Saved",
    "Applied",
    "Screening",
    "Interview",
    "Offer",
    "Rejected",
    "Withdrawn",
    "Accepted",
  ];
type Job = Record<string, string>;
const day = (n = 0) => {
  let d = new Date();
  d.setDate(d.getDate() + n);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
};
const date = (d: string) =>
  d
    ? new Date(d + "T12:00").toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        ...(d.slice(0, 4) != day().slice(0, 4) ? { year: "numeric" } : {}),
      })
    : "—";
const sample = () =>
  [
    [
      "Stripe",
      "Data Analyst",
      "Analytics",
      "San Francisco, CA",
      "Interview",
      "Prepare for technical interview",
      "0",
      "Technical",
    ],
    [
      "Spotify",
      "Business Intelligence Analyst",
      "BI",
      "New York, NY",
      "Applied",
      "Follow up with recruiter",
      "1",
    ],
    [
      "Deloitte",
      "Strategy Analyst",
      "Strategy",
      "Chicago, IL",
      "Screening",
      "Recruiter phone screen",
      "2",
      "Phone screen",
    ],
    [
      "Airbnb",
      "Data Scientist",
      "Data Science",
      "Remote",
      "Saved",
      "Submit application",
      "3",
    ],
    [
      "Google",
      "Financial Analyst",
      "Financial Analytics",
      "Los Angeles, CA",
      "Applied",
      "Check application status",
      "5",
    ],
    [
      "Microsoft",
      "AI Solutions Analyst",
      "AI",
      "Seattle, WA",
      "Interview",
      "Prepare case study",
      "6",
      "Final",
    ],
    [
      "Accenture",
      "Business Consultant",
      "Consulting",
      "Chicago, IL",
      "Applied",
      "Follow up by email",
      "7",
    ],
    [
      "Adobe",
      "Product Analyst",
      "Analytics",
      "Remote",
      "Offer",
      "Review offer",
      "9",
    ],
    [
      "Netflix",
      "BI Analyst",
      "BI",
      "Los Angeles, CA",
      "Applied",
      "Check portal",
      "12",
    ],
  ].map(
    ([company, title, role, location, status, action, n, stage], i) =>
      ({
        company,
        title,
        role,
        location,
        status,
        action,
        stage: stage || "",
        id: String(i),
        salary: "80000",
        start: "2027-06-01",
        contact: ["Alex Lee", "Jamie Chen", "Taylor Kim"][i] || "",
        applied: i === 3 ? "" : day(-i - 4),
        [i === 3 ? "deadline" : i === 1 || i === 6 ? "follow" : "due"]: day(+n),
      }) as Job,
  );
const norm = (s = "") => s.toLowerCase().replace(/[^a-z0-9]/g, "");
function link(s = "") {
  try {
    let u = new URL(s);
    return (
      u.hostname.replace(/^www\./, "") +
      u.pathname.replace(/\/$/, "") +
      (u.searchParams.get("gh_jid") ||
        u.searchParams.get("jk") ||
        u.searchParams.get("id") ||
        "")
    );
  } catch {
    return "";
  }
}
function Logo({ name }: { name: string }) {
  return (
    <span className={"logo " + name.split(" ")[0].replace(/[^a-z]/gi, "")}>
      {name === "Spotify" ? (
        <svg viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="16" fill="#1ed760" />
          {[11, 16, 21].map((y, i) => (
            <path
              key={y}
              d={"M" + (6 + i) + " " + y + " q10 -3 " + (20 - i * 2) + " 2"}
              stroke="black"
              strokeWidth={3 - i * 0.45}
              fill="none"
              strokeLinecap="round"
            />
          ))}
        </svg>
      ) : name === "Deloitte" ? (
        <>
          D<i>.</i>
        </>
      ) : name === "Airbnb" ? (
        <svg viewBox="0 0 32 32">
          <path
            d="M16 24C-1 38 8 15 13 6Q16 1 19 6C24 15 33 38 16 24C4 10 28 10 16 24Z"
            stroke="white"
            fill="none"
            strokeWidth="2"
          />
        </svg>
      ) : name === "Stripe" ? (
        "s"
      ) : (
        name[0]?.toUpperCase()
      )}
    </span>
  );
}
export default function Page() {
  const [entry, setEntry] = useState<"paste" | "manual" | "review">("paste");
  const [posting, setPosting] = useState("");
  const [detected, setDetected] = useState<string[]>([]);
  const defaults = {
    status: "Saved",
    role: "Analytics",
    salary: "80000",
    start: "2027-06-01",
  };
  function fillPosting() {
    if (!posting.trim()) return;
    const values = parsePosting(posting);
    setDetected(Object.keys(values).filter((x) => x !== "description"));
    E({ ...defaults, ...edit, role: values.role || "Other", ...values });
    setEntry("review");
  }

  const [, tick] = useState(0);
  useEffect(() => {
    const handle = setInterval(() => tick((x) => x + 1), 60000);
    return () => clearInterval(handle);
  }, []);
  const [board, H] = useState(false),
    [mode, L] = useState(""),
    [city, C] = useState(""),
    [priority, Y] = useState(""),
    [star, V] = useState(false),
    [initial, I] = useState<Job | null>(null);
  const [prefs, Z] = useState({ goal: 10, silence: 21, reminder: 7 });
  useEffect(() => {
    if (localStorage.stridePrefs) Z(JSON.parse(localStorage.stridePrefs));
  }, []);
  const [light, setLight] = useState(false);
  useEffect(() => {
    setLight(localStorage.strideTheme === "light");
  }, []);
  const [jobs, J] = useState<Job[]>([]),
    [demo, D] = useState(false),
    [ready, R] = useState(false),
    [page, P] = useState(0),
    [q, Q] = useState(""),
    [role, F] = useState(""),
    [status, S] = useState(""),
    [edit, E] = useState<Job | null>(null),
    [busy, B] = useState(false),
    [error, A] = useState("");
  useEffect(() => {
    Promise.resolve()
      .then(() => JSON.parse(localStorage.strideJobs || "[]") as Job[])
      .then((list: Job[]) => {
        let show = !list.length && !localStorage.started;
        D(show);
        J(show ? sample() : list);
        R(true);
      })
      .catch(() => A("Could not load applications. Refresh to retry."));
  }, []);
  function go(p: number, s = "") {
    I(null);
    P(p);
    L("");
    C("");
    Y("");
    V(false);
    Q("");
    S(s);
    F("");
  }
  function clear() {
    localStorage.started = "yes";
    D(false);
    J([]);
    go(0);
  }
  async function save(j: Job, remove = false, stay = false) {
    if (busy) return;
    if (!ready) return alert("Wait for your data to load.");
    if (!remove) {
      if (!j.company?.trim() || !j.title?.trim())
        return alert("Enter a company and position.");
      if (isIntern(j)) return alert("Internships and co-ops are excluded.");
      if (
        !stay &&
        duplicate(j, jobs) &&
        !confirm("Possible duplicate at " + j.company + ". Save separately?")
      )
        return;
      if (
        j.status === "Applied" &&
        !j.follow &&
        !j.followDone &&
        !jobs.find((v) => v.id === j.id && v.status === "Applied")
      )
        j = {
          ...j,
          follow: new Date(
            Date.parse(j.applied || day()) + prefs.reminder * 86400000,
          )
            .toISOString()
            .slice(0, 10),
        };
      j = progress({ ...j, updated: new Date().toISOString() });
    }

    B(true);
    try {
      if (!demo || !j.id) {
        const list: Job[] = JSON.parse(localStorage.strideJobs || "[]");
        const next = list.filter((item) => item.id !== j.id);
        if (!remove) next.unshift({ ...j, id: j.id || crypto.randomUUID() });
        localStorage.strideJobs = JSON.stringify(next);
        localStorage.started = "yes";
        D(false);
        J(next);
        if (!stay) go(1);
      } else
        J(jobs.flatMap((x) => (x.id === j.id ? (remove ? [] : [j]) : [x])));
      E(null);
    } catch {
      alert("Could not confirm this change. Refresh to check your records.");
    } finally {
      B(false);
    }
  }
  const active = (j: Job) => statuses.slice(1, 5).includes(j.status);
  const rows = jobs
    .filter(
      (j) =>
        (!mode || j.mode === mode) &&
        (!city || j.location?.toLowerCase().includes(city.toLowerCase())) &&
        (!priority || j.priority === priority) &&
        (!star || j.bookmark === "Yes") &&
        (!role || j.role === role) &&
        (!status ||
          (status === "Active"
            ? active(j)
            : status === "Ghosted"
              ? ghost(j, prefs.silence)
              : status === j.status)) &&
        Object.values(j).join(" ").toLowerCase().includes(q.toLowerCase()),
    )
    .sort((a, b) => (b.updated || "").localeCompare(a.updated || ""));
  const events = (list: Job[]) =>
    list
      .flatMap((j) =>
        statuses.indexOf(j.status) > 4
          ? []
          : ["due", "follow", "deadline", "undated"]
              .filter((k) =>
                k === "undated"
                  ? j.action &&
                    !j.due &&
                    !j.follow &&
                    !(j.deadline && j.status === "Saved")
                  : j[k] && (k !== "deadline" || j.status === "Saved"),
              )
              .map((k) => ({
                j,
                k,
                d: j[k] || "9999-12-31",
                label:
                  k === "deadline"
                    ? j.action && !j.due
                      ? j.action
                      : "Application deadline"
                    : k === "follow"
                      ? j.action && !j.due
                        ? j.action
                        : "Follow up" + (j.contact ? " with " + j.contact : "")
                      : j.action || "Review application",
              })),
      )
      .sort((a, b) => a.d.localeCompare(b.d));
  const tasks = events(page === 2 ? rows : jobs),
    counts = [
      jobs.filter(active).length,
      jobs.filter((j) => j.status === "Interview").length,
      tasks.filter((t) => t.k === "follow").length,
      jobs.filter((j) => j.status === "Offer").length,
    ];
  function duplicate(item: Job, list: Job[]) {
    return list.find(
      (j) =>
        j.id !== item.id &&
        ((norm(j.company) === norm(item.company) &&
          norm(j.title) === norm(item.title)) ||
          (link(item.url) && link(item.url) === link(j.url))),
    );
  }
  function isIntern(j: Job) {
    return (
      /^(?:(?:employment|job|position) type\s*:\s*)?(?:internship|co[- ]?op)\s*$/im.test(
        j.description || "",
      ) ||
      /\b(interns?|internships?|co[- ]?op|placement student)\b/i.test(
        [j.title, j.url].join(" ").replace(/_/g, " "),
      )
    );
  }
  const dup = edit && (!demo || edit.id) ? duplicate(edit, jobs) : undefined;
  const intern = edit && isIntern(edit);
  async function importRows(data: Job[]) {
    let accepted: Job[] = [];
    for (let row of data) {
      if (
        !row.company ||
        !row.title ||
        isIntern(row) ||
        duplicate(row, [...(demo ? [] : jobs), ...accepted])
      )
        continue;
      if (
        [
          "start",
          "deadline",
          "applied",
          "response",
          "follow",
          "due",
          "last",
        ].some(
          (k) =>
            row[k] &&
            (!/^\d{4}-\d{2}-\d{2}$/.test(row[k]) ||
              !Number.isFinite(Date.parse(row[k]))),
        )
      )
        continue;
      accepted.push({
        ...row,
        id: crypto.randomUUID(),
        status: statuses.includes(row.status) ? row.status : "Saved",
        role: roles.includes(row.role) ? row.role : "Other",
        updated: new Date().toISOString(),
      });
    }
    if (!accepted.length)
      return alert("No new valid full-time postings found.");
    if (
      !confirm(
        "Import " +
          accepted.length +
          " applications? Skipping " +
          (data.length - accepted.length) +
          " duplicates, internships or invalid rows.",
      )
    )
      return;
    B(true);
    try {
      localStorage.strideJobs = JSON.stringify([
        ...(demo ? [] : jobs),
        ...accepted,
      ]);
      localStorage.started = "yes";
      D(false);
      J([...(demo ? [] : jobs), ...accepted]);
      go(1);
    } catch {
      alert("Import interrupted. Refresh before retrying to see saved rows.");
    } finally {
      B(false);
    }
  }
  function field(key: string, label: string, type = "text", opts?: string[]) {
    const props = {
      value: edit?.[key] || "",
      onChange: (e: any) => E({ ...edit, [key]: e.target.value }),
      required: ["company", "title"].includes(key),
    };
    return (
      <label
        key={key}
        className={
          !edit?.id && entry === "review" && detected.includes(key)
            ? "detected"
            : ""
        }
      >
        {label}
        {opts ? (
          <select {...props}>
            {opts.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        ) : type === "area" ? (
          <textarea {...props} />
        ) : (
          <input
            {...props}
            type={type}
            pattern={type === "url" ? "https?://.+" : undefined}
          />
        )}
      </label>
    );
  }
  const filters = (
    <>
      <div className="filters">
        <div className="search">
          <Search />
          <input
            placeholder={
              page === 3 ? "Search contacts..." : "Search applications..."
            }
            value={q}
            onChange={(e) => Q(e.target.value)}
          />
        </div>
        {[roles, ["Active", "Ghosted", ...statuses]].map((arr, i) => (
          <div className="select" key={i}>
            <select
              aria-label={i ? "Status" : "Role"}
              value={i ? status : role}
              onChange={(e) => (i ? S : F)(e.target.value)}
            >
              <option value="">{i ? "All statuses" : "All roles"}</option>
              {arr.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
            <ChevronDown />
          </div>
        ))}
      </div>
      {page > 0 && (
        <div className="extra">
          <select
            aria-label="Work mode"
            value={mode}
            onChange={(e) => L(e.target.value)}
          >
            <option value="">All work modes</option>
            {["Remote", "Hybrid", "Onsite"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          <input
            placeholder="Location"
            list="cities"
            value={city}
            onChange={(e) => C(e.target.value)}
          />
          <datalist id="cities">
            {["Los Angeles", "Orange County", "Chicago", "Madison"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </datalist>
          <select
            aria-label="Priority"
            value={priority}
            onChange={(e) => Y(e.target.value)}
          >
            <option value="">All priorities</option>
            {["High", "Medium", "Low"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          <button className={star ? "chosen" : ""} onClick={() => V(!star)}>
            <Star />
            Bookmarks
          </button>
        </div>
      )}
    </>
  );
  return (
    <div className={light ? "site light" : "site dark"}>
      <header>
        <div className="wrap bar">
          <strong>
            <b className="mark">
              <i />
              <i />
              <i />
            </b>
            Stride
          </strong>
          <nav>
            {[
              "Dashboard",
              "Applications",
              "Schedule",
              "Contacts",
              "Insights",
              "Studio",
              "Offers",
            ].map((x, i) => {
              let Icon = [
                LayoutDashboard,
                BriefcaseBusiness,
                CalendarDays,
                Users,
                ChartColumn,
                PenLine,
                Wallet,
              ][i];
              return (
                <button
                  className={page === i ? "selected" : ""}
                  key={x}
                  onClick={() => go(i)}
                >
                  <Icon />
                  {x}
                </button>
              );
            })}
          </nav>
          <button
            className="theme"
            aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
            title={light ? "Switch to dark mode" : "Switch to light mode"}
            onClick={() => {
              localStorage.strideTheme = light ? "dark" : "light";
              setLight(!light);
            }}
          >
            {light ? <Moon /> : <Sun />}
          </button>
          <span className="avatar">Me</span>
        </div>
      </header>
      <main className="wrap">
        <div className="head">
          <div>
            <h1>
              {
                [
                  "Job search overview",
                  "Applications",
                  "Schedule",
                  "Contacts",
                  "Insights",
                  "Studio",
                  "Offers",
                ][page]
              }
            </h1>
            <div className="muted">
              <Target />
              Full-time <span>·</span> Target start June 1, 2027
            </div>
          </div>
          <button
            className="primary"
            disabled={!ready}
            onClick={() => {
              setPosting("");
              setDetected([]);
              setEntry("paste");
              E(defaults);
            }}
          >
            <Plus />
            Add application
          </button>
        </div>
        {error}
        {!page && (
          <section>
            {["Active applications", "Interviews", "Follow-ups", "Offers"].map(
              (x, i) => {
                let Icon = [BriefcaseBusiness, MessagesSquare, Clock3, Trophy][
                  i
                ];
                return (
                  <button
                    key={x}
                    className={"card c" + i}
                    onClick={() =>
                      go(
                        i === 2 ? 2 : 1,
                        ["Active", "Interview", "", "Offer"][i],
                      )
                    }
                  >
                    <div>
                      {x}
                      <b>{counts[i]}</b>
                    </div>
                    <span>
                      <Icon />
                    </span>
                  </button>
                );
              },
            )}
          </section>
        )}
        {demo && (
          <div className="demo">
            Sample data · Adding your first application clears these examples.
            <button onClick={clear}>Clear samples</button>
          </div>
        )}
        {!page && (
          <Goals
            jobs={jobs}
            events={tasks}
            prefs={prefs}
            change={(v: typeof prefs) => {
              Z(v);
              localStorage.stridePrefs = JSON.stringify(v);
            }}
            go={go}
            edit={E}
          />
        )}
        {page === 4 && <Analytics jobs={jobs} edit={E} />}
        {page === 5 && (
          <Studio
            jobs={jobs}
            demo={demo}
            initial={initial}
            save={save}
            busy={busy}
            roles={roles}
          />
        )}
        {page === 6 && <Compare jobs={jobs} edit={E} />}
        {page === 1 && (
          <article className="panel">
            <div className="line">
              <button onClick={() => H(!board)}>
                <Columns3 />
                {board ? "List view" : "Board view"}
              </button>
              <Files jobs={jobs} importRows={importRows} />
            </div>
          </article>
        )}
        {page < 4 && (
          <div className={!page ? "grid" : ""}>
            {page !== 2 && (
              <article>
                <div className="top">
                  <h2>{page === 3 ? "Contacts" : "Applications"}</h2>
                  {!page && (
                    <button onClick={() => go(1)}>
                      View all <ChevronRight />
                    </button>
                  )}
                </div>
                {filters}
                {board && page === 1 ? (
                  <div className="board">
                    {statuses.map((st) => (
                      <div
                        key={st}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          let j = rows.find(
                            (x) =>
                              x.id === e.dataTransfer.getData("text/plain"),
                          );
                          if (j && st !== j.status)
                            save({ ...j, status: st }, false, true);
                        }}
                      >
                        <h3>
                          {st} · {rows.filter((j) => j.status === st).length}
                        </h3>
                        {rows
                          .filter((j) => j.status === st)
                          .map((j) => (
                            <article
                              key={j.id}
                              draggable
                              onDragStart={(e) =>
                                e.dataTransfer.setData("text/plain", j.id)
                              }
                            >
                              <button onClick={() => E(j)}>
                                {j.company} · {j.title}
                              </button>
                              <small>
                                {j.priority} {j.location}
                              </small>
                              <select
                                aria-label={"Move " + j.company}
                                value={j.status}
                                disabled={busy}
                                onChange={(e) =>
                                  save(
                                    { ...j, status: e.target.value },
                                    false,
                                    true,
                                  )
                                }
                              >
                                {statuses.map((x) => (
                                  <option key={x}>{x}</option>
                                ))}
                              </select>
                            </article>
                          ))}
                      </div>
                    ))}
                  </div>
                ) : (
                  rows
                    .filter((j) => page !== 3 || j.contact)
                    .map((j) => (
                      <button className="row" key={j.id} onClick={() => E(j)}>
                        <Logo name={j.company} />
                        <div>
                          <b>
                            {j.bookmark === "Yes" ? "★ " : ""}
                            {page === 3 ? j.contact : j.title}
                          </b>
                          <small>
                            {j.company}{" "}
                            {ghost(j, prefs.silence)
                              ? " · Possibly ghosted"
                              : ""}{" "}
                            {j.priority === "High" ? " · High priority" : ""}{" "}
                            {page === 3
                              ? " · " +
                                j.title +
                                " · " +
                                (j.referral || "No referral")
                              : ""}
                          </small>
                        </div>
                        <span className="loc">
                          {page === 3 ? j.info || "—" : j.location || "—"}
                        </span>
                        <span className={"pill p" + statuses.indexOf(j.status)}>
                          {j.status}
                        </span>
                        <ChevronRight />
                      </button>
                    ))
                )}
                {!rows.some((j) => page !== 3 || j.contact) && (
                  <p>
                    {!ready
                      ? "Loading…"
                      : jobs.length
                        ? "No matching records."
                        : page === 3
                          ? "Add a contact inside an application."
                          : "Add your first application to start tracking."}
                  </p>
                )}
              </article>
            )}
            {(page === 0 || page === 2) && (
              <article>
                <div className="top">
                  <h2>Next actions</h2>
                  {page === 2 && (
                    <button onClick={() => calendar(tasks)}>
                      Export calendar (.ics)
                    </button>
                  )}
                  {!page && (
                    <button aria-label="Open schedule" onClick={() => go(2)}>
                      <CalendarDays />
                    </button>
                  )}
                </div>
                {page === 2 && (
                  <>
                    <small style={{ display: "block", margin: "0 22px 15px" }}>
                      Newly applied roles get a follow-up after {prefs.reminder}{" "}
                      days unless you set one. Check off completed tasks. Update
                      status to clear a deadline. Calendar export is a one-time
                      snapshot.
                    </small>
                    {filters}
                  </>
                )}
                {tasks
                  .slice(0, page ? undefined : 5)
                  .map(({ j, k, d, label }) => {
                    let Icon =
                      k === "follow"
                        ? Mail
                        : k === "deadline"
                          ? Clock3
                          : ClipboardList;
                    return (
                      <div key={j.id + k} className="todo">
                        {page === 2 && k !== "deadline" && (
                          <button
                            title="Complete action"
                            aria-label={"Complete " + label}
                            disabled={busy}
                            onClick={() =>
                              save(
                                {
                                  ...j,
                                  [k]: "",
                                  action:
                                    k === "follow" && j.due ? j.action : "",
                                  followDone:
                                    k === "follow" ? "yes" : j.followDone,
                                  last: k === "follow" ? day() : j.last,
                                },
                                false,
                                true,
                              )
                            }
                          >
                            <Check />
                          </button>
                        )}
                        <button className={"task " + k} onClick={() => E(j)}>
                          <span>
                            <Icon />
                          </span>
                          <div>
                            <b>{label}</b>
                            <small>
                              {j.company} ·{" "}
                              {k === "follow"
                                ? "Follow-up"
                                : k === "deadline"
                                  ? "Deadline"
                                  : j.stage || j.status}
                            </small>
                          </div>
                          <em className={d <= day() ? "hot" : ""}>
                            {k === "undated"
                              ? "Unscheduled"
                              : d === day()
                                ? "Today"
                                : d === day(1)
                                  ? "Tomorrow"
                                  : date(d)}
                          </em>
                        </button>
                      </div>
                    );
                  })}
                {!tasks.length && (
                  <p>
                    No upcoming actions. Set a follow-up, deadline or action
                    date in an application.
                  </p>
                )}
                {!page && (
                  <button className="all" onClick={() => go(2)}>
                    View schedule <ChevronRight />
                  </button>
                )}
              </article>
            )}
          </div>
        )}
      </main>
      {edit && (
        <div
          className="overlay"
          onKeyDown={(e) => {
            if (e.key === "Escape" && !busy) E(null);
          }}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!edit.id && entry === "paste") {
                fillPosting();
                return;
              }
              if (!edit.company?.trim() || !edit.title.trim())
                return alert("Enter a company and position");
              save({
                ...edit,
                company: edit.company.trim(),
                title: edit.title.trim(),
                updated: new Date().toISOString(),
              });
            }}
          >
            <div className="top">
              <h2>
                {edit.id
                  ? demo
                    ? "Edit sample"
                    : "Edit application"
                  : "Add application"}
              </h2>
              <button
                type="button"
                aria-label="Close"
                disabled={busy}
                onClick={() => E(null)}
              >
                <X />
              </button>
            </div>
            {!edit.id && entry !== "review" && (
              <div className="entryTabs">
                <button
                  type="button"
                  aria-pressed={entry === "paste"}
                  onClick={() => setEntry("paste")}
                >
                  <ClipboardPaste />
                  Paste job posting
                </button>
                <button
                  type="button"
                  aria-pressed={entry === "manual"}
                  onClick={() => setEntry("manual")}
                >
                  <PencilLine />
                  Enter manually
                </button>
              </div>
            )}
            {!edit.id && entry === "paste" ? (
              <div className="quickEntry">
                <label>
                  Job posting text
                  <textarea
                    autoFocus
                    value={posting}
                    onChange={(e) => setPosting(e.target.value)}
                    placeholder={
                      "Paste the full listing, including the company and title.\n\nExample\nData Analyst\nAcme Corp\nChicago, IL · Hybrid\n$75,000 – $90,000 per year\nApply by May 15, 2027"
                    }
                  />
                </label>
                <small>
                  Include the job link if available. Stride reads the text in
                  your browser and keeps it in the job description for Studio.
                </small>
                <button
                  className="primary"
                  type="submit"
                  disabled={!posting.trim()}
                >
                  Autofill & review
                </button>
              </div>
            ) : (
              <>
                <div className="fields">
                  {!edit.id && entry === "review" && (
                    <div className="reviewNote">
                      <div className="line">
                        <b>
                          {detected.length
                            ? detected.length + " fields detected"
                            : "Posting saved in this draft"}
                        </b>
                        <button
                          type="button"
                          onClick={() => {
                            setPosting(edit.description || "");
                            setEntry("paste");
                          }}
                        >
                          Edit pasted text
                        </button>
                      </div>
                      <small>
                        Check the highlighted fields and fill in any gaps. Your
                        salary target
                        {!detected.includes("start")
                          ? " and target start date"
                          : ""}{" "}
                        {detected.includes("start") ? "is" : "are"} preset.
                      </small>
                    </div>
                  )}
                  {field("company", "Company *")}
                  {field("title", "Position *")}
                  {field("url", "Posting URL", "url")}
                  {field("location", "Location")}
                  {(intern || dup) && (
                    <aside>
                      {intern
                        ? "Internship or co-op detected. Only full-time roles can be saved."
                        : "Possible duplicate · " +
                          dup?.company +
                          " · " +
                          dup?.title +
                          " (" +
                          dup?.status +
                          ")"}
                    </aside>
                  )}
                  {field("role", "Role category", "", roles)}
                  {field("status", "Status", "", statuses)}
                  {field("postedPay", "Posted pay or range")}
                  {field("salary", "Expected salary ($/year)")}
                  {field("start", "Start date", "date")}
                  {field("deadline", "Application deadline", "date")}
                  {field("applied", "Applied on", "date")}
                  {field("contact", "Contact name")}
                  {field("info", "Email / phone")}
                  {field("stage", "Interview stage")}
                  {field("follow", "Follow-up date", "date")}
                  {field("action", "Next action")}
                  {field("due", "Action / interview date", "date")}
                  {field("industry", "Industry")}
                  {field("mode", "Work mode", "", [
                    "",
                    "Remote",
                    "Hybrid",
                    "Onsite",
                  ])}
                  {field("priority", "Priority", "", [
                    "",
                    "High",
                    "Medium",
                    "Low",
                  ])}
                  {field("bookmark", "Bookmark", "", ["No", "Yes"])}
                  {field("response", "First response", "date")}
                  {field("last", "Last contact", "date")}
                  {field("linkedin", "LinkedIn URL", "url")}
                  {field("referral", "Referral", "", [
                    "",
                    "Requested",
                    "Referred",
                    "Declined",
                  ])}
                  <button
                    type="button"
                    onClick={() =>
                      E({
                        ...edit,
                        follow: new Date(
                          Date.parse(edit.last || edit.applied || day()) +
                            prefs.reminder * 86400000,
                        )
                          .toISOString()
                          .slice(0, 10),
                      })
                    }
                  >
                    Set follow-up +{prefs.reminder} days
                  </button>
                  {edit.linkedin && /^https?:\/\//.test(edit.linkedin) && (
                    <a href={edit.linkedin} target="_blank" rel="noreferrer">
                      Open LinkedIn
                    </a>
                  )}
                  {field("network", "Conversation notes", "area")}
                  {field("offerSalary", "Offered base ($)", "number")}
                  {field("cost", "Monthly living costs ($)", "number")}
                  {field("version", "Resume version")}
                  {field("letterVersion", "Letter version")}
                  {field("description", "Job description", "area")}
                  {field("notes", "Notes", "area")}
                  {edit.url && /^https?:\/\//.test(edit.url) && (
                    <a href={edit.url} target="_blank" rel="noreferrer">
                      Open job posting
                    </a>
                  )}
                </div>
                <footer>
                  {(!demo || !edit.id) && (
                    <button
                      type="button"
                      className="studioLink"
                      disabled={!!intern || busy}
                      onClick={() => {
                        go(5);
                        I(edit);
                        E(null);
                      }}
                    >
                      Open Studio
                    </button>
                  )}
                  {edit.id && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() =>
                        confirm("Delete this application?") && save(edit, true)
                      }
                    >
                      Delete
                    </button>
                  )}
                  <button className="primary" disabled={busy || !!intern}>
                    {busy
                      ? "Saving…"
                      : edit.id
                        ? "Save changes"
                        : "Save application"}
                  </button>
                </footer>
              </>
            )}
          </form>
        </div>
      )}
    </div>
  );
}

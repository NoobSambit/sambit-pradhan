"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
  type ReactNode,
} from "react";
import {
  LuSearch,
  LuMenu,
  LuX,
  LuCheck,
  LuCopy,
  LuMoon,
  LuSun,
} from "react-icons/lu";
import styles from "./Portfolio.module.css";

const time = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

export function Clock() {
  const [now, setNow] = useState("--:-- --");
  useEffect(() => {
    const tick = () => setNow(time.format(new Date()));
    tick();
    const interval = window.setInterval(tick, 10000);
    return () => window.clearInterval(interval);
  }, []);
  return <time>{now} IST</time>;
}

const Theme = createContext({
  light: null as boolean | null,
  toggle: () => {},
});
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [light, setLight] = useState<boolean | null>(null);
  useEffect(() => {
    try {
      setLight(localStorage.getItem("minimal-theme") === "light");
    } catch {
      setLight(false);
    }
  }, []);

  function toggle() {
    setLight(!light);
    try {
      localStorage.setItem("minimal-theme", light ? "dark" : "light");
    } catch {
      // Still switch for this visit.
    }
  }

  return <Theme.Provider value={{ light, toggle }}>{children}</Theme.Provider>;
}

export function useTheme() {
  return useContext(Theme);
}

export function ThemeSwitch() {
  const { light, toggle } = useTheme();
  return (
    <button
      type="button"
      className={styles.theme}
      onClick={toggle}
      aria-label="Light mode"
      aria-pressed={!!light}
      title={light ? "Dark mode" : "Light mode"}
    >
      {light ? <LuMoon aria-hidden="true" /> : <LuSun aria-hidden="true" />}
    </button>
  );
}

export function CopyEmail({ address }: { address: string }) {
  const [feedback, setFeedback] = useState("");
  useEffect(() => {
    if (!feedback) return;
    const timeout = window.setTimeout(() => setFeedback(""), 2600);
    return () => window.clearTimeout(timeout);
  }, [feedback]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setFeedback("Copied");
    } catch {
      setFeedback(address);
    }
  }

  return (
    <button
      type="button"
      className={styles.copy}
      onClick={copy}
      aria-label="Copy email address"
      title="Copy email address"
    >
      {feedback === "Copied" ? (
        <LuCheck aria-hidden="true" />
      ) : (
        <LuCopy aria-hidden="true" />
      )}
      <span role="status">{feedback}</span>
    </button>
  );
}

const menu = [
  ["top", "Home"],
  ["projects", "Projects"],
  ["about", "About"],
  ["growth", "Growth"],
  ["lab", "Lab"],
  ["stack", "Stack"],
];

const sections = [
  menu[0],
  ["activity", "GitHub activity"],
  ...menu.slice(1),
  ["notes", "Notes from building"],
  ["contact", "Contact"],
];

export function Navigation() {
  const [active, setActive] = useState("top");
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id)!);
    const update = () => {
      const target = targets.findLast(
        (el) =>
          el.getBoundingClientRect().top <= Math.max(80, innerHeight * 0.25),
      );
      setActive(target?.id === "activity" ? "top" : (target?.id ?? "top"));
    };
    const outside = (e: Event) => {
      if (!nav.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && nav.current?.contains(document.activeElement)) {
        setOpen(false);
        nav.current.querySelector("button")?.focus();
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <nav className={styles.nav} ref={nav} aria-label="Main">
      <button aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <LuX /> : <LuMenu />} Menu
      </button>
      <div>
        {menu.map(([id, name], i) => (
          <a
            key={id}
            href={"#" + id}
            aria-current={active === id ? "location" : undefined}
            onClick={() => setOpen(false)}
          >
            <span>0{i + 1}</span> {name}
          </a>
        ))}
      </div>
    </nav>
  );
}

export function Search({
  projects,
}: {
  projects: { id: string; name: string; stack: string[] }[];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const items = [
    ...sections.map(([id, name]) => ({
      name,
      url: "#" + id,
      group: "Section",
      tags: "",
    })),
    ...projects.map(({ id, name, stack }) => ({
      name,
      url: "#" + id,
      group: "Project",
      tags: stack.join(" "),
    })),
    {
      name: "Seat reservations",
      url: "#seats",
      group: "Lab",
      tags: "HopLane seat test demo",
    },
    {
      name: "Compare a mockup",
      url: "#comparison",
      group: "Lab",
      tags: "PixelProof demo",
    },
    {
      name: "Open Sambit OS",
      url: "/os",
      group: "View",
      tags: "desktop terminal",
    },
  ].filter((item) =>
    (item.name + " " + item.tags)
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  function show() {
    setQuery("");
    setIndex(0);
    dialog.current?.showModal();
    input.current?.focus();
  }
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else if (!document.querySelector("dialog[open]")) show();
      }
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);
  useEffect(() => {
    if (dialog.current?.open)
      dialog.current
        .querySelector("[data-selected=true]")
        ?.scrollIntoView({ block: "nearest" });
  }, [index, query]);
  return (
    <>
      <button
        className={styles.search}
        onClick={show}
        aria-label="Search portfolio"
      >
        <LuSearch />
        <kbd>Ctrl</kbd>
        <kbd>K</kbd>
      </button>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label="Search portfolio"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <div className={styles.query}>
            <LuSearch />
            <input
              ref={input}
              type="search"
              aria-label="Find projects or sections"
              value={query}
              placeholder="Search projects, tools, sections…"
              onChange={(e) => {
                setQuery(e.target.value);
                setIndex(0);
              }}
              onKeyDown={(e) => {
                if (!items.length) return;
                if (["ArrowDown", "ArrowUp"].includes(e.key)) {
                  e.preventDefault();
                  setIndex(
                    (index + items.length + (e.key === "ArrowDown" ? 1 : -1)) %
                      items.length,
                  );
                }
                if (e.key === "Enter")
                  dialog.current
                    ?.querySelector<HTMLAnchorElement>("[data-selected=true]")
                    ?.click();
              }}
            />
            <button
              aria-label="Close search"
              onClick={() => dialog.current?.close()}
            >
              <LuX />
            </button>
          </div>
          <div className={styles.results}>
            {items.length ? (
              items.map(({ url, name, group }, i) => (
                <a
                  href={url}
                  key={url}
                  data-selected={index === i}
                  onClick={() => dialog.current?.close()}
                >
                  {name}
                  <small>{group}</small>
                </a>
              ))
            ) : (
              <p role="status">No matches. Try a project name or technology.</p>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}

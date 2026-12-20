"use client";

import { useEffect, useState } from "react";
import { MobileGlobalNav } from "@/components/os/mobile/MobileGlobalNav";
import { TerminalIcon } from "@/components/os/TerminalIcon";
import {
  certifications,
  developerSnapshot,
  engineeringStackComments,
  engineeringStackSourceRows,
  engineeringTags,
  skillExplorerFiles,
  skillMatrix,
  stackSummary,
  skillsCurrentFocus,
  skillsRecentlyUsed,
  skillsTools,
  skillsTerminalFocus,
} from "@/data/skills";
import styles from "./MobileSkills.module.css";

type SkillsPanel = "explorer" | "inspector" | null;

function fileType(file: string) {
  return skillExplorerFiles.find(([, name]) => name === file)?.[0] ?? "{}";
}

function ConfidenceMeter({ value }: { value: number }) {
  return (
    <span
      aria-label={`${value} out of 10 confidence`}
      className={styles.rating}
      role="img"
    >
      {Array.from({ length: 10 }, (_, index) => (
        <i
          aria-hidden="true"
          className={index < value ? styles.filled : ""}
          key={index}
        />
      ))}
    </span>
  );
}

function EngineeringSource() {
  const rows = [
    <>
      <span className={styles.keyword}>export const</span>{" "}
      <b>EngineeringStack</b> = {"{"}
    </>,
    ...engineeringStackSourceRows.map(([property, values]) => (
      <>
        　<span className={styles.property}>{property}</span>: [
        {values.map((value, index) => (
          <span key={value}>
            <em>'{value}'</em>
            {index < values.length - 1 ? ", " : ""}
          </span>
        ))}
        ],
      </>
    )),
    <>
      {"}"} <span className={styles.keyword}>as const</span>;
    </>,
    <></>,
    ...engineeringStackComments.map((comment) => (
      <span className={styles.comment}>{comment}</span>
    )),
  ];

  return (
    <ol aria-label="EngineeringStack TypeScript source" className={styles.code}>
      {rows.map((row, index) => (
        <li key={index}>{row}</li>
      ))}
    </ol>
  );
}

function Matrix() {
  return (
    <section aria-label="Skills matrix" className={styles.matrix}>
      <header>$ skills --matrix</header>
      <div
        aria-hidden="true"
        className={`${styles.matrixLine} ${styles.matrixHead}`}
      >
        <span>Technology</span>
        <span>Experience</span>
        <span>Confidence</span>
        <span>Production</span>
      </div>
      <div className={styles.matrixRows}>
        {skillMatrix.map(
          ([name, experience, confidence, usage, level, lastUsed]) => (
            <div className={styles.matrixRow} key={name}>
              <div className={`${styles.matrixLine} ${styles.matrixMain}`}>
                <span className={styles.technology}>
                  <i aria-hidden="true">●</i>
                  {name}
                </span>
                <span className={styles.experience}>{experience}</span>
                <ConfidenceMeter value={confidence} />
                <span
                  className={
                    usage === "Production Ready"
                      ? styles.production
                      : styles.growth
                  }
                >
                  <i aria-hidden="true">●</i>
                  {usage}
                </span>
              </div>
              <div className={styles.matrixMeta}>
                <span>Level · {level}</span>
                <span>Last used · {lastUsed}</span>
              </div>
            </div>
          ),
        )}
      </div>
    </section>
  );
}

function EvidenceLog() {
  return (
    <section aria-label="Certifications log" className={styles.evidence}>
      <article className={styles.certifications}>
        <header>$ certifications.log</header>
        <div className={`${styles.certLine} ${styles.certHead}`}>
          <span>Date</span>
          <span>Source</span>
          <span>Certification</span>
          <span>Status</span>
        </div>
        {certifications.map(([date, source, certification]) => (
          <div className={styles.certLine} key={certification}>
            <span>{date}</span>
            <span>{source}</span>
            <span>{certification}</span>
            <b>VERIFIED</b>
          </div>
        ))}
      </article>
      <article className={styles.tools}>
        <header>$ tools.sh</header>
        <p>Installed packages (global)</p>
        <ul>
          {skillsTools.map((tool) => (
            <li key={tool}>• {tool}</li>
          ))}
        </ul>
      </article>
    </section>
  );
}

function SkillsTerminal({
  expanded,
  onToggle,
}: {
  expanded: boolean;
  onToggle: () => void;
}) {
  if (!expanded) {
    return (
      <section className={styles.terminalDock} id="mobile-skills-terminal">
        <button
          aria-expanded={false}
          aria-controls="mobile-skills-terminal"
          aria-label="Expand terminal"
          className={styles.terminalCollapsed}
          onClick={onToggle}
          type="button"
        >
          <TerminalIcon name="terminal" />
          <b>TERMINAL</b>
          <span aria-hidden="true">⌃</span>
        </button>
      </section>
    );
  }

  return (
    <section
      className={`${styles.terminalDock} ${styles.terminalExpanded}`}
      id="mobile-skills-terminal"
    >
      <header className={styles.terminalHeader}>
        <nav aria-label="Terminal views" className={styles.terminalTabs}>
          <b>TERMINAL</b>
          <span>OUTPUT</span>
          <span>
            PROBLEMS <small>0</small>
          </span>
          <span>DEBUG CONSOLE</span>
        </nav>
        <div className={styles.terminalTools}>
          <span className={styles.shellPill}>zsh</span>
          <button aria-label="New terminal unavailable" disabled type="button">
            ＋
          </button>
          <button
            aria-label="Split terminal unavailable"
            disabled
            type="button"
          >
            ◫
          </button>
          <button
            aria-expanded={true}
            aria-label="Collapse terminal"
            onClick={onToggle}
            type="button"
          >
            ⌄
          </button>
        </div>
      </header>
      <div className={styles.terminalOutput}>
        <p>
          <b>developer@sambit:~/skills$</b> echo $CURRENT_FOCUS
          {skillsTerminalFocus.map((focus) => (
            <span key={focus}>{focus}</span>
          ))}
          <b>developer@sambit:~/skills$</b> <i aria-hidden="true" />
        </p>
      </div>
    </section>
  );
}

function ExplorerDrawer({
  activeFile,
  onClose,
  onSelectFile,
}: {
  activeFile: string;
  onClose: () => void;
  onSelectFile: (file: string) => void;
}) {
  return (
    <>
      <button
        aria-label="Close Explorer"
        className={styles.drawerBackdrop}
        onClick={onClose}
        type="button"
      />
      <aside
        aria-label="Explorer"
        aria-modal="true"
        className={`${styles.drawer} ${styles.leftDrawer}`}
        id="mobile-skills-explorer"
        role="dialog"
      >
        <header className={styles.drawerHeader}>
          <b>EXPLORER</b>
          <div>
            <button aria-label="New file unavailable" disabled type="button">
              ＋
            </button>
            <button
              aria-label="More Explorer actions unavailable"
              disabled
              type="button"
            >
              •••
            </button>
            <button aria-label="Close Explorer" onClick={onClose} type="button">
              ×
            </button>
          </div>
        </header>
        <div className={styles.drawerScroll}>
          <div className={styles.fileTree}>
            <div className={styles.treeFolder}>
              <span>⌄</span>
              <TerminalIcon name="folder" />
              PORTFOLIO/
            </div>
            <div className={`${styles.treeFolder} ${styles.nestedFolder}`}>
              <span>⌄</span>
              <TerminalIcon name="folder" />
              skills
            </div>
            {skillExplorerFiles.map(([type, file, status]) => (
              <button
                aria-current={activeFile === file ? "page" : undefined}
                className={`${styles.fileRow} ${activeFile === file ? styles.selectedFile : ""}`}
                key={file}
                onClick={() => onSelectFile(file)}
                type="button"
              >
                <i>{type}</i>
                <span>{file}</span>
                <b
                  className={
                    status === "M" ? styles.modified : styles.fileStatus
                  }
                >
                  {status}
                </b>
              </button>
            ))}
          </div>
          <section className={styles.snapshot}>
            <h2>DEVELOPER SNAPSHOT　⌘</h2>
            <div className={styles.snapshotIdentity}>
              <span className={styles.avatar}>
                {developerSnapshot.initials}
              </span>
              <p>
                <b>{developerSnapshot.name}</b>
                <span>{developerSnapshot.role}</span>
                <em>● Online</em>
              </p>
            </div>
            <ul>
              {developerSnapshot.traits.map((trait) => (
                <li key={trait}>{trait}</li>
              ))}
            </ul>
            <footer>
              <b>Current Focus</b>
              <span>{developerSnapshot.focus}</span>
              <small>● {developerSnapshot.availability}</small>
            </footer>
          </section>
        </div>
      </aside>
    </>
  );
}

function InspectorDrawer({ onClose }: { onClose: () => void }) {
  const maxCount = Math.max(...stackSummary.map(([, count]) => Number(count)));

  return (
    <>
      <button
        aria-label="Close Skills Inspector"
        className={styles.drawerBackdrop}
        onClick={onClose}
        type="button"
      />
      <aside
        aria-label="Skills Inspector"
        aria-modal="true"
        className={`${styles.drawer} ${styles.rightDrawer}`}
        id="mobile-skills-inspector"
        role="dialog"
      >
        <header className={styles.inspectorHeader}>
          <b>SKILLS INSPECTOR</b>
          <button
            aria-label="Close Skills Inspector"
            onClick={onClose}
            type="button"
          >
            ×
          </button>
        </header>
        <div className={styles.inspectorScroll}>
          <section className={styles.inspectorSection}>
            <header>$ stack --summary</header>
            <div className={styles.summaryRows}>
              {stackSummary.map(([label, count, level]) => (
                <div className={styles.summaryRow} key={label}>
                  <span>
                    <i aria-hidden="true">●</i>
                    {label}
                  </span>
                  <b>{count}</b>
                  <span aria-hidden="true" className={styles.summaryTrack}>
                    <i
                      style={{ width: `${(Number(count) / maxCount) * 100}%` }}
                    />
                  </span>
                  <em
                    className={
                      level === "Intermediate" ? styles.intermediate : ""
                    }
                  >
                    <i aria-hidden="true">●</i>
                    {level}
                  </em>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.inspectorSection}>
            <header>$ current_focus --overview</header>
            <div className={styles.focusRows}>
              {skillsCurrentFocus.map(([label, value]) => (
                <div className={styles.focusRow} key={label}>
                  <span>{label}</span>
                  <i aria-hidden="true">
                    <b style={{ width: `${value}%` }} />
                  </i>
                  <em>{value}%</em>
                </div>
              ))}
            </div>
          </section>

          <div className={styles.inspectorSplit}>
            <section className={styles.inspectorSection}>
              <header>$ recently_used --top</header>
              <div className={styles.recentRows}>
                {skillsRecentlyUsed.map(([name, time]) => (
                  <p key={name}>
                    <i aria-hidden="true">●</i>
                    <span>{name}</span>
                    <time>{time}</time>
                  </p>
                ))}
              </div>
            </section>
            <section className={styles.inspectorSection}>
              <header>$ tags --engineer</header>
              <div className={styles.tags}>
                {engineeringTags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </section>
          </div>

          <section className={`${styles.inspectorSection} ${styles.actions}`}>
            <header>$ actions --quick</header>
            <div>
              <a
                href="https://sambit.dev/resume.pdf"
                rel="noreferrer"
                target="_blank"
              >
                <TerminalIcon name="file-text" />
                Open Resume
              </a>
              <a
                href="https://github.com/NoobSambit"
                rel="noreferrer"
                target="_blank"
              >
                <TerminalIcon name="github" />
                GitHub
              </a>
              <a href="/projects">
                <TerminalIcon name="folder" />
                Projects
              </a>
              <a href="/about">
                <TerminalIcon name="user" />
                About
              </a>
              <button aria-disabled="true" disabled type="button">
                <span aria-hidden="true">▤</span>Learning Roadmap
              </button>
              <a
                href="https://sambit.dev/resume.pdf"
                rel="noreferrer"
                target="_blank"
              >
                <span aria-hidden="true">⇩</span>Download CV
              </a>
            </div>
          </section>
        </div>
      </aside>
    </>
  );
}

export function MobileSkillsWorkspace() {
  const [activeFile, setActiveFile] = useState("engineering_stack.ts");
  const [openFiles, setOpenFiles] = useState(["engineering_stack.ts"]);
  const [panel, setPanel] = useState<SkillsPanel>(null);
  const [terminalExpanded, setTerminalExpanded] = useState(false);

  const selectFile = (file: string) => {
    setActiveFile(file);
    setOpenFiles((current) =>
      current.includes(file) ? current : [...current, file],
    );
    setPanel(null);
  };

  const togglePanel = (nextPanel: Exclude<SkillsPanel, null>) => {
    setPanel((current) => (current === nextPanel ? null : nextPanel));
  };

  const toggleTerminal = () => {
    if (!terminalExpanded) setPanel(null);
    setTerminalExpanded(!terminalExpanded);
  };

  useEffect(() => {
    if (panel === null) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPanel(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [panel]);

  return (
    <div
      className={`${styles.root} ${terminalExpanded ? styles.terminalOpen : ""}`}
    >
      <header className={styles.topbar}>
        <a aria-label="Sambit OS home" className={styles.brand} href="/os">
          <span className={styles.brandMark}>SP_</span>
          <strong>Sambit OS</strong>
        </a>
        <span className={styles.path}>~/skills</span>
        <button
          aria-label="Search this workspace"
          className={styles.search}
          type="button"
        >
          <TerminalIcon name="search" />
        </button>
        <span className={styles.online}>
          <i aria-hidden="true" />
          ONLINE
        </span>
      </header>

      <div className={styles.workspaceBar}>
        <button
          aria-expanded={panel === "explorer"}
          aria-controls="mobile-skills-explorer"
          aria-label="Toggle Explorer"
          className={`${styles.paneButton} ${styles.filesButton} ${panel === "explorer" ? styles.paneActive : ""}`}
          onClick={() => togglePanel("explorer")}
          type="button"
        >
          <TerminalIcon name="folder" />
          <span>FILES</span>
        </button>
        <div aria-live="polite" className={styles.filePath}>
          <span>skills /</span>
          <b>{activeFile}</b>
        </div>
        <button
          aria-expanded={panel === "inspector"}
          aria-controls="mobile-skills-inspector"
          aria-label="Toggle Skills Inspector"
          className={`${styles.paneButton} ${styles.inspectButton} ${panel === "inspector" ? styles.paneActive : ""}`}
          onClick={() => togglePanel("inspector")}
          type="button"
        >
          <span aria-hidden="true">◫</span>
          <span>INSPECT</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <main className={styles.document}>
        <nav aria-label="Open skill documents" className={styles.tabs}>
          <div className={styles.tabScroll}>
            {openFiles.map((file) => (
              <button
                aria-current={activeFile === file ? "page" : undefined}
                className={`${styles.tab} ${activeFile === file ? styles.activeTab : ""}`}
                key={file}
                onClick={() => selectFile(file)}
                type="button"
              >
                <i>{fileType(file)}</i>
                <span>{file}</span>
                <b
                  aria-label={
                    file === "engineering_stack.ts" ? "Modified" : undefined
                  }
                >
                  {file === "engineering_stack.ts" ? "●" : "×"}
                </b>
              </button>
            ))}
          </div>
          <button
            aria-label="New editor tab unavailable"
            className={styles.newTab}
            disabled
            type="button"
          >
            ＋
          </button>
        </nav>

        <section aria-label={`${activeFile} editor`} className={styles.editor}>
          {activeFile === "engineering_stack.ts" ? (
            <EngineeringSource />
          ) : (
            <div className={styles.pendingFile}>
              <span aria-hidden="true">⌘</span>
              <b>{activeFile}</b>
              <p>Detailed skill notes are being prepared in this workspace.</p>
              <small>Coming soon</small>
            </div>
          )}
        </section>

        <Matrix />
        <EvidenceLog />
      </main>

      <SkillsTerminal expanded={terminalExpanded} onToggle={toggleTerminal} />
      <MobileGlobalNav />

      {panel === "explorer" ? (
        <ExplorerDrawer
          activeFile={activeFile}
          onClose={() => setPanel(null)}
          onSelectFile={selectFile}
        />
      ) : null}
      {panel === "inspector" ? (
        <InspectorDrawer onClose={() => setPanel(null)} />
      ) : null}
    </div>
  );
}

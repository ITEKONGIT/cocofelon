import { mizpahRelease } from './releases';

export interface ProjectSection {
  heading: string;
  paras?: string[];
  list?: { term: string; text: string }[];
}

export interface Project {
  name: string;
  slug: string;
  description: string;
  language: string;
  href?: string;
  website?: string;
  release?: { label: string; href: string };
  /** Private work with no public repo or site — offers a prefilled source-request email. */
  request?: { label: string; subject: string };
  note: string;
  role: string;
  featured?: boolean;
  overview: string[];
  sections: ProjectSection[];
  maturity?: string;
  posts?: { title: string; href: string }[];
}

export const projects: Project[] = [
  {
    name: 'mizpah',
    slug: 'mizpah',
    description: 'A cross-platform network auditor for local port visibility.',
    language: 'Go',
    website: 'https://mizpah.cam',
    note: 'Which ports are live on this machine, and which process owns each one?',
    role: 'Network audit',
    featured: true,
    release: { label: `Download v${mizpahRelease.version}`, href: '/releases/mizpah' },
    overview: [
      'Mizpah is a lightweight, cross-platform network auditing module for local port visibility. It does not filter traffic. It continuously observes active TCP and UDP bindings, attributes them to processes where the operating system exposes that data, and highlights the listeners that differ from a known-good baseline.',
      'It exists to answer one question plainly: which ports are active on this machine, and which process owns each one?',
    ],
    sections: [
      {
        heading: 'It asks the OS; it does not scan',
        paras: [
          'Mizpah does not sweep sixty-five thousand ports. It asks the operating system for the sockets that are actually open, normalises them into a single model, caches process attribution within a snapshot, and emits deltas.',
          'On Windows the collector uses the native IP Helper API through iphlpapi.dll for IPv4 and IPv6 TCP/UDP owner tables. On Linux it reads /proc/net and resolves inodes through /proc/[pid]/fd. The live cadence is tunable — around 500ms in normal mode, 250ms when you need it faster, and a second or more in the background.',
        ],
      },
      {
        heading: 'The baseline is the signal',
        paras: [
          'A list of open ports is noise until you know what changed. Mizpah builds a JSON baseline and compares against it, surfacing new and removed listeners instead of the whole picture.',
          'By default the comparison focuses on persistent listeners, so a machine full of short-lived client connections does not drown out the one rogue listener that matters. Transient connection states are opt-in when you want full drift.',
        ],
      },
      {
        heading: 'nAI stays on the machine',
        paras: [
          'Risk analysis runs as a local, deterministic engine rather than a cloud model. It scores findings from binding scope, listener state, sensitive ports, process attribution, and baseline drift, then returns explainable signals and recommendations.',
          'No audit data leaves the host. That is the point: the tool that watches your network should not need your network.',
        ],
      },
      {
        heading: 'Actions, with guardrails',
        paras: ['Mizpah can act on what it finds, but every action is scoped and confirmed:'],
        list: [
          { term: 'Block / allow', text: 'Create a firewall rule for a protocol, port, and direction — with a dry run first and explicit confirmation to apply.' },
          { term: 'Terminate', text: 'Kill a process by PID, but only when the request carries the matching fingerprint and a confirmation.' },
          { term: 'Owned rules only', text: 'Rules are created under Mizpah-owned names, and rollback removes only those — never a rule it did not create.' },
          { term: 'Cross-platform', text: 'Windows uses Windows Firewall command adapters; Linux uses nftables when available and falls back to iptables.' },
        ],
      },
      {
        heading: 'The trust boundary is loopback',
        paras: [
          'The service binds to 127.0.0.1 and rejects non-loopback binding outright. The dashboard gets an HttpOnly, SameSite action cookie, while local automation can present a configured token through a header — tokens are never accepted in URLs and never returned by health endpoints.',
          'State-changing requests additionally require an exact loopback Host and valid same-origin browser metadata. Because attribution depends on OS permissions, snapshots carry an attribution block that states honestly whether PID ownership is complete, partial, unavailable, or empty.',
        ],
      },
    ],
    maturity:
      'Mizpah is a packaged v2 release: a Windows MSI, a Debian package, a desktop shell, a background service, and an embedded local dashboard. Its verification is unusually concrete — an unprivileged service passing loopback enforcement, action-cookie authorisation, hostile-origin rejection, and graceful shutdown, plus a root nftables cycle that blocks, inventories, removes, and cleans up without leaving a table behind. The equivalent privileged Windows firewall lifecycle and automated artifact smoke tests are the remaining steps.',
  },
  {
    name: 'watchman',
    slug: 'watchman',
    description: 'Live Android runtime memory capture, straight from the process.',
    language: 'Python',
    note: 'What an app is doing, not what static analysis says it could do.',
    role: 'Runtime capture',
    featured: true,
    request: { label: 'Source on request', subject: 'Watchman — source request' },
    overview: [
      'Static analysis shows what an app could do. Watchman captures a slice of what it is doing — directly from a live Android process.',
      'It connects through ADB and Frida, follows a selected app, and brings back raw memory evidence with its address map and session details intact. No mystery decoder and no hidden interpretation — just the moment, preserved so you can ask better questions later.',
    ],
    sections: [
      {
        heading: 'Two eyes on the process',
        paras: [
          'One eye watches the device and app lifecycle; the other watches the bytes changing inside the process. Together they turn a fleeting runtime state into evidence you can keep.',
          'Watchman is deliberately a capture tool, not a verdict engine. It does not decide whether something is malicious. It preserves the moment and the context around it, so the judgement can happen later with something real to look at.',
        ],
      },
      {
        heading: 'What a capture leaves behind',
        paras: ['Each capture is a folder — the raw snapshot plus everything needed to investigate it without the device:'],
        list: [
          { term: 'memory.bin', text: 'Raw process bytes.' },
          { term: 'index.jsonl', text: 'Original memory address for every chunk, so the dump can be reasoned about positionally.' },
          { term: 'cycles.jsonl', text: 'Scan and change statistics across the capture.' },
          { term: 'memstats.csv', text: 'Memory usage over time.' },
          { term: 'session.json', text: 'Device, app, and capture metadata.' },
        ],
      },
      {
        heading: 'Attribution stays honest',
        paras: [
          'Different sources have different scope, and Watchman refuses to blur them. Packet output is device-scope; logcat contains application log observations; hook output carries socket and DNS metadata from the selected process only.',
          'Each source keeps its own coverage and cleanup status, and attribution uncertainty is not thrown away — it is retained in the report. A tool that overstates certainty is worse than one that admits the gap.',
        ],
      },
      {
        heading: 'Beyond a single snapshot',
        paras: [
          'The larger engine behind the CLI supports timeline captures, needle alerts, SQLCipher hooks, and offline string and search analysis. Recording can span packet, logcat, and combined modes; storage can be mapped read-only; captured traffic can be analysed with an optional expectations file.',
          'Targeted recordings support restart continuity: when a process restarts, Watchman can reattach to the verified new identity and keep each epoch under its own artifacts, recording the gaps rather than pretending the session was continuous.',
        ],
      },
      {
        heading: 'Verification is part of the tool',
        paras: [
          'Watchman treats its own claims as evidence. A non-mutating `doctor` command reports resolved executables and versions without touching the device, and pins such as a specific ADB build are compared locally instead of silently installing anything.',
          'Release candidates are labelled and dated, with an explicit stabilization ledger recording exactly which configurations passed. The label does not certify every Android and provider combination as stable — and the documentation says so.',
        ],
      },
    ],
    maturity:
      'Watchman is a release candidate (0.2.0rc3) with an unusually honest verification discipline: a pinned Frida 16.7.19, explicit capability checks, and dated evidence ledgers. It does not claim universal stability — the current emulator qualification is open after a recorded graphics/Binder stall, and instrumented cross-environment repetitions are still required.',
  },
  {
    name: 'gate',
    slug: 'gate',
    description: 'A hardened, self-hosted SMTP gateway and relay.',
    language: 'Go',
    note: 'Mail infrastructure that refuses to trust anything it cannot verify.',
    role: 'Mail infrastructure',
    featured: true,
    request: { label: 'Source on request', subject: 'Gate — source request' },
    overview: [
      'Gate is a hardened, self-controlled SMTP gateway and relay for domains whose mail identity and DNS are controlled by the operator.',
      'It accepts SMTP traffic, applies explicit inbound and submission policy, rewrites privacy-sensitive headers, queues messages durably, signs authorised outbound mail with DKIM, and delivers through recipient-domain MX servers. The point is not to hide the mail server — it is to make every step of it accountable.',
    ],
    sections: [
      {
        heading: 'A security baseline, not a checklist',
        paras: ['Strict mode is not advisory; it refuses to run without the pieces that make the system trustworthy:'],
        list: [
          { term: 'Encrypted queue', text: 'Strict mode requires external queue encryption, TLS, and DKIM material before it will start.' },
          { term: 'Bounded delivery', text: 'MX answers are bounded; private, link-local, and metadata targets are rejected, and the resolved address is checked again before the server dials.' },
          { term: 'Loopback only', text: 'Metrics and the admin API bind to loopback, with a bcrypt-authenticated admin surface and a 0600 JSONL audit log.' },
          { term: 'Hardened runtime', text: 'The container runs as a non-root user with a read-only root filesystem, dropped capabilities, resource limits, and mounted secrets.' },
        ],
      },
      {
        heading: 'A control plane with receipts',
        paras: [
          'Domain and route configuration lives in a durable registry with immutable draft, approved, published, and rollback snapshots. Nothing becomes live just because it was typed.',
          'Mutations are audited, and approval is explicit: the default requires recent re-authentication, while dual-control mode demands at least two administrators and forbids self-approval. Runtime promotion preflights an approved version before installing it into the running process.',
        ],
      },
      {
        heading: 'The operator is the trust anchor',
        paras: [
          'Gate does not pretend the browser is a safe place to hold secrets. Web sessions require mTLS, and a trusted loopback proxy passes the validated client-certificate digest — so a copied cookie alone cannot authenticate.',
          'The owner password is exchanged for a single opaque, server-side session. SMTP credentials are separate application credentials and are never the same thing as the admin session. The browser cookie is never an SMTP credential.',
        ],
      },
      {
        heading: 'Identity and DNS you can prove',
        paras: [
          'Routes can select an explicit owned sending domain, and strict mode loads a separate DKIM profile for each verified domain. Ownership is proven with a challenge token checked at a dedicated DNS name, and the registry stores durable domain connections the server verifies itself.',
          'A small control tool produces safe DNS verification evidence without ever printing TXT contents or private key material. Publishing DNS stays an operator action — Gate proves, it does not seize control.',
        ],
      },
      {
        heading: 'Deploy, back up, restore — offline by design',
        paras: [
          'Both the Docker and systemd paths keep secrets out of the repository, the command line, and the logs; DKIM keys are uploaded to root-only files, and the deployment script refuses to generate self-signed certificates.',
          'Backups encrypt the queue database, configuration, and named secrets, and keep the checksum on a separate channel. Restore is deliberately offline, refuses a non-empty target, verifies the archive and its internal manifest, and never starts the service on its own.',
        ],
      },
    ],
    maturity:
      'Gate is a pre-production release candidate. The backend engine, durable control plane, mailbox integration, and operator workspace are developed together, and the remaining gates — live browser lifecycle, Dovecot projection and reload, automated TLS renewal, external deliverability, and clean-host recovery — are tracked explicitly before any production cutover.',
  },
  {
    name: 'sheila',
    slug: 'sheila',
    description: 'A local-first inbox for every device on your network.',
    language: 'C++',
    href: 'https://github.com/ITEKONGIT/sheila',
    website: 'https://sheila.pxxlspace.cv',
    note: 'Your stuff, at local speed — no cloud account, no quota.',
    role: 'Local-first',
    featured: true,
    overview: [
      'sSheila turns one computer into a fast, lightweight, private inbox for every trusted device on your network. Send files, capture notes, and manage tasks from almost any browser — without installing a client on each device and without sending your data through a third-party cloud.',
      'Transfers travel directly across the local network instead of making an internet round trip. A native C++20 engine keeps the host small and responsive, while the filesystem and a SQLite database remain the source of truth. There is no cloud account, no storage quota, and no platform ecosystem to join.',
    ],
    sections: [
      {
        heading: 'Local-first is the ownership model',
        paras: ['Local-first here is not an offline mode bolted onto a cloud app. It is the ownership model:'],
        list: [
          { term: 'The host owns the truth', text: 'File bodies live on its filesystem; SQLite stores notes, metadata, relationships, and the search index.' },
          { term: 'Browsers are clients', text: 'Every device opens the same workspace over HTTP and sees the same durable state — not its own silo.' },
          { term: 'The engine is self-contained', text: 'Drogon, Trantor, SQLite/FTS5, JSON, compression, and the web app are compiled into a single executable.' },
          { term: 'Data outlives the binary', text: 'Writable data stays outside the executable, so upgrading sSheila never replaces your library.' },
        ],
      },
      {
        heading: 'One inbox, not five apps',
        paras: [
          'File handoffs, Markdown notes, and tasks live together instead of being scattered across chat apps and cloud drives. Uploads support drag-and-drop, clipboard paste, and progress; notes have a live preview and local draft recovery; tasks carry priorities, due dates, and reminders.',
          'Around that core sit a recycle bin with restore, virtual folders with breadcrumbs and safe moves, full-text search on SQLite FTS5, and range-enabled media delivery so audio and video play in the browser without loading the whole file.',
        ],
      },
      {
        heading: 'The boundary is the subnet',
        paras: [
          'Before any HTTP routing, a gate checks each peer against the host\u2019s active IPv4 subnets and rejects anything outside them. A device finds the host through an mDNS name that follows the host as it moves between networks.',
          'That is the whole trust model today, and the README is blunt about it: authentication, device pairing, per-device permissions, and TLS are not implemented yet, and the release must not be exposed to an untrusted network.',
        ],
      },
      {
        heading: 'What runs today',
        paras: [
          'One self-contained Windows executable, a Linux systemd service with boot startup and restart-on-failure, and a shared C++ core designed to compile on both. Stored media downloads support bounded HTTP byte ranges, and the workspace resumes from the same database and object store after a restart.',
          'The API milestone is real rather than aspirational — health and system endpoints, file and note and task routes, folders, recycle bin, and a WebSocket stream for live workspace events, exercised by an end-to-end smoke test in CI.',
        ],
      },
    ],
    maturity:
      'sSheila is a working local-first application with a real API surface and automated, signed cross-platform releases. It is deliberately scoped to a trusted private subnet: authentication, device pairing, per-device permissions, and TLS are not implemented yet, and the project says plainly not to expose it to an untrusted network.',
  },
  {
    name: 'lyr',
    slug: 'lyr',
    description: 'Multimodal sensory fusion and cyber-physical perception engine.',
    language: 'Python',
    website: 'https://lyr.onl',
    note: 'Perception, signals, and the engineering underneath them.',
    role: 'Perception',
    featured: true,
    overview: [
      'Lyr is a multimodal sensory fusion and cyber-physical perception engine. The question it asks is not simply whether a system can detect something — it is whether the system knows when detection is worth escalating.',
      'Most monitoring treats every fluctuation as an event. A temperature changes, a camera sees movement, a sensor reports a new value; the system raises a signal, an operator is trained to ignore the signal, and the real anomaly arrives inside the noise. Lyr watches continuously but does not ask an expensive reasoning model to interpret every reading. It first asks a cheaper question: did this reading cross a meaningful boundary?',
    ],
    sections: [
      {
        heading: 'Four tiers, in order',
        paras: ['The order matters. AI is not the first line of defence — it is a contextual layer that becomes useful only after a deterministic signal has earned attention.'],
        list: [
          { term: 'Sensor contract', text: 'Data nodes ingest and normalise readings into one shared SensorReading shape, so vision, temperature, motion, and audio become interchangeable nodes in a single system.' },
          { term: 'Threshold gate', text: 'Deterministic checks against baselines, with hysteresis and deadband so a value hovering around a boundary does not flap between normal and breached.' },
          { term: 'AI reasoner', text: 'Brings in historical and cross-sensor context to explain why the threshold was crossed.' },
          { term: 'Action router', text: 'Executes an allowlisted countermeasure, or escalates to a human with the system\u2019s hypothesis attached.' },
        ],
      },
      {
        heading: 'Confidence is a permission boundary',
        paras: [
          'Lyr treats confidence as explicit state, with a high bar for autonomous action and uncertain cases failing toward a hard alert.',
          'That is the right instinct for a system that can act on the physical world. A model\u2019s explanation is not permission to change the environment. The architecture keeps three things separate — detection (something changed), explanation (this is the likely reason), and authorisation (this action is safe) — instead of collapsing them into one boolean called "anomaly".',
        ],
      },
      {
        heading: 'The audit log is part of the product',
        paras: [
          'Lyr logs breaches and reconstructs the decision chain, so a later reader can see what the sensor reported, what threshold was active, what history was consulted, what the reasoner concluded, what confidence it assigned, and why the router acted or escalated.',
          'When an autonomous decision is wrong, the log is where the real bug becomes visible.',
        ],
      },
    ],
    maturity:
      'Lyr has the bones of a serious system — unit and integration tests around the gate, contracts, registry, history, camera, face, and database. It is still an exploration rather than a finished product: the deployment story, the model boundary, and the operational security of the live dashboard need more hardening.',
    posts: [
      {
        title: 'Lyr: Why a Perception System Should Watch Before It Reasons',
        href: '/blog/lyr-architecture-perception-engine',
      },
    ],
  },
  {
    name: 'jericho',
    slug: 'jericho',
    description: 'A personalized security toolkit.',
    language: 'Python',
    href: 'https://github.com/ITEKONGIT/jericho',
    note: 'The personal workbench: utilities, experiments, and repeated habits.',
    role: 'Toolkit',
    overview: [
      'Jericho is a personalized security toolkit, but that description is smaller than what the repository is becoming. It is a place where methodologies, scripts, audit logic, mobile notes, cloud assessment, web testing, and local AI experiments live together without pretending they are one product.',
      'Security work produces fragments. One engagement needs a cloud enumeration script; another needs a mobile reversing note; a third needs a backend audit. Left in separate folders, the work gets repeated and the reasoning disappears. Jericho gives those fragments a home while keeping their boundaries visible.',
    ],
    sections: [
      {
        heading: 'What lives inside',
        paras: ['The top-level folders are not microservices. They are working domains — a useful level of organisation for a personal toolkit, because it keeps the repository searchable without forcing every script into a framework.'],
        list: [
          { term: 'baas/', text: 'Platform and backend audits.' },
          { term: 'cloud-enum/', text: 'Cloud and host assessment.' },
          { term: 'exploits/', text: 'Focused research utilities.' },
          { term: 'internal/', text: 'Local discovery and protocol work.' },
          { term: 'mobile/', text: 'Instrumentation and mobile analysis.' },
          { term: 'web-app/', text: 'Web testing utilities.' },
          { term: 'ai-inference/', text: 'Local analysis support.' },
        ],
      },
      {
        heading: 'Documentation is an interface',
        paras: [
          'The READMEs inside each folder are not decoration. They are the interface between a future version of me and the version that wrote the script.',
          'A security utility is easy to forget because its implementation is often small but its context is large. The README has to preserve why the tool exists, what it assumes, what it touches, and how it should be used under authorisation. A Supabase audit script is more useful when it sits next to the reason for checking RLS, storage, secrets, and database functions.',
        ],
      },
      {
        heading: 'Layers of confidence',
        paras: [
          'Not every file in a personal toolkit should be presented as production-ready. Jericho holds repeatable utilities, assessment scripts, research experiments, documented techniques, and local infrastructure side by side.',
          'For offensive security code that matters. A research script can be technically interesting and still unsuitable for an unreviewed engagement. Naming the confidence level is part of making the tool safe to reuse — the next useful metadata would be a maturity field: stable, experimental, lab-only, or reference.',
        ],
      },
      {
        heading: 'Why the local AI work belongs here',
        paras: [
          'The ai-inference directory answers a practical problem: sensitive logs, binaries, and engagement context should not automatically leave the local environment just because a reasoning task is convenient.',
          'A Controller/Agent split lets the primary machine send analysis work to a dedicated local inference host. The interesting questions then become visible — network binding, firewall scope, input handling, model selection, and what data is retained.',
        ],
      },
    ],
    maturity:
      'Jericho is finished enough to be useful because it already has a shape. The next work is a stronger spine: a manifest for each tool with maturity, scope, and authorisation notes; tests for utilities meant to be reused; one consistent result format; and links from the code back to the notes that explain the decision.',
    posts: [
      {
        title: 'Jericho: Why My Security Toolkit Became a Methodology Repository',
        href: '/blog/jericho-personal-security-toolkit-architecture',
      },
    ],
  },
  {
    name: 'shellvault',
    slug: 'shellvault',
    description: 'A TypeScript project for managing server access.',
    language: 'TypeScript',
    href: 'https://github.com/ITEKONGIT/shellvault',
    website: 'https://www.shellvault.xyz',
    note: 'A practical answer to the reality of credentials and environments.',
    role: 'Access',
    featured: true,
    overview: [
      'ShellVault is a TypeScript project for managing server access. It starts with a strong question: what should secure remote access look like when static credentials, central trust, and long-lived access are treated as liabilities?',
      'It is a proof of concept, but not just a page with an SSH button. It contains the early shape of a platform: authentication, sessions, server inventory, agents, audit logs, database migrations, and a terminal experience.',
    ],
    sections: [
      {
        heading: 'Authentication is a chain, not a page',
        paras: [
          'JWT handling, cookies, sessions, middleware, email verification, and TOTP live in separate pieces on purpose. Login proves one thing, refresh proves another, TOTP verifies an additional factor, and session storage answers whether access is still active.',
          'When those concerns collapse into one helper, it becomes impossible to tell whether a request is authenticated, recently verified, or simply carrying a token that has not expired.',
        ],
      },
      {
        heading: 'The terminal is a privileged UI',
        paras: [
          'The terminal is the sharpest edge in the repository. The route that spawns a session is not just another endpoint — it moves from permission to command execution.',
          'That means the interface has to show more than a connected state: the active identity, the server and port in use, when the session started, whether credentials were entered or delegated, which audit record represents the session, and how to terminate access immediately.',
        ],
      },
      {
        heading: 'The database is part of the trust model',
        paras: [
          'Server, user, session, and audit records all have to change consistently. If a server row is created but the audit event fails, the system has changed without leaving an explanation; if a session is revoked but the cache still accepts it, the application holds two contradictory versions of access.',
        ],
      },
      {
        heading: 'Why the agent matters',
        paras: [
          'The agent routes suggest a model where a remote environment reports state and receives short-lived access instructions without exposing a permanent secret to the browser. That is a better direction than shipping raw private keys through a frontend — but it creates new responsibilities: agent identity, enrolment, heartbeat authenticity, replay resistance, and update trust.',
        ],
      },
    ],
    maturity:
      'ShellVault is a proof of concept and architecture demonstration. The next useful work is not more dashboard pages; it is writing the access protocol as a state machine — enrol, attest, authorise, establish, operate, expire, revoke — where every transition has a stored event and a failure path.',
    posts: [
      {
        title: 'ShellVault: The Architecture Behind a Secure Access Experiment',
        href: '/blog/shellvault-architecture-secure-access',
      },
    ],
  },
  {
    name: 'beulah_intrusion',
    slug: 'beulah-intrusion',
    description: 'A C++ developed malware obfuscator.',
    language: 'C++',
    href: 'https://github.com/ITEKONGIT/beulah_intrusion',
    note: 'Windows internals and controlled evasion research.',
    role: 'Research',
    overview: [
      'Beulah is a C++ malware obfuscator built for controlled evasion research. It lives in Windows internals: how code is represented, how it is loaded, and how it can be made harder to recognise — strictly inside authorised testing.',
      'The point is not the trick. The point is understanding what defenders actually see, and why detection has to move from signatures to behaviour.',
    ],
    sections: [
      {
        heading: 'The evasion stack',
        paras: ['The loader layers five complementary techniques. Each one targets a different control, which is why no single defence closes the chain.'],
        list: [
          { term: 'Fileless execution', text: 'No payload touches disk; shellcode is fetched, decrypted in memory, and executed from an allocated region.' },
          { term: 'API hashing', text: 'Suspicious functions such as NtAllocateVirtualMemory never appear in the import table — they are resolved at runtime by walking the PE export table against name hashes.' },
          { term: 'Encrypted transport', text: 'The payload is fetched over HTTPS from a rotating tunnel, so it blends with ordinary browser traffic.' },
          { term: 'In-memory decryption', text: 'A 32-byte header carries the key and IV; AES-CBC decrypts the shellcode in memory, so no plaintext exists on disk or in static analysis.' },
          { term: 'Direct syscalls', text: 'Execution uses direct Nt* calls to bypass user-mode hooks.' },
        ],
      },
      {
        heading: 'What defenders should watch',
        paras: ['Signature-based approaches will always lag here. The signals that matter are behavioural: RWX memory allocation from non-standard processes, tunnel connections from unexpected applications, direct Nt* calls without matching user-mode API activity, and ETW traces of syscall patterns.'],
      },
      {
        heading: 'Ethics and scope',
        paras: ['This research is for authorised security testing and education only. Malware development outside controlled environments is illegal, and the work here exists to make the detection conversation concrete — not to be deployed.'],
      },
    ],
    maturity:
      'This is research, not a product. It is meant to be read alongside the write-up and the defender\u2019s checklist, not shipped.',
    posts: [
      {
        title: 'Sneaky Shellcode Shenanigans: A Defender-Dodging Loader',
        href: '/blog/sneaky-shellcode-shenanigans',
      },
    ],
  },
];

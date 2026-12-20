import "./police.service.css"
import { useRef, useState } from "react";

const MOBILE_PATTERN = /^[6-9]\d{9}$/;
const MAX_PHOTO_BYTES = 200 * 1024;


const REPORT_TYPES = {
    missing: {
        label: "Missing person",
        icon: "fa-user",
        tone: "",
        heading: "Who is missing?",
        steps: [
            {
                title: "The person",
                fields: [
                    { name: "personName", label: "Name", required: true, placeholder: "Full name" },
                    { name: "age", label: "Age (about)", placeholder: "For example, 65" },
                    { name: "photo", label: "Photo", type: "file" },
                ],
            },
            {
                title: "Where and when",
                fields: [
                    { name: "place", label: "Last seen at", required: true, placeholder: "Place name" },
                    { name: "time", label: "Date and time", type: "datetime-local" },
                    { name: "details", label: "Clothes or marks", type: "textarea" },
                ],
            },
            {
                title: "Your contact",
                fields: [
                    { name: "reporterName", label: "Your name", required: true },
                    { name: "mobile", label: "Mobile number", type: "tel", required: true, placeholder: "10-digit number" },
                ],
            },
        ],
    },
    found: {
        label: "Found person",
        icon: "fa-heart",
        tone: "warm",
        heading: "Where did you find them?",
        steps: [
            {
                title: "The person",
                fields: [
                    { name: "details", label: "Describe the person", type: "textarea", required: true },
                    { name: "personName", label: "Name, if they told you" },
                ],
            },
            {
                title: "Where and when",
                fields: [
                    { name: "place", label: "Place", required: true },
                    { name: "time", label: "Date and time", type: "datetime-local" },
                ],
            },
            {
                title: "Your contact",
                fields: [
                    { name: "reporterName", label: "Your name", required: true },
                    { name: "mobile", label: "Mobile number", type: "tel", required: true, placeholder: "10-digit number" },
                ],
            },
        ],
    },
    item: {
        label: "Lost item",
        icon: "fa-bag-shopping",
        tone: "",
        heading: "What did you lose?",
        steps: [
            {
                title: "The item",
                fields: [
                    {
                        name: "itemType",
                        label: "Item",
                        type: "select",
                        required: true,
                        options: ["Mobile phone", "Bag", "Wallet or ID card", "Other"],
                    },
                    { name: "details", label: "Colour, brand or model", type: "textarea", required: true },
                ],
            },
            {
                title: "Where and when",
                fields: [
                    { name: "place", label: "Where was it lost?", required: true },
                    { name: "time", label: "Date and time", type: "datetime-local" },
                ],
            },
            {
                title: "Your contact",
                fields: [
                    { name: "reporterName", label: "Your name", required: true },
                    { name: "mobile", label: "Mobile number", type: "tel", required: true, placeholder: "10-digit number" },
                ],
            },
        ],
    },
    other: {
        label: "Other problem",
        icon: "fa-triangle-exclamation",
        tone: "warm",
        heading: "What happened?",
        steps: [
            {
                title: "What happened",
                fields: [
                    {
                        name: "problemType",
                        label: "Type",
                        type: "select",
                        required: true,
                        options: ["Theft or pickpocket", "Harassment", "Road problem", "Other"],
                    },
                    { name: "details", label: "Tell us briefly", type: "textarea", required: true },
                ],
            },
            {
                title: "Where",
                fields: [
                    {
                        name: "placeName",
                        label: "Nearest place",
                        type: "select",
                        required: true,
                        options: ["Swargate", "Saswad", "Jejuri", "Other"],
                    },
                ],
            },
            {
                title: "Your contact",
                fields: [
                    { name: "reporterName", label: "Your name" },
                    { name: "mobile", label: "Mobile number", type: "tel", required: true, placeholder: "10-digit number" },
                ],
            },
        ],
    },
};

const HELPLINES = [
    { id: "police", label: "Police", note: "For any police help", number: "100", icon: "fa-shield-halved", tone: "" },
    { id: "women", label: "Women", note: "Support for women in distress", number: "181", icon: "fa-heart", tone: "warm" },
    { id: "child", label: "Child", note: "Help for children in distress", number: "1098", icon: "fa-child", tone: "" },
];

const STATIONS = [
    {
        id: "swargate",
        name: "Swargate",
        note: "Pune start point",
        phone: "020 24452769",
        tel: "+912024452769",
        map: "Swargate+Police+Station+Pune",
    },
    {
        id: "saswad",
        name: "Saswad",
        note: "Route stop",
        phone: "02115 222333",
        tel: "+912115222333",
        map: "Saswad+Police+Station",
    },
    {
        id: "jejuri",
        name: "Jejuri",
        note: "Route stop",
        phone: "02115 253129",
        tel: "+912115253129",
        map: "Jejuri+Police+Station",
    },
];

const ROAD_NOTICES = [
    {
        id: "highway",
        title: "Pune–Pandharpur highway",
        note: "Restrictions and detours are set in the official notice.",
        link: "https://diversion.punepolice.gov.in/",
    },
    {
        id: "saswad-jejuri",
        title: "Saswad–Jejuri road",
        note: "Check the official notice for times and detours.",
        link: "https://diversion.punepolice.gov.in/",
    },
];

const SAMPLE_REPORTS = {
    "PRP-2026-0417": { kind: "Missing person", status: "searching", updated: "10:40 am" },
};

const STATUS_STEPS = [
    { key: "received", label: "Report saved" },
    { key: "searching", label: "Being searched" },
    { key: "resolved", label: "Resolved" },
];

/* ---------- Helpers ---------- */

function validateStep(fields, values) {
    const errors = {};

    fields.forEach((field) => {
        const value = values[field.name];

        if (field.type === "file") {
            if (value && value.size > MAX_PHOTO_BYTES) {
                errors[field.name] = "Photo is over 200 KB. Choose a smaller one.";
            }
            return;
        }

        const text = typeof value === "string" ? value.trim() : "";

        if (field.required && !text) {
            errors[field.name] = "Please fill this in.";
        } else if (field.type === "tel" && text && !MOBILE_PATTERN.test(text.replace(/\s|\+91/g, ""))) {
            errors[field.name] = "Enter a 10-digit mobile number.";
        }
    });

    return errors;
}

function makeReference() {
    return `PRP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
}

/* ---------- Emergency ---------- */

function EmergencyCall() {
    return (
        <a className="police-sos" href="tel:112">
            <span className="police-sos-icon">
                <i className="fa-solid fa-phone" aria-hidden="true" />
            </span>
            <span className="police-sos-text">
                <strong>Call 112</strong>
                <small>Emergency</small>
            </span>
            <i className="fa-solid fa-chevron-right police-sos-arrow" aria-hidden="true" />
        </a>
    );
}

/* ---------- Report options ---------- */

function ReportTiles({ onSelect, onCheck }) {
    return (
        <section className="police-section">
            <h3>Report</h3>

            <div className="police-tiles">
                {Object.entries(REPORT_TYPES).map(([key, type]) => (
                    <button key={key} type="button" className="police-tile" onClick={() => onSelect(key)}>
                        <span className={`police-chip ${type.tone}`}>
                            <i className={`fa-solid ${type.icon}`} aria-hidden="true" />
                        </span>
                        <strong>{type.label}</strong>
                    </button>
                ))}
            </div>

            <div className="police-list">
                <button type="button" className="police-row-btn" onClick={onCheck}>
                    <span className="police-chip">
                        <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
                    </span>
                    <strong>Check a report</strong>
                    <i className="fa-solid fa-chevron-right police-chev" aria-hidden="true" />
                </button>
            </div>
        </section>
    );
}

/* ---------- Report flow (three steps) ---------- */

function PoliceField({ field, value, error, onChange }) {
    const id = `police-${field.name}`;
    let control;

    if (field.type === "select") {
        control = (
            <select id={id} value={value ?? ""} onChange={(e) => onChange(e.target.value)}>
                <option value="">Select</option>
                {field.options.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        );
    } else if (field.type === "textarea") {
        control = (
            <textarea
                id={id}
                value={value ?? ""}
                placeholder={field.placeholder}
                onChange={(e) => onChange(e.target.value)}
            />
        );
    } else if (field.type === "file") {
        control = (
            <input
                id={id}
                type="file"
                accept="image/*"
                onChange={(e) => onChange(e.target.files[0] ?? null)}
            />
        );
    } else {
        control = (
            <input
                id={id}
                type={field.type ?? "text"}
                inputMode={field.type === "tel" ? "numeric" : undefined}
                value={value ?? ""}
                placeholder={field.placeholder}
                onChange={(e) => onChange(e.target.value)}
            />
        );
    }

    return (
        <div className="police-field">
            <label htmlFor={id}>
                {field.label}
                {!field.required && <span className="police-optional"> (optional)</span>}
            </label>
            {control}
            {error && <p className="police-error" role="alert">{error}</p>}
        </div>
    );
}

function ReportDone({ reference, kind, onClose }) {
    const [copied, setCopied] = useState(false);

    const copyReference = async () => {
        try {
            await navigator.clipboard.writeText(reference);
            setCopied(true);
        } catch {
            setCopied(false);
        }
    };

    return (
        <section className="police-done">
            <span className="police-done-icon">
                <i className="fa-solid fa-check" aria-hidden="true" />
            </span>
            <h4>Report received</h4>
            <p>Your {kind.toLowerCase()} report is saved.</p>

            <div className="police-reference">
                <span>Reference number</span>
                <strong>{reference}</strong>
                <button type="button" className="police-secondary" onClick={copyReference}>
                    {copied ? "Copied" : "Copy"}
                </button>
            </div>

            <ol className="police-steps">
                <li className="done">Saved</li>
                <li className="now">Police informed</li>
                <li>Updates on this number</li>
            </ol>

            <button type="button" className="police-primary" onClick={onClose}>
                Make another report
            </button>
        </section>
    );
}

function ReportFlow({ typeKey, onClose }) {
    const type = REPORT_TYPES[typeKey];
    const [step, setStep] = useState(0);
    const [values, setValues] = useState({});
    const [errors, setErrors] = useState({});
    const [reference, setReference] = useState(null);

    const current = type.steps[step];
    const isLast = step === type.steps.length - 1;

    const setValue = (name, value) => {
        setValues((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: undefined }));
    };

    const handleNext = (e) => {
        e.preventDefault();
        const found = validateStep(current.fields, values);
        setErrors(found);

        if (Object.keys(found).length > 0) return;

        if (isLast) {
            setReference(makeReference());
        } else {
            setStep((s) => s + 1);
        }
    };

    const handleBack = () => {
        setErrors({});
        setStep((s) => s - 1);
    };

    if (reference) {
        return <ReportDone reference={reference} kind={type.label} onClose={onClose} />;
    }

    return (
        <form className="police-flow" onSubmit={handleNext} noValidate>
            <div className="police-flow-head">
                <button type="button" className="police-back" onClick={step === 0 ? onClose : handleBack}>
                    <i className="fa-solid fa-chevron-left" aria-hidden="true" />
                    {step === 0 ? "Options" : "Back"}
                </button>
                <span className="police-step-count">
                    Step {step + 1} of {type.steps.length}
                </span>
            </div>

            <div className="police-progress" aria-hidden="true">
                <span style={{ width: `${((step + 1) / type.steps.length) * 100}%` }} />
            </div>

            <h4>{type.heading}</h4>
            <p className="police-step-title">{current.title}</p>

            {current.fields.map((field) => (
                <PoliceField
                    key={field.name}
                    field={field}
                    value={values[field.name]}
                    error={errors[field.name]}
                    onChange={(v) => setValue(field.name, v)}
                />
            ))}

            <button type="submit" className="police-primary">
                {isLast ? "Send report" : "Next"}
            </button>
        </form>
    );
}

/* ---------- Expandable card (one open at a time per group) ---------- */

function ExpandCard({ group, icon, tone = "", title, subtitle, tag, children }) {
    const detailsRef = useRef(null);
    const [isOpen, setIsOpen] = useState(false);

    const closeCard = () => {
        if (detailsRef.current) {
            detailsRef.current.open = false;
        }
    };

    return (
        <details
            className="police-card"
            name={group}
            ref={detailsRef}
            onToggle={(e) => setIsOpen(e.currentTarget.open)}
        >
            <summary className="police-card-summary">
                <span className={`police-chip ${tone}`}>
                    <i className={`fa-solid ${icon}`} aria-hidden="true" />
                </span>
                <span className="police-text">
                    <strong>{title}</strong>
                    {subtitle && <small>{subtitle}</small>}
                </span>
                {tag && <span className="police-tag">{tag}</span>}
                <i className="fa-solid fa-chevron-down police-chevron" aria-hidden="true" />
            </summary>

            {isOpen && (
                <div className="police-card-body">
                    {children}
                    <button type="button" className="police-hide" onClick={closeCard}>
                        Hide
                    </button>
                </div>
            )}
        </details>
    );
}

/* ---------- Page sections ---------- */

function Helplines() {
    return (
        <section className="police-section">
            <h3>Helplines</h3>

            <div className="police-list">
                {HELPLINES.map((line) => (
                    <a key={line.id} className="police-line" href={`tel:${line.number}`}>
                        <span className={`police-chip ${line.tone}`}>
                            <i className={`fa-solid ${line.icon}`} aria-hidden="true" />
                        </span>
                        <span className="police-text">
                            <strong>{line.label}</strong>
                            <small>{line.note}</small>
                        </span>
                        <span className="police-num">{line.number}</span>
                    </a>
                ))}
            </div>
        </section>
    );
}

function PoliceStations() {
    return (
        <section className="police-section">
            <h3>Police stations</h3>

            <div className="police-list">
                {STATIONS.map((station) => (
                    <ExpandCard
                        key={station.id}
                        group="police-stations"
                        icon="fa-location-dot"
                        title={station.name}
                        subtitle={station.note}
                    >
                        <p>Phone {station.phone}</p>
                        <div className="police-actions">
                            <a className="police-call" href={`tel:${station.tel}`}>
                                <i className="fa-solid fa-phone" aria-hidden="true" />
                                Call
                            </a>
                            <a
                                className="police-link"
                                href={`https://www.google.com/maps/search/?api=1&query=${station.map}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Directions
                            </a>
                        </div>
                    </ExpandCard>
                ))}
            </div>
        </section>
    );
}

function RoadNotices() {
    return (
        <section className="police-section">
            <h3>Road closures</h3>

            <div className="police-list">
                {ROAD_NOTICES.map((road) => (
                    <ExpandCard
                        key={road.id}
                        group="police-roads"
                        icon="fa-road"
                        tone="warm"
                        title={road.title}
                        tag="Notice"
                    >
                        <p>{road.note}</p>
                        <a className="police-link" href={road.link} target="_blank" rel="noopener noreferrer">
                            Open live route tracker
                        </a>
                    </ExpandCard>
                ))}
            </div>
        </section>
    );
}

function CheckReport({ reports }) {
    const [input, setInput] = useState("");
    const [result, setResult] = useState(null);

    const handleCheck = (e) => {
        e.preventDefault();
        const key = input.trim().toUpperCase();
        if (!key) return;
        setResult({ key, report: Object.hasOwn(reports, key) ? reports[key] : null });
    };

    const currentIndex = result?.report
        ? STATUS_STEPS.findIndex((step) => step.key === result.report.status)
        : -1;

    return (
        <section className="police-section">
            <h3>Check a report</h3>

            <form className="police-search" onSubmit={handleCheck}>
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Reference number"
                    aria-label="Reference number"
                    autoComplete="off"
                />
                <button type="submit">Check</button>
            </form>

            {result && !result.report && (
                <p className="police-empty">No report found for this number. Check it and try again.</p>
            )}

            {result?.report && (
                <div className="police-status">
                    <p className="police-status-key">{result.key}</p>
                    <p className="police-status-meta">
                        {result.report.kind} · Last update {result.report.updated}
                    </p>

                    <ol className="police-steps">
                        {STATUS_STEPS.map((step, index) => {
                            const finished = result.report.status === "resolved" || index < currentIndex;
                            const cls = finished ? "done" : index === currentIndex ? "now" : "";
                            return (
                                <li key={step.key} className={cls}>
                                    {step.label}
                                </li>
                            );
                        })}
                    </ol>
                </div>
            )}
        </section>
    );
}

/* ---------- Page ---------- */

export default function PoliceService() {
    const [activeType, setActiveType] = useState(null);
    const checkRef = useRef(null);

    const scrollToCheck = () => {
        checkRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <div className="police-service">
            <header className="police-intro">
                <h2>Police help</h2>
                {/* <p>What do you need?</p> */}
            </header>

            <EmergencyCall />

            {activeType ? (
                <ReportFlow key={activeType} typeKey={activeType} onClose={() => setActiveType(null)} />
            ) : (
                <ReportTiles onSelect={setActiveType} onCheck={scrollToCheck} />
            )}

            <Helplines />
            <PoliceStations />
            <RoadNotices />

            <div ref={checkRef}>
                <CheckReport reports={SAMPLE_REPORTS} />
            </div>
        </div>
    );
}
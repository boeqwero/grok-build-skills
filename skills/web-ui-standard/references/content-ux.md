# Content and UX writing

Words are interface. They carry as much of the design as color or spacing, and generic copy makes a bespoke layout read as generated. Write content before styling it, and write it as if a person will read it aloud.

---

## Voice and style

- **Plain, specific, active.** "We close your books by the fifth working day" beats "We empower studios to streamline their financial operations."
- **Sentence case** for headings, buttons, labels, and navigation. Title Case reads like a marketing template unless the brand says otherwise.
- **Active voice** and second person when addressing the visitor ("you"), first person for the company ("we"). Pick one and keep it consistent.
- **One idea per sentence.** Cut adverbs, intensifiers, and category words ("solution", "platform", "experience", "workflow") unless they are the actual product.
- **Tone follows the brand and audience.** A bookkeeping studio can be dry and precise; a bakery can be warm; a developer tool can be direct. Don't write "playful" copy for a hospital.
- **Read it aloud.** If a sentence sounds like a press release or an AI assistant, rewrite it.

---

## Page copy structure

### Hero

Answer four questions in the first viewport:

1. **What is it?** A concrete noun phrase, not a slogan.
2. **Who is it for?** Name the audience or the job to be done.
3. **Why this one?** A mechanism or a specific difference, not "better, faster, easier".
4. **What now?** One primary action; optional secondary link.

| Weak | Stronger |
|---|---|
| "Elevate your workflow with our all-in-one platform" | "Bookkeeping for architecture studios, closed by the fifth working day." |
| "Unlock the power of data" | "Search 40 million public filings by company, date, or filing type." |
| "Welcome to our café" | "Coffee roasted on Tuesday, served Wednesday. 14 Bridge Street, open 7–4." |
| "Revolutionizing home maintenance" | "A plumber who texts you a window and arrives in it." |

### Body sections

- **Headings say something.** "What happens after you book" > "How it works". "Pricing by island" > "Pricing". "Questions buyers actually ask" > "FAQ" (only if that is the voice).
- **Lead with the conclusion.** Each section's first sentence should carry its point; details follow.
- **Proof next to claims.** Put evidence — numbers with context, screenshots, examples, customer details, methodology — beside the claim it supports.
- **Handle objections where they arise.** Don't banish them to a generic FAQ block at the bottom.
- **CTA placement follows the decision path.** Repeat the primary action after major proof or pricing, but don't put a CTA band every two sections.

### CTA and link labels

- Buttons name the action and, when useful, the outcome: "Start a 14-day trial", "Request a sample close", "Book Tuesday lunch", "Download the 2026 report". Not "Get Started", "Learn More", "Submit", "Click Here".
- Keep the same action name through the flow: a "Publish" button produces a "Published" confirmation.
- Links are descriptive on their own: "Read the March audit", not "click here" or "read more". If a heading link covers a card, add a visible focus and hover state; don't make the whole card a link if it contains other controls.
- Tell the truth about what happens next: "No card required", "We reply within one working day", "This opens your email app".

---

## Forms and input

Forms are where most generated sites fall apart. Make them real.

- **Labels are persistent and visible.** Never use a placeholder as the only label. Placeholders are examples: "e.g. 12 Bridge Street" or "you@studio.com".
- **Structure:** one column for most forms; group related fields in `<fieldset>` with a `<legend>`; mark optional fields if most are required (or required fields if most are optional) consistently. Don't mark both.
- **Help text** appears before the error and stays visible. Keep it short and concrete.
- **Errors:** say what is wrong, where, and how to fix it, in plain language. "Enter a date after today." Not "Invalid input". Show an error summary at the top for long forms, link each item to its field, and put the message next to the field with `aria-describedby` and `aria-invalid`. Never clear the user's input.
- **Validation timing:** validate when a field loses focus (after the user has had a chance to type) and on submit; clear or update errors as it becomes valid. Don't shout errors while someone is still typing the first character.
- **Input types and autocomplete:** use `type="email"`, `inputmode="numeric"` for numeric codes, `autocomplete` tokens (`name`, `email`, `tel`, `street-address`, `postal-code`, `cc-number`, `one-time-code`), and `enterkeyhint` where helpful. Never block paste.
- **Success:** confirm what happened and what comes next. If the result arrives elsewhere (email, dashboard), say what to expect and when.
- **Accessible authentication:** allow password managers and paste; provide a show-password control; don't rely on memory or puzzles alone (WCAG 3.3.8).
- **Booking/checkout flows:** show progress and total cost early, summarize choices before committing, and allow editing previous steps without losing data (WCAG 3.3.7).

---

## States: empty, loading, error, success, offline

Write these before building the component; they are part of the content.

| State | What to write and show |
|---|---|
| **Empty** | Explain what will appear here and give the action to create the first item. "No invoices yet. Create your first invoice — it takes about a minute." Add a primary button. Don't illustrate a sad face and stop. |
| **Loading** | Use layout-stable skeletons or a short status message. For operations over a second, say what is happening. Preserve layout so nothing jumps. Respect reduced motion. |
| **Error** | Say what failed, whether data was saved, and what to do next. Include a retry when safe. Keep the user's work. Use the interface voice, not blame ("We couldn't load your invoices. Check your connection and try again."). |
| **Success** | Confirm the action in the same terms as the button ("Invoice sent to lee@…"). If nothing else is needed, don't add a CTA. |
| **Partial / stale** | Say when data is from and whether it is up to date; offer refresh. |
| **Offline** | Explain which actions are unavailable and what will sync later. |
| **404** | Say the page is missing, offer the most likely next places (home, search, popular pages) — with the site's voice, not a joke that hides the path. |
| **500 / maintenance** | What is happening, when to retry, where to get help. No stack traces. |

Confirmations and toasts use the same vocabulary as the button that triggered them. A toast that says "Success!" tells the user nothing.

---

## Microcopy details

- **Toggles and settings:** label the setting, not the mechanism; current state visible; changes apply immediately or have an explicit Save. Destructive switches confirm or offer undo.
- **Destructive actions:** name the consequence and object: "Delete 3 invoices? This cannot be undone." Use undo for low-risk actions instead of confirmation dialogs.
- **Permissions:** ask in context, at the moment the permission is needed, with a one-line reason.
- **Time, dates, money:** use `<time datetime>`; avoid ambiguous numeric dates ("03/04"); show currency and whether taxes are included; tabular numerals for amounts.
- **Units and numbers:** always show units, sample size or date range for statistics. Round consistently. Don't fake precision ("99.97% uptime") without a measured source.
- **Abbreviations:** expand on first use; keep a glossary for dense domains.

---

## Information architecture and navigation

- Organize by the user's mental model, not your internal team structure. Name nav items with the words users use.
- Keep primary navigation short (roughly 4–8 items for a marketing site; a docs sidebar may be larger but needs grouping and search).
- Current location is always visible (`aria-current="page"` plus visual treatment). Deep pages need breadcrumbs or a clear parent link.
- Page titles are unique and specific. URL slugs are short, lowercase, hyphenated, and stable.
- Footer holds practical destinations and legal/contact info, not a dump of every link.

---

## Metadata and search copy

- **Title:** unique per page, primary topic first, roughly ≤ 60 characters. Brand name at the end unless the brand is the query.
- **Meta description:** 120–155 characters, concrete, written for a human scanning results. Not a keyword list.
- **H1:** matches the page's promise; it does not need to equal the title tag verbatim.
- **Open Graph:** title, description, absolute image URL (1200×630), type, URL.
- **Image alt text:** describe the content and purpose in context. Decorative images get `alt=""`. Charts get a short summary of the trend/point, with detail nearby.
- **Structured data:** only for content visible on the page.

---

## Placeholder policy

- No lorem ipsum, ever, in anything a user can see or a screenshot might capture.
- If the user has not supplied real content, write specific sample content for a plausible concrete subject and label numeric claims as sample data in `DESIGN.md` or a nearby note.
- If a fact is genuinely unknown (a real phone number, a legal entity name), mark it with `[TODO: owner — what's needed]` in the source and list it in the handoff. Keep the count small and resolve obvious ones from the workspace.

---

## Editing pass before shipping

1. Read all visible copy top to bottom without looking at the layout.
2. Delete the first sentence of any paragraph that only warms up.
3. Replace adjectives with facts or remove them.
4. Check every button and link label out of context; each should say where it goes or what it does.
5. Check every error, empty, loading, and success message exists and is specific.
6. Search for the filler list in `shared/anti-slop.md` ("elevate", "seamless", "unlock", "all-in-one", "empower", "transform", "effortless", "next-level", "supercharge") and rewrite every hit.

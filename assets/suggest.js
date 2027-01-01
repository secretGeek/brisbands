// The visitor's "suggest a change" form for a boothlet (suggest.html). Hand-written plain
// JavaScript, published as `assets/suggest.js` (an ES module) and loaded ONLY by suggest.html:
// item pages just link to it, so people who never press Edit download none of it.
//
// It builds one submission in the format Admin -> Review suggestions reads
// (`{"submissions": [...]}`, see Help -> Suggestions) and either saves it as a JSON file with
// its photos beside it (the "file" setting) or, when suggest.html's root carries `data-send-url`
// (the "send" setting), POSTs it to the owner's Google Apps Script (apps-script/suggestions).
// It says "sent" only when the script answers `{ok: true, id}`; otherwise the visitor's work is
// kept and they can try again or save it as a file instead.
//
// The pure parts (changesFor, buildSubmission, validate, ...) are exported so the tests can run
// them; `mount` draws the form and takes everything it needs from the outside (fetch, storage,
// download) so the tests can fake those.

/** Limits the Review suggestions reader enforces (db/suggestions.rs): keep in step. */
export const LIMITS = { name: 300, key: 200, value: 2000, propertyExtra: 5000, itemExtra: 100000, note: 5000, person: 200, url: 500, changes: 200, photoBytes: 25000000 };

/** What the Google script accepts (apps-script/suggestions/Code.gs LIMITS): a post is smaller than a saved file. */
export const SEND_LIMITS = { photos: 4, photoBytes: 6000000 };

/** Photo types the reviewer accepts (no SVG, ever). */
export const PHOTO_TYPES = { "image/jpeg": "jpg", "image/png": "png", "image/gif": "gif", "image/webp": "webp", "image/avif": "avif" };
const PHOTO_EXTENSIONS = ["jpg", "jpeg", "png", "gif", "webp", "avif"];

const one = (s) => String(s == null ? "" : s).replace(/\s+/g, " ").trim();
const multi = (s) => String(s == null ? "" : s).replace(/\r\n?/g, "\n").trim();
const same = (a, b) => one(a) === one(b);
const isAttachmentKey = (key) => one(key).toLowerCase() === "attachment";
/** Keys that belong with a photo (its source, credit, ...): not listed as ordinary properties. */
export const isPhotoKey = (key) => {
  const k = one(key).toLowerCase();
  return k === "attachment" || k.startsWith("attachment-");
};

/**
 * What the site's own data says is normal (worked out when the boothlet is built, see
 * `suggestionVocabulary` in boothletSuggestFiles.ts): `{ categories: [{ name, keys }], other: [keys] }`.
 * No vocabulary (null, or no categories) means the form is free, as it always was.
 */
export const hasVocab = (vocab) => !!(vocab && Array.isArray(vocab.categories) && vocab.categories.length);

const lower = (s) => one(s).toLowerCase();

/** The vocabulary's category matching `name` (ignoring case), or undefined. */
export const vocabCategory = (vocab, name) => (hasVocab(vocab) && lower(name) ? vocab.categories.find((c) => lower(c.name) === lower(name)) : undefined);

/** The value of a draft's Category property (first live one), or "". */
export const categoryOfProps = (props) => {
  const p = props.find((x) => !x.deleted && lower(x.key) === "category" && one(x.value));
  return p ? one(p.value) : "";
};

/**
 * Which keys a new or changed property may use for an article in `category`:
 * `{ keys, free }`, or null when anything goes (no vocabulary). An article in one of the site's main
 * categories gets only the keys its category uses (`free` false); any other article gets every key the
 * site uses, plus the chance to type its own (`free` true). With no category chosen yet, no keys.
 */
export function keyChoices(vocab, category) {
  if (!hasVocab(vocab)) return null;
  const cat = vocabCategory(vocab, category);
  if (cat) return { keys: sortedKeys(cat.keys), free: false };
  if (!lower(category)) return { keys: [], free: false, pending: true };
  return { keys: sortedKeys(vocab.other || []), free: true };
}

/** Keys in alphabetical order, ignoring case (a copy; the vocabulary's own order is most-used first). */
function sortedKeys(keys) {
  return [...keys].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
}

export function isWebUrl(url) {
  return /^https?:\/\/[^\s\u0000-\u001f]+$/i.test(url) && url.length > 8;
}

/** The kind of photo a file is (its extension), or null when it isn't one the reviewer accepts. */
export function photoExtension(file) {
  const byType = PHOTO_TYPES[String(file.type || "").toLowerCase()];
  if (byType) return byType;
  const m = /\.([a-z0-9]+)$/i.exec(file.name || "");
  const ext = m ? m[1].toLowerCase() : "";
  return PHOTO_EXTENSIONS.includes(ext) ? (ext === "jpeg" ? "jpg" : ext) : null;
}

/** What is wrong with a chosen photo, or "" when it's fine. */
export function photoProblem(file, sending) {
  if (!photoExtension(file)) return `“${file.name}” isn't a kind of picture we can take (jpg, png, gif, webp or avif).`;
  const max = sending ? SEND_LIMITS.photoBytes : LIMITS.photoBytes;
  if (file.size > max) return `“${file.name}” is too big (at most ${max / 1000000} MB).`;
  if (file.size === 0) return `“${file.name}” is empty.`;
  return "";
}

let counter = 0;
/** A small id, unique on the page. */
export const nextId = (prefix) => `${prefix}${++counter}`;

// ---------- the draft: what the form holds ----------

/** A blank draft for a mode: `edit` (with the item as the page has it), `new` or `message`. */
export function newDraft(mode, item, vocab) {
  const d = { mode, message: "", props: [], photos: [] };
  if (mode === "edit") {
    d.item = { name: item.name, extra: item.extra || "" };
    d.name = item.name;
    d.extra = item.extra || "";
    for (const p of item.properties || []) {
      if (isPhotoKey(p.key)) {
        if (isAttachmentKey(p.key) && one(p.value)) d.photos.push({ id: nextId("ph"), file: one(p.value), removed: false, upload: null });
        continue;
      }
      d.props.push({ id: nextId("pr"), orig: { key: p.key, value: p.value || "", extra: p.extra || "" }, key: p.key, value: p.value || "", extra: p.extra || "", deleted: false, open: false, confirm: false });
    }
  } else if (mode === "new") {
    d.name = "";
    d.extra = "";
    // With a vocabulary, every new article starts with its Category, chosen from the main ones.
    if (hasVocab(vocab)) d.props.push({ ...blankProp(), key: "Category", locked: true, open: true });
  }
  return d;
}

/** A new, blank property row. */
export const blankProp = () => ({ id: nextId("pr"), orig: null, key: "", value: "", extra: "", deleted: false, open: true, confirm: false });

/** Whether the property row has been changed from what the page shows (or is new). */
export const propChanged = (p) => !p.orig || p.deleted || !same(p.key, p.orig.key) || !same(p.value, p.orig.value) || !same(p.extra, p.orig.extra);

/** A property the draft really holds: not deleted, has a key, and isn't the forced Category still waiting for its answer. */
const active = (p) => !p.deleted && one(p.key) && !(p.locked && !one(p.value));

/**
 * The changes the draft asks for, in the format Review suggestions reads. A changed property makes
 * one change per thing changed (key, value, extra), each naming the property as it then is; a new item's
 * renaming comes last so every other change names the item as the page has it.
 */
export function changesFor(d) {
  const out = [];
  if (d.mode === "message") return out;
  const uploads = d.photos.filter((p) => p.upload && !p.removed);
  if (d.mode === "new") {
    const item = one(d.name);
    if (item) {
      const c = { change: "item-create", item };
      if (multi(d.extra)) c.extra = multi(d.extra);
      out.push(c);
      for (const p of d.props) if (active(p)) out.push(propertyAdd(item, p));
      for (const u of uploads) out.push({ change: "attachment-add", item, file: u.upload.fileName });
    }
    return out;
  }
  const item = d.item.name;
  if (multi(d.extra) !== multi(d.item.extra)) out.push({ change: "item-extra", item, "old-extra": multi(d.item.extra), extra: multi(d.extra) });
  for (const p of d.props) {
    if (!p.orig) {
      if (!p.deleted && one(p.key)) out.push(propertyAdd(item, p));
      continue;
    }
    const o = p.orig;
    if (p.deleted) {
      out.push({ change: "property-delete", item, "old-key": one(o.key), "old-value": one(o.value), "old-extra": one(o.extra) });
      continue;
    }
    let key = one(o.key);
    const value = one(o.value);
    if (one(p.key) && !same(p.key, o.key)) {
      out.push({ change: "property-key", item, "old-key": key, "old-value": value, "old-extra": one(o.extra), key: one(p.key) });
      key = one(p.key);
    }
    let curValue = value;
    if (!same(p.value, o.value)) {
      out.push({ change: "property-value", item, "old-key": key, "old-value": value, "old-extra": one(o.extra), value: one(p.value) });
      curValue = one(p.value);
    }
    if (!same(p.extra, o.extra)) out.push({ change: "property-extra", item, "old-key": key, "old-value": curValue, "old-extra": one(o.extra), extra: one(p.extra) });
  }
  for (const ph of d.photos) {
    if (ph.file && ph.removed) out.push({ change: "attachment-remove", item, file: ph.file });
    else if (ph.upload && !ph.removed) out.push({ change: "attachment-add", item, file: ph.upload.fileName });
  }
  if (one(d.name) && !same(d.name, d.item.name)) out.push({ change: "item-rename", item, "new-name": one(d.name) });
  return out;
}

function propertyAdd(item, p) {
  const c = { change: "property-add", item, key: one(p.key) };
  if (one(p.value)) c.value = one(p.value);
  if (one(p.extra)) c.extra = one(p.extra);
  return c;
}

/** The photos the draft would send, with the file names they'll have. */
export function photosToSend(d, id) {
  const list = [];
  let n = 0;
  for (const ph of d.photos) {
    if (!ph.upload || ph.removed) continue;
    n += 1;
    list.push({ photo: ph, fileName: `${id}-photo-${n}.${photoExtension(ph.upload)}` });
  }
  return list;
}

/** How many separate things the visitor has changed (for "3 changes"): properties and photos count once each. */
export function changeCount(d) {
  if (d.mode === "message") return 0;
  let n = 0;
  if (d.mode === "new") {
    if (one(d.name)) n += 1;
    if (multi(d.extra)) n += 1;
    n += d.props.filter(active).length;
    n += d.photos.filter((p) => p.upload && !p.removed).length;
    return n;
  }
  if (multi(d.extra) !== multi(d.item.extra)) n += 1;
  if (one(d.name) && !same(d.name, d.item.name)) n += 1;
  for (const p of d.props) if (p.orig ? propChanged(p) : !p.deleted && one(p.key)) n += 1;
  for (const ph of d.photos) if ((ph.file && ph.removed) || (ph.upload && !ph.removed)) n += 1;
  return n;
}

/** Everything wrong with the draft and the "about you" answers, as messages (empty when it can be sent). */
export function problems(d, you, sending, vocab) {
  const out = [];
  const count = changeCount(d);
  if (sending && d.photos.filter((p) => p.upload && !p.removed).length > SEND_LIMITS.photos) out.push(`Please add at most ${SEND_LIMITS.photos} photos to one suggestion. Send the rest in another.`);
  if (d.mode === "new") {
    if (!one(d.name)) out.push("Give the new article a name.");
    else if (one(d.name).length > LIMITS.name) out.push("The name is too long.");
    if (hasVocab(vocab) && !categoryOfProps(d.props)) out.push("Choose a category for the new article.");
  }
  if (d.mode === "message" && !multi(d.message)) out.push("Write your message.");
  if (d.mode === "edit" && count === 0 && !multi(d.message)) out.push("Change something, or write a message, so there is something to send.");
  if (count > LIMITS.changes) out.push(`That is too many changes for one suggestion (at most ${LIMITS.changes}). Send the rest in another.`);
  if (d.mode !== "message") {
    if (multi(d.extra).length > LIMITS.itemExtra) out.push("The text is too long.");
    const choices = keyChoices(vocab, categoryOfProps(d.props));
    for (const p of d.props) {
      if (p.deleted) continue;
      const label = one(p.key) || "(no key)";
      if (choices && !choices.free && !choices.pending && !p.locked && one(p.key) && (!p.orig || !same(p.key, p.orig.key)) && !choices.keys.some((k) => lower(k) === lower(p.key))) out.push(`“${label}” isn't one of the properties used for ${categoryOfProps(d.props)}. Pick one from the list.`);
      if (!p.orig && !one(p.key) && (one(p.value) || one(p.extra))) out.push("A new property needs a key.");
      if (p.orig && !one(p.key)) out.push(`The property “${one(p.orig.key)}” needs a key.`);
      if (p.key.includes("^")) out.push(`The key “${label}” can't use ^.`);
      if (one(p.key).length > LIMITS.key) out.push(`The key “${label.slice(0, 30)}…” is too long.`);
      if (one(p.value).length > LIMITS.value) out.push(`A value under “${label}” is too long.`);
      if (one(p.extra).length > LIMITS.propertyExtra) out.push(`The note under “${label}” is too long.`);
    }
  }
  if (multi(d.message).length > LIMITS.note) out.push("The message is too long.");
  if (count > 0 && !multi(you.source)) out.push("Tell us how you know (it helps the editor check it).");
  if (multi(you.source).length > LIMITS.note) out.push("“How do you know?” is too long.");
  if (one(you.creditName).length > LIMITS.person) out.push("The name to credit is too long.");
  if (one(you.creditUrl) && !isWebUrl(one(you.creditUrl))) out.push("The web address must start with http:// or https://.");
  if (one(you.email) && !/^\S+@\S+\.\S+$/.test(one(you.email))) out.push("That email address doesn't look right.");
  if (!you.agree) out.push("Tick the box to say you understand.");
  return out;
}

/** The submission object (and its photos) for a draft. */
export function buildSubmission(d, you, when, random) {
  const date = when.toISOString().slice(0, 10);
  const suffix = Math.floor(random() * 0xffffff).toString(36).padStart(4, "0");
  const id = `${date}-${suffix}`;
  const sub = { id, date };
  const from = {};
  if (one(you.creditName)) from["credit-name"] = one(you.creditName);
  if (one(you.creditUrl)) from["credit-url"] = one(you.creditUrl);
  if (one(you.email)) from.email = one(you.email);
  if (Object.keys(from).length) sub.from = from;
  if (multi(you.source)) sub.source = multi(you.source);
  if (multi(d.message)) sub.message = multi(d.message);
  const sending = photosToSend(d, id);
  const byPhoto = new Map(sending.map((s) => [s.photo, s.fileName]));
  const withNames = { ...d, photos: d.photos.map((ph) => (byPhoto.has(ph) ? { ...ph, upload: { ...ph.upload, fileName: byPhoto.get(ph) } } : ph)) };
  sub.changes = changesFor(withNames);
  return { submission: { submissions: [sub] }, id, photos: sending.map((s) => ({ fileName: s.fileName, blob: s.photo.blob })) };
}

/** The storage key of a draft: one per site folder, mode and item. */
export const draftKey = (base, mode, slug) => `boothlet-suggest:${base}:${mode}${slug ? ":" + slug : ""}`;
export const youKey = (base) => `boothlet-suggest:${base}:you`;

/** Reads the address: `#/edit/<slug>`, `#/new` or `#/message`. */
export function parseHash(hash) {
  const parts = String(hash || "").replace(/^#\/?/, "").split("/");
  const mode = parts[0] === "edit" || parts[0] === "new" || parts[0] === "message" ? parts[0] : "";
  let slug = "";
  try {
    slug = parts.slice(1).join("/") ? decodeURIComponent(parts.slice(1).join("/")) : "";
  } catch {
    slug = "";
  }
  return { mode, slug };
}

// ---------- the page ----------

function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === false || v == null) continue;
    if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (k === "class") el.className = v;
    else if (k === "value") el.value = v;
    else if (k === "checked" || k === "disabled" || k === "hidden") el[k] = !!v;
    else el.setAttribute(k, v === true ? "" : v);
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  return el;
}

const EMAIL_HINT = "Optional. So the editor can ask you a question or let you know what happened. It is never published.";
const SEND_NOTICE = "When you press Send, your suggestion (with your email address, if you give one) is stored until the editor collects it. It is not shown on the site.";
const NOTICE = "A person checks every suggestion, and it may appear in a later version of the site.";
const AGREE = "I understand that every suggestion is considered with care, but there's no guarantee it will be used, and it may be changed at the editor's discretion.";

/**
 * Draws the form into `root`. `env` supplies what the page has: `fetchItem(slug)` (the item's data),
 * `storage` (localStorage-like), `photoStore` (optional: keeps unsent photos, see idbPhotoStore),
 * `download(fileName, blob)`, `now()`, `random()`, `base` (a key for this site), `confirmLeave(handler)`.
 */
export async function mount(root, env) {
  const { mode, slug } = parseHash(env.hash());
  root.textContent = "";
  if (!mode) {
    root.append(
      h("h1", {}, "Suggest a change"),
      h("p", {}, "What would you like to do?"),
      h("ul", { class: "sg-choices" }, h("li", {}, h("a", { href: "#/new" }, "Suggest a new article")), h("li", {}, h("a", { href: "#/message" }, "Something else to tell us?"))),
      h("p", { class: "sg-note" }, "To change an article that is already here, open it and press Edit."),
    );
    return;
  }
  let item = null;
  if (mode === "edit") {
    try {
      item = await env.fetchItem(slug);
    } catch {
      root.append(h("h1", {}, "We couldn't load that article"), h("p", {}, "Try again in a moment, or go back and press Edit again."), h("p", {}, h("a", { href: "#/" }, "Other ways to suggest a change")));
      return;
    }
  }
  const key = draftKey(env.base, mode, slug);
  let draft = loadDraft(env.storage, key, mode, item, env.vocab);
  const you = loadYou(env.storage, youKey(env.base));
  const blobs = new Map();
  let dirty = false;
  let sent = null;
  let shown = { errors: false };
  let busy = false;

  if (env.photoStore) {
    for (const ph of draft.photos) {
      if (!ph.upload) continue;
      try {
        const blob = await env.photoStore.get(`${key}:${ph.id}`);
        if (blob) ph.blob = blob;
        else ph.upload = null;
      } catch {
        ph.upload = null;
      }
    }
    draft.photos = draft.photos.filter((p) => p.file || p.upload);
  }
  dirty = changeCount(draft) > 0 || !!multi(draft.message);

  const saveDraft = () => {
    dirty = changeCount(draft) > 0 || !!multi(draft.message);
    try {
      const plain = { ...draft, photos: draft.photos.map(({ blob, url, ...p }) => p) };
      if (dirty) env.storage.setItem(key, JSON.stringify(plain));
      else env.storage.removeItem(key);
      env.storage.setItem(youKey(env.base), JSON.stringify({ source: you.source, creditName: you.creditName, creditUrl: you.creditUrl, email: you.email }));
    } catch {
      // storage full or blocked: the form still works, it just can't be kept
    }
  };
  env.confirmLeave?.(() => dirty && !sent);

  const rerender = () => {
    const focus = document.activeElement && document.activeElement.id;
    const sel = document.activeElement && "selectionStart" in document.activeElement ? [document.activeElement.selectionStart, document.activeElement.selectionEnd] : null;
    draw();
    if (focus) {
      const again = root.querySelector(`[id="${focus}"]`);
      if (again) {
        again.focus();
        if (sel && again.setSelectionRange) try { again.setSelectionRange(sel[0], sel[1]); } catch { /* not a text box */ }
      }
    }
  };
  const touch = () => {
    saveDraft();
    refreshSummary();
  };

  const field = (id, label, value, onInput, opts = {}) => {
    const multiline = opts.rows;
    const el = h(multiline ? "textarea" : "input", { id, ...(multiline ? { rows: opts.rows } : { type: opts.type || "text" }), maxlength: opts.max, value, autocomplete: opts.autocomplete || "off", placeholder: opts.placeholder, inputmode: opts.inputmode, "aria-label": opts.bare ? label : undefined });
    el.addEventListener("input", () => {
      onInput(el.value);
      touch();
    });
    if (opts.bare) return el;
    return h("div", { class: "sg-field" }, h("label", { for: id }, label, opts.required ? h("span", { class: "sg-req" }, " (required)") : null), opts.hint ? h("div", { class: "sg-hint" }, opts.hint) : null, el);
  };

  const badge = (text) => h("span", { class: "sg-badge" }, text);
  const undo = (label, fn) => h("button", { type: "button", class: "sg-undo", onclick: () => { fn(); saveDraft(); rerender(); } }, label);

  const nameBlock = () => {
    const changed = mode === "edit" && !same(draft.name, draft.item.name);
    return h(
      "div",
      { class: "sg-block" + (changed ? " sg-edited" : "") },
      field("sg-name", mode === "new" ? "Name of the new article" : "Name", draft.name, (v) => (draft.name = v), { max: LIMITS.name, required: mode === "new" }),
      changed ? h("div", { class: "sg-mark" }, badge("Edited"), " was “" + draft.item.name + "” ", undo("Undo", () => (draft.name = draft.item.name))) : null,
    );
  };
  const extraBlock = () => {
    const changed = mode === "edit" && multi(draft.extra) !== multi(draft.item.extra);
    return h(
      "div",
      { class: "sg-block" + (changed ? " sg-edited" : "") },
      field("sg-extra", mode === "new" ? "What it says" : "Text", draft.extra, (v) => (draft.extra = v), { rows: 8, max: LIMITS.itemExtra, hint: "Plain text. You can use *italic*, **bold** and [[links to other articles]]." }),
      changed ? h("div", { class: "sg-mark" }, badge("Edited"), undo("Undo", () => (draft.extra = draft.item.extra))) : null,
    );
  };

  /** A drop-down. `options` are [value, label]; `current` is shown selected (and added if missing). */
  const select = (id, label, options, current, onPick, disabled) => {
    const list = current && !options.some(([v]) => lower(v) === lower(current)) ? [[current, current], ...options] : options;
    const el = h("select", { id, "aria-label": label, disabled }, h("option", { value: "" }, disabled ? "Choose a category first" : label), list.map(([v, t]) => h("option", { value: v, selected: !!current && lower(v) === lower(current) }, t)));
    el.addEventListener("change", () => {
      onPick(el.value);
      touch();
      rerender();
    });
    return el;
  };
  const selectField = (id, label, el) => h("div", { class: "sg-field" }, h("label", { for: id }, label), el);
  const OTHER = "__other__";

  /** The key box: a list of the keys this kind of article uses when the site has a vocabulary, else free text. */
  const keyField = (p) => {
    const id = `sg-${p.id}-k`;
    if (p.locked) return h("div", { class: "sg-field" }, h("span", { class: "sg-label" }, "Key"), " ", h("strong", {}, p.key));
    const choices = keyChoices(env.vocab, categoryOfProps(draft.props));
    if (!choices || p.custom) return field(id, "Key", p.key, (v) => (p.key = v), { max: LIMITS.key, placeholder: "e.g. Born", hint: p.custom ? "Your own key. Please use one from the list if it fits." : undefined });
    const options = choices.keys.map((k) => [k, k]);
    if (choices.free) options.push([OTHER, "Other…"]);
    const el = select(id, "Choose a key", options, one(p.key), (v) => {
      if (v === OTHER) {
        p.custom = true;
        p.key = "";
      } else p.key = v;
    }, choices.pending);
    return selectField(id, "Key", el);
  };

  /** The value box: for a Category, the site's main categories; otherwise free text. */
  const valueField = (p) => {
    const id = `sg-${p.id}-v`;
    if (hasVocab(env.vocab) && lower(p.key) === "category") {
      return selectField(id, "Value", select(id, "Choose a category", env.vocab.categories.map((c) => [c.name, c.name]), one(p.value), (v) => (p.value = v)));
    }
    return field(id, "Value", p.value, (v) => (p.value = v), { max: LIMITS.value });
  };

  const propRow = (p) => {
    const changed = p.orig && propChanged(p);
    const cls = "sg-prop" + (p.deleted ? " sg-deleted" : "") + (!p.orig ? " sg-new" : changed ? " sg-edited" : "");
    const summary = h(
      "div",
      { class: "sg-prop-summary" },
      h("span", { class: "sg-key" }, one(p.key) || "(no key)"),
      " ",
      h("span", { class: "sg-value" }, one(p.value) || (p.locked ? "(choose below)" : "")),
      one(p.extra) ? h("span", { class: "sg-extra" }, " (" + one(p.extra) + ")") : null,
      p.deleted ? badge("Will be removed") : !p.orig && !p.locked ? badge("New") : changed ? badge("Edited") : null,
    );
    const buttons = [];
    if (p.locked) {
      // the forced Category: always open, never removed
    } else if (p.deleted) buttons.push(undo("Undo", () => (p.deleted = false)));
    else if (p.confirm) {
      buttons.push(
        h("span", { class: "sg-confirm", role: "alertdialog" }, "Remove this property? ", h("button", { type: "button", class: "sg-danger", onclick: () => { p.confirm = false; if (!p.orig) draft.props = draft.props.filter((x) => x !== p); else p.deleted = true; saveDraft(); rerender(); } }, "Yes, remove"), " ", h("button", { type: "button", onclick: () => { p.confirm = false; rerender(); } }, "Keep it")),
      );
    } else {
      buttons.push(h("button", { type: "button", class: "sg-btn", onclick: () => { p.open = !p.open; rerender(); } }, p.open ? "Done" : "Edit"));
      buttons.push(h("button", { type: "button", class: "sg-btn sg-btn-delete", onclick: () => { p.confirm = true; rerender(); } }, "Delete"));
      if (changed && p.orig) buttons.push(undo("Undo changes", () => { p.key = p.orig.key; p.value = p.orig.value; p.extra = p.orig.extra; }));
    }
    const editor =
      (p.open || p.locked) && !p.deleted
        ? h(
            "div",
            { class: "sg-prop-edit" },
            keyField(p),
            valueField(p),
            p.locked ? null : field(`sg-${p.id}-e`, "Note (optional)", p.extra, (v) => (p.extra = v), { max: LIMITS.propertyExtra }),
          )
        : null;
    return h("li", { class: cls }, summary, h("div", { class: "sg-prop-buttons" }, buttons), editor);
  };

  const propsBlock = () =>
    h(
      "section",
      { class: "sg-section" },
      h("h2", {}, "Properties"),
      hasVocab(env.vocab) ? h("p", { class: "sg-hint" }, (() => { const c = keyChoices(env.vocab, categoryOfProps(draft.props)); return !c || c.pending ? "Choose a category and the properties that suit it will be offered." : c.free ? "These are the properties used elsewhere on the site. If none fits, choose Other…." : `These are the properties used for ${categoryOfProps(draft.props)}. If something else needs saying, put it in the message at the end.`; })()) : null,
      draft.props.length ? h("ul", { class: "sg-props" }, draft.props.map(propRow)) : h("p", { class: "sg-hint" }, mode === "new" ? "Nothing here yet." : "This article has no properties yet."),
      h("button", { type: "button", class: "sg-add", onclick: () => { draft.props.push(blankProp()); saveDraft(); rerender(); const last = root.querySelector(`#sg-${draft.props[draft.props.length - 1].id}-k`); if (last) last.focus(); } }, "＋ Add a property"),
    );

  const photosBlock = () => {
    const rows = draft.photos.map((ph) => {
      const src = ph.upload ? (ph.blob ? (ph.url ||= URL.createObjectURL(ph.blob)) : "") : `attachments/thumbs/240/${encodeURIComponent(ph.file)}.webp`;
      const img = src ? h("img", { src, alt: "", loading: "lazy", class: "sg-thumb" }) : h("span", { class: "sg-thumb" });
      if (!ph.upload && img.addEventListener) img.addEventListener("error", () => { if (!img.dataset.full) { img.dataset.full = "1"; img.src = `attachments/${encodeURIComponent(ph.file)}`; } });
      const name = ph.upload ? ph.upload.name : ph.file;
      return h(
        "li",
        { class: "sg-photo" + (ph.removed ? " sg-deleted" : "") + (ph.upload ? " sg-new" : "") },
        img,
        h("span", { class: "sg-photo-name" }, name, ph.upload ? badge("New") : null, ph.removed ? badge("Will be removed") : null),
        ph.removed
          ? undo("Undo", () => (ph.removed = false))
          : ph.confirm
            ? h("span", { class: "sg-confirm", role: "alertdialog" }, "Remove this photo? ", h("button", { type: "button", class: "sg-danger", onclick: () => { ph.confirm = false; if (ph.upload) { draft.photos = draft.photos.filter((x) => x !== ph); env.photoStore?.remove(`${key}:${ph.id}`).catch(() => {}); } else ph.removed = true; saveDraft(); rerender(); } }, "Yes, remove"), " ", h("button", { type: "button", onclick: () => { ph.confirm = false; rerender(); } }, "Keep it"))
            : h("button", { type: "button", class: "sg-btn sg-btn-delete", onclick: () => { ph.confirm = true; rerender(); } }, "Remove"),
      );
    });
    const picker = h("input", { id: "sg-photo-input", type: "file", accept: "image/jpeg,image/png,image/gif,image/webp,image/avif", multiple: true, class: "sg-file" });
    const problem = h("p", { class: "sg-error", role: "alert", hidden: true });
    picker.addEventListener("change", async () => {
      const bad = [];
      for (const file of [...picker.files]) {
        const why = photoProblem(file, !!env.sendUrl);
        if (why) {
          bad.push(why);
          continue;
        }
        const ph = { id: nextId("ph"), file: null, removed: false, confirm: false, upload: { name: file.name, type: file.type, size: file.size }, blob: file };
        draft.photos.push(ph);
        try {
          await env.photoStore?.put(`${key}:${ph.id}`, file);
        } catch {
          // kept in memory only
        }
      }
      saveDraft();
      rerender();
      if (bad.length) {
        const p = root.querySelector(".sg-photo-problem");
        if (p) {
          p.textContent = bad.join(" ");
          p.hidden = false;
        }
      }
    });
    return h(
      "section",
      { class: "sg-section" },
      h("h2", {}, "Photos"),
      rows.length ? h("ul", { class: "sg-photos" }, rows) : h("p", { class: "sg-hint" }, "No photos yet."),
      h("label", { class: "sg-add sg-add-photo", for: "sg-photo-input" }, "＋ Add a photo"),
      picker,
      h("p", { class: "sg-error sg-photo-problem", role: "alert", hidden: true }),
      h("p", { class: "sg-hint" }, env.sendUrl ? `Only photos you took or have the right to share. jpg, png, gif, webp or avif, up to ${SEND_LIMITS.photoBytes / 1000000} MB each, at most ${SEND_LIMITS.photos}.` : "Only photos you took or have the right to share. jpg, png, gif, webp or avif, up to 25 MB each."),
    );
  };

  const summaryBox = h("p", { class: "sg-summary", role: "status" });
  const status = h("p", { class: "sg-status", role: "status" });
  const failure = h("div", { class: "sg-failure", role: "alert", hidden: true });
  const errorBox = h("div", { class: "sg-errors", role: "alert" });
  const sending = !!env.sendUrl;
  const submitBtn = h("button", { type: "submit", class: "sg-submit" }, sending ? "Send my suggestion" : "Save my suggestion");
  const refreshSummary = () => {
    const n = changeCount(draft);
    summaryBox.textContent = mode === "message" ? "" : n === 0 ? "You haven't changed anything yet." : `You have made ${n} ${n === 1 ? "change" : "changes"}.`;
    const list = problems(draft, you, sending, env.vocab);
    submitBtn.disabled = !you.agree || list.length > 0 || busy;
    submitBtn.title = list.length ? list[0] : "";
    errorBox.textContent = "";
    if (shown.errors && list.length) errorBox.append(h("ul", {}, list.map((m) => h("li", {}, m))));
  };

  const aboutYou = () =>
    h(
      "section",
      { class: "sg-section" },
      field("sg-source", "How do you know?", you.source, (v) => (you.source = v), { rows: 3, max: LIMITS.note, required: mode !== "message", hint: mode === "message" ? "Only needed when you are suggesting changes." : "For example: “I was there”, “it's on the album sleeve”, or a web address." }),
      field("sg-credit-name", "How would you like to be credited? Name", you.creditName, (v) => (you.creditName = v), { max: LIMITS.person, autocomplete: "name", hint: "Optional. If your suggestion is used, this may be shown on the site." }),
      field("sg-credit-url", "Your web address", you.creditUrl, (v) => (you.creditUrl = v), { max: LIMITS.url, type: "url", inputmode: "url", placeholder: "https://", hint: "Optional. Shown on the site as a link from your name." }),
      field("sg-email", "Email", you.email, (v) => (you.email = v), { max: LIMITS.person, type: "email", autocomplete: "email", hint: EMAIL_HINT }),
      env.sendUrl ? h("div", { class: "sg-trap", "aria-hidden": "true" }, h("label", { for: "sg-website" }, "Leave this empty"), h("input", { id: "sg-website", name: "website", type: "text", tabindex: "-1", autocomplete: "off" })) : null,
      h("label", { class: "sg-agree" }, h("input", { type: "checkbox", id: "sg-agree", checked: you.agree, onchange: (e) => { you.agree = e.target.checked; refreshSummary(); } }), " ", AGREE),
    );

  const forget = async () => {
    try {
      env.storage.removeItem(key);
      for (const ph of draft.photos) await env.photoStore?.remove(`${key}:${ph.id}`);
    } catch {
      // nothing to clean
    }
  };

  /** Saves the suggestion (and its photos) as files in the visitor's downloads folder. */
  const saveAsFiles = async (built) => {
    const text = JSON.stringify(built.submission, null, 2);
    const files = [{ fileName: `suggestion-${built.id}.json`, blob: new Blob([text], { type: "application/json" }) }, ...built.photos];
    for (const f of files) {
      env.download(f.fileName, f.blob);
      await env.wait(350);
    }
    sent = { id: built.id, files: files.map((f) => f.fileName) };
    await forget();
    root.textContent = "";
    root.append(
      h("h1", {}, "Your suggestion is saved"),
      h("p", {}, `It has been saved on this device as ${sent.files.length === 1 ? "a file" : sent.files.length + " files"}, in your downloads folder:`),
      h("ul", {}, sent.files.map((f) => h("li", {}, h("code", {}, f)))),
      h("p", {}, "It has not been sent to anyone yet. Please get the file" + (sent.files.length === 1 ? "" : "s together") + " to the editor. " + NOTICE),
      h("p", {}, h("a", { href: "index.html" }, "Back to the site")),
    );
  };

  /** Posts the suggestion to the owner's script. Resolves to the script's id only if it said ok. */
  const sendToScript = async (built) => {
    const photos = [];
    for (const p of built.photos) photos.push({ name: p.fileName, type: p.blob.type || "", data: await env.toBase64(p.blob) });
    const reply = await env.send(env.sendUrl, { action: "submit", submission: built.submission.submissions[0], photos, trap: (root.querySelector("#sg-website") || {}).value || "" });
    if (reply && reply.ok === true && typeof reply.id === "string" && reply.id) return reply.id;
    const why = reply && reply.ok === false && typeof reply.error === "string" ? reply.error : "";
    throw new Error(why || "The site did not confirm that it got your suggestion.");
  };

  const showSent = async (reference) => {
    sent = { id: reference, files: [] };
    await forget();
    root.textContent = "";
    root.append(
      h("h1", {}, "Thank you: your suggestion has been sent"),
      h("p", {}, "The editor has it. Your reference is ", h("code", {}, reference), "."),
      h("p", {}, NOTICE),
      h("p", {}, h("a", { href: "index.html" }, "Back to the site")),
    );
  };

  const finish = async (ev) => {
    ev.preventDefault();
    if (busy) return;
    shown.errors = true;
    const list = problems(draft, you, sending, env.vocab);
    if (list.length) {
      refreshSummary();
      return;
    }
    const built = buildSubmission(draft, you, env.now(), env.random);
    if (!sending) return saveAsFiles(built);
    busy = true;
    refreshSummary();
    status.textContent = "Sending…";
    try {
      await showSent(await sendToScript(built));
    } catch (err) {
      busy = false;
      status.textContent = "";
      refreshSummary();
      failure.textContent = "";
      failure.hidden = false;
      failure.append(
        h("p", {}, h("strong", {}, "Your suggestion was not sent. "), String(err && err.message ? err.message : err)),
        h("p", {}, "Nothing you wrote has been lost. You can try again, or save it as a file and get it to the editor another way."),
        h("p", {}, h("button", { type: "submit", class: "sg-btn" }, "Try again"), " ", h("button", { type: "button", class: "sg-btn", onclick: () => saveAsFiles(built) }, "Save it as a file instead")),
      );
    }
  };

  const draw = () => {
    root.textContent = "";
    const title = mode === "edit" ? `Suggest a change to “${draft.item.name}”` : mode === "new" ? "Suggest a new article" : "Something else to tell us?";
    const form = h("form", { class: "sg-form", novalidate: true, onsubmit: finish });
    if (sending) form.append(h("p", { class: "sg-notice" }, SEND_NOTICE));
    if (mode === "message") {
      form.append(
        h("section", { class: "sg-section" }, field("sg-message", "Your message", draft.message, (v) => (draft.message = v), { rows: 8, max: LIMITS.note, required: true, hint: "For example: “please take this down”, or anything that isn't a change to an article." })),
      );
    } else {
      form.append(nameBlock(), extraBlock(), propsBlock(), photosBlock());
      form.append(h("section", { class: "sg-section" }, field("sg-message", "Anything else you'd like to say? (optional)", draft.message, (v) => (draft.message = v), { rows: 3, max: LIMITS.note })));
    }
    form.append(aboutYou(), summaryBox, errorBox, status, failure, h("p", {}, submitBtn, " ", h("button", { type: "button", class: "sg-btn", onclick: () => { if (!dirty || env.confirmDiscard()) { for (const ph of draft.photos) env.photoStore?.remove(`${key}:${ph.id}`).catch(() => {}); try { env.storage.removeItem(key); } catch { /* nothing kept */ } env.leave(); } } }, "Start again / cancel")));
    root.append(h("h1", {}, title), dirty ? h("p", { class: "sg-restored" }, "Welcome back: your unsent work is still here.") : null, form);
    refreshSummary();
  };
  draw();
}

function loadDraft(storage, key, mode, item, vocab) {
  try {
    const saved = JSON.parse(storage.getItem(key) || "null");
    if (saved && saved.mode === mode && (mode !== "edit" || (saved.item && item && saved.item.name === item.name))) {
      saved.photos = saved.photos || [];
      saved.props = saved.props || [];
      // Counters restart with every page, so keep new ids away from the saved ones.
      for (const x of [...saved.props, ...saved.photos]) counter = Math.max(counter, parseInt(String(x.id).replace(/\D/g, ""), 10) || 0);
      if (mode === "edit") {
        // The article may have changed since the draft was made: what the visitor saw is what the page says now.
        saved.item = { name: item.name, extra: item.extra || "" };
      }
      return saved;
    }
  } catch {
    // unreadable: start afresh
  }
  return newDraft(mode, item, vocab);
}

function loadYou(storage, key) {
  let saved = {};
  try {
    saved = JSON.parse(storage.getItem(key) || "{}") || {};
  } catch {
    saved = {};
  }
  return { source: saved.source || "", creditName: saved.creditName || "", creditUrl: saved.creditUrl || "", email: saved.email || "", agree: false };
}

/** Keeps unsent photos in IndexedDB (localStorage is too small for them). Every call may fail; the form copes. */
export function idbPhotoStore(indexedDB) {
  let opened;
  const open = () =>
    (opened ||= new Promise((resolve, reject) => {
      const req = indexedDB.open("boothlet-suggest", 1);
      req.onupgradeneeded = () => req.result.createObjectStore("photos");
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    }));
  const run = async (mode, make) => {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("photos", mode);
      const req = make(tx.objectStore("photos"));
      tx.oncomplete = () => resolve(req.result);
      tx.onerror = () => reject(tx.error);
    });
  };
  return {
    get: (k) => run("readonly", (s) => s.get(k)),
    put: (k, blob) => run("readwrite", (s) => s.put(blob, k)),
    remove: (k) => run("readwrite", (s) => s.delete(k)),
  };
}

/** The vocabulary the build wrote into `data-vocab`, or null when missing or unreadable (the form is then free). */
export function readVocab(text) {
  try {
    const v = JSON.parse(text || "null");
    return hasVocab(v) ? v : null;
  } catch {
    return null;
  }
}

/** Starts the page: called once, when suggest.html has loaded this script. */
export function start() {
  const root = document.getElementById("suggest-root");
  if (!root) return;
  const base = location.pathname.replace(/[^/]*$/, "");
  const env = {
    hash: () => location.hash,
    base,
    storage: window.localStorage,
    photoStore: window.indexedDB ? idbPhotoStore(window.indexedDB) : null,
    now: () => new Date(),
    random: Math.random,
    wait: (ms) => new Promise((r) => setTimeout(r, ms)),
    sendUrl: root.getAttribute("data-send-url") || "",
    vocab: readVocab(root.getAttribute("data-vocab")),
    send: async (url, payload) => {
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 90000);
      try {
        // text/plain keeps this a "simple" request: Apps Script answers no preflight.
        const res = await fetch(url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload), signal: ctl.signal, credentials: "omit" });
        if (!res.ok) throw new Error(`The site answered with an error (${res.status}).`);
        return await res.json();
      } catch (err) {
        if (ctl.signal.aborted) throw new Error("The site took too long to answer.");
        throw err instanceof Error && /answered with/.test(err.message) ? err : new Error("We couldn't reach the site that receives suggestions. Check your connection.");
      } finally {
        clearTimeout(timer);
      }
    },
    toBase64: (blob) =>
      new Promise((resolve, reject) => {
        const r = new FileReader();
        r.onload = () => resolve(String(r.result).replace(/^data:[^,]*,/, ""));
        r.onerror = () => reject(r.error);
        r.readAsDataURL(blob);
      }),
    fetchItem: async (slug) => {
      const res = await fetch(`items/${encodeURIComponent(slug)}.json`);
      if (!res.ok) throw new Error(String(res.status));
      return res.json();
    },
    download: (fileName, blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    },
    confirmLeave: (isDirty) => {
      window.addEventListener("beforeunload", (e) => {
        if (isDirty()) {
          e.preventDefault();
          e.returnValue = "";
        }
      });
    },
    confirmDiscard: () => window.confirm("Throw away what you have written so far?"),
    leave: () => {
      location.href = "index.html";
    },
  };
  const go = () => mount(root, env);
  window.addEventListener("hashchange", () => location.reload());
  go();
}

if (typeof document !== "undefined" && document.getElementById("suggest-root") && !globalThis.__SUGGEST_TEST__) start();

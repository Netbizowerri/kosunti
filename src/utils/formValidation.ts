/**
 * Bridges the visual `:user-invalid` state to ARIA so assistive technology
 * receives error feedback at the same moment sighted users do — and only then.
 *
 * Implements the `accessible-error-announcement` / `required-field-feedback`
 * guidance:
 *  - `aria-invalid="false"` until `:user-invalid` matches (Firefox/Safari expose
 *    an empty required field as invalid from page load, so leaving the attribute
 *    unset announces "invalid entry" before any interaction).
 *  - The error message id is listed in `aria-describedby` only while shown; text
 *    referenced by `aria-describedby` is announced even when hidden.
 *  - One polite live region per page announces errors, delayed so it does not
 *    talk over the next field.
 */

/** Any form control that can carry validation state. */
type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

/** List the field's error message (the id in `data-error`) only while shown. */
function linkError(el: Field, shown: boolean): void {
  const errorId = el.dataset.error;
  if (!errorId) return;

  const ids = (el.getAttribute('aria-describedby') || '')
    .split(/\s+/)
    .filter((id) => id && id !== errorId);

  if (shown) ids.push(errorId);

  if (ids.length > 0) el.setAttribute('aria-describedby', ids.join(' '));
  else el.removeAttribute('aria-describedby');
}

let announcer: HTMLElement | null = null;
let announceTimer: ReturnType<typeof setTimeout> | undefined;
let announcedField: Field | null = null;

function getAnnouncer(): HTMLElement {
  if (announcer && announcer.isConnected) return announcer;

  const el = document.createElement('div');
  el.setAttribute('aria-live', 'polite');
  el.className = 'visually-hidden';
  document.body.append(el);
  announcer = el;
  return el;
}

/** Text as a screen reader reads it: icon labels in, aria-hidden text out. */
function spokenText(node: Node): string {
  const copy = node.cloneNode(true) as HTMLElement;
  copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
  copy.querySelectorAll<HTMLElement>('[role="img"][aria-label]').forEach((n) =>
    n.replaceWith(`${n.getAttribute('aria-label')}: `),
  );
  return (copy.textContent ?? '').replace(/\s+/g, ' ').trim();
}

function announceError(el: Field): void {
  const error = el.dataset.error ? document.getElementById(el.dataset.error) : null;
  if (!error) return;

  const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
  const region = getAnnouncer();

  clearTimeout(announceTimer);
  region.textContent = '';
  announcedField = el;

  // Wait until the screen reader has announced the field receiving focus next.
  announceTimer = setTimeout(() => {
    region.textContent = label + spokenText(error);
  }, 500);
}

const flagged = new WeakSet<Field>();
const announced = new WeakSet<Field>();

export function syncAria(target: EventTarget | null, doAnnounce = false): void {
if (!(target instanceof HTMLElement)) return;
if (!target.matches?.('input, select, textarea')) return;
const el = target as Field;

const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
const invalid = supportsUserInvalid
? el.matches(':user-invalid')
: !el.checkValidity() && (flagged.has(el) || el.dataset.touched === 'true');

if (invalid) {
if (doAnnounce && !announced.has(el)) {
announceError(el);
announced.add(el);
}
el.setAttribute('aria-invalid', 'true');
linkError(el, true);
flagged.add(el);
} else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
el.setAttribute('aria-invalid', 'false');
linkError(el, false);
flagged.delete(el);
announced.delete(el);

if (announcedField === el) {
clearTimeout(announceTimer);
if (announcer) announcer.textContent = '';
}
}
}

/** Mark a field as interacted with — used by the non-`:user-invalid` fallback. */
export function markTouched(el: EventTarget | null): void {
  if (el instanceof HTMLElement && el.matches?.('input, select, textarea')) {
    el.dataset.touched = 'true';
  }
}

/** Install the page-level listeners. Returns a teardown function. */
export function initFormValidation(root: ParentNode = document): () => void {
  const fields = root.querySelectorAll('input, select, textarea');
  fields.forEach((el) => syncAria(el));

  const onBlur = (e: Event) => {
    markTouched(e.target);
    syncAria(e.target, true);
  };
  const onInput = (e: Event) => {
    if ((e.target as HTMLElement)?.hasAttribute?.('aria-invalid')) syncAria(e.target);
  };
  const onChange = (e: Event) => {
    markTouched(e.target);
    syncAria(e.target, true);
  };
  // `invalid` does not bubble, hence the capture phase.
  const onInvalid = (e: Event) => {
    announced.add(e.target as Field);
    syncAria(e.target);
  };
  const onReset = (e: Event) => {
    const form = e.target as HTMLFormElement;
    setTimeout(() => {
      Array.from(form.elements).forEach((el) => {
        delete (el as Field).dataset.touched;
        syncAria(el);
      });
    });
  };

  document.addEventListener('blur', onBlur, true);
  document.addEventListener('input', onInput);
  document.addEventListener('change', onChange, true);
  document.addEventListener('invalid', onInvalid, true);
  document.addEventListener('reset', onReset, true);

  return () => {
    document.removeEventListener('blur', onBlur, true);
    document.removeEventListener('input', onInput);
    document.removeEventListener('change', onChange, true);
    document.removeEventListener('invalid', onInvalid, true);
    document.removeEventListener('reset', onReset, true);
  };
}

/**
 * Move focus to the first invalid control after a failed submit, so its error is
 * announced. Native validation does this for you; `novalidate` forms must do it
 * themselves.
 */
export function focusFirstInvalid(form: HTMLFormElement): boolean {
  const controls = Array.from(
    form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
      'input, select, textarea',
    ),
  ).filter((el) => el.willValidate);

  const first = controls.find((el) => !el.checkValidity());
  if (!first) return false;

  first.focus();
  syncAria(first, true);
  return true;
}
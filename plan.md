# plan.md: HOW we will build it

## Files
- index.html: the page. Book form (name, phone), buttons (Book, Cancel, Call next),
  the token list, and a message area. Loads logic.js then ui.js with normal script tags.
- logic.js: the rules only (R1-R6). Pure JavaScript. Must NOT touch the page,
  document, or localStorage. Exports createClinic.
- ui.js: buttons, reading the inputs, showing messages, rendering the token list,
  and saving/loading with localStorage (R7). Calls logic.js, contains no rules.
- tests.html + test-tool.js + tests.js: the given tests T1-T8. Never changed.

## Data
Saved in localStorage under one key, e.g. "clinic-tokens".

Shape in localStorage (JSON):
{
  "nextToken": 5,              // counter, never goes down (R1, R4)
  "tokens": [
    { "token": 1, "name": "Ali",  "phone": "0300-1", "status": "called" },
    { "token": 2, "name": "Sara", "phone": "0300-2", "status": "waiting" },
    { "token": 3, "name": "Omar", "phone": "0300-3", "status": "cancelled" }
  ]
}

- status is exactly "waiting", "called" or "cancelled".
- createClinic({ limit, tokens }) receives the saved tokens; limit default 20.
- Daily count (R3) = tokens where status is "waiting" or "called".

## Functions
logic.js — createClinic({ limit, tokens }) returns an object:
- book({ name, phone }) -> { ok: true, token: n } or { ok: false, error: "..." }
  Checks in order: name and phone present (R1), no other waiting token with the
  same phone (R2), daily count under limit (R3). New token = nextToken, counter +1 (R1).
- cancel(token) -> { ok: true } or { ok: false, error: "..." }
  Token must exist and be waiting (R4). Sets status "cancelled". Counter unchanged.
- callNext() -> { ok: true, token: n } or { ok: false, error: "..." }
  Lowest waiting token, status becomes "called" (R5). No waiting -> refuse (R6).
- getTokens() -> array of { token, name, phone, status } sorted by token number.
Every refusal returns { ok: false, error: "clear message" } and changes nothing (R6).

ui.js — page only, no rules:
- loadState() / saveState() with localStorage (R7).
- render() draws the token list and the current message.
- Button handlers call logic.js and show the returned error when ok is false.

## How we will test
- Open tests.html in the browser: the 8 given tests T1-T8 must pass.
- Do one task at a time from tasks.md, run tests.html after each task, stop for review.
- Manual checks in index.html: book twice with the same phone (refused),
  book 21 times (21st refused), cancel a called token (refused),
  call next with nobody waiting (clear message), refresh the page (data stays).
- Do not change test-tool.js, tests.html or tests T1-T8.

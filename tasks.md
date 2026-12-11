# tasks.md: small steps in order

Do one task at a time. Stop after each task so it can be checked.
Run tests.html after every task. Do not change T1-T8.

- [x] Task 1 (R1): In logic.js, create createClinic({ limit, tokens }) with book()
      that requires name and phone and hands out tokens 1, 2, 3...
      Check: T1 and T2 pass in tests.html.
- [x] Task 2 (R2, R3): Add the refusal rules to book(): one waiting token per
      phone number, and the daily limit (default 20, cancelled not counted).
      Check: T3 and T4 pass; T1 and T2 still pass.
- [x] Task 3 (R4, R1): Add cancel() and keep the token counter never going down
      so a cancelled number is never reused.
      Check: T5 and T6 pass; earlier tests still pass.
- [x] Task 4 (R5, R6): Add callNext() (lowest waiting token becomes called) and
      make every refusal return { ok: false, error: "clear message" }.
      Check: T7 and T8 pass; all T1-T8 pass.
- [x] Task 5 (R7): In ui.js, save and load the tokens with localStorage, and
      rebuild the clinic from the saved data on page load.
      Check: book two patients, refresh the page, the list and statuses are the same.
- [x] Task 6 (R1, R6): Build index.html and the ui.js buttons: book form,
      cancel, call next, token list with status, and a message area for errors.
      Check: each button shows the logic.js message; page works with empty inputs.
- [x] Task 7 (R3, R6, manual): Check the full flow by hand: same phone twice is
      refused, booking 21 is refused, cancel a called token is refused,
      call next with nobody waiting shows a clear message.
      Check: nothing changes on the page when an action is refused.
- [x] Task 8 (R7): Final pass: all T1-T8 pass and the data survives a refresh
      with a full day of tokens.
      Check: tests.html all green, index.html refresh keeps everything.

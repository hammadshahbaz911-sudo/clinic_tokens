// logic.js: the rules only (R1-R6).
// No page, no document, no localStorage in this file.

function createClinic(options) {
  const opts = options || {};
  const limit = typeof opts.limit === "number" ? opts.limit : 20;
  const tokens = Array.isArray(opts.tokens)
    ? opts.tokens.map(function (t) {
        return { token: t.token, name: t.name, phone: t.phone, status: t.status };
      })
    : [];
  // Counter never goes down, so a cancelled number is never reused (R1, R4).
  let nextToken = 1;
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i].token >= nextToken) nextToken = tokens[i].token + 1;
  }

  // Daily count (R3): waiting + called count, cancelled does not.
  function dailyCount() {
    let n = 0;
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i].status === "waiting" || tokens[i].status === "called") n++;
    }
    return n;
  }

  // R1: a booking needs a name and a phone number. Tokens start at 1, up by 1.
  function book(person) {
    const p = person || {};
    const name = typeof p.name === "string" ? p.name.trim() : "";
    const phone = typeof p.phone === "string" ? p.phone.trim() : "";
    if (!name || !phone) {
      return { ok: false, error: "Name and phone are required" };
    }
    // R2: one phone number cannot have two waiting tokens.
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i].phone === phone && tokens[i].status === "waiting") {
        return { ok: false, error: "This phone number already has a waiting token" };
      }
    }
    // R3: the daily limit counts waiting + called, cancelled tokens do not count.
    if (dailyCount() >= limit) {
      return { ok: false, error: "Limit reached" };
    }
    const token = nextToken;
    nextToken = nextToken + 1;
    tokens.push({ token: token, name: name, phone: phone, status: "waiting" });
    return { ok: true, token: token };
  }

  // R4: only a waiting token can be cancelled. The counter never goes down,
  // so a cancelled number is never used again.
  function cancel(tokenNumber) {
    const n = Number(tokenNumber);
    if (!Number.isInteger(n) || n <= 0) {
      return { ok: false, error: "Unknown token number" };
    }
    let found = null;
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i].token === n) { found = tokens[i]; break; }
    }
    if (!found) {
      return { ok: false, error: "Token " + tokenNumber + " does not exist" };
    }
    if (found.status !== "waiting") {
      return { ok: false, error: "Only a waiting token can be cancelled" };
    }
    found.status = "cancelled";
    return { ok: true };
  }

  // R5, R6: call the lowest waiting token, or refuse without changing anything.
  function callNext() {
    let next = null;
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i].status === "waiting" &&
          (!next || tokens[i].token < next.token)) {
        next = tokens[i];
      }
    }
    if (!next) {
      return { ok: false, error: "Nobody is waiting" };
    }
    next.status = "called";
    return { ok: true, token: next.token };
  }

  // Read-only view of the tokens, sorted by token number.
  function getTokens() {
    return tokens
      .map(function (t) {
        return { token: t.token, name: t.name, phone: t.phone, status: t.status };
      })
      .sort(function (a, b) { return a.token - b.token; });
  }

  return {
    book: book,
    cancel: cancel,
    callNext: callNext,
    getTokens: getTokens
  };
}

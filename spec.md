# spec.md: WHAT we are building

## Goal
A small clinic has patients crowding the desk and arguing about their turn.
We build one simple page that gives each patient a token number and calls
the next patient, so the order is clear, fair and visible to everyone at
the desk. The receptionist (not the patients) uses the page.

## Features
- Book a token: enter name and phone number, receive the next token number.
- Cancel a token: only a waiting token can be cancelled.
- Call the next patient: picks the lowest waiting token and marks it called.
- Show all tokens in a list with their status: waiting, called or cancelled.
- Show a clear message whenever an action is refused or nobody is waiting.
- Save the data so it is still there after refreshing the page (localStorage).

## Rules
(Same numbers as client-brief.md.)
- R1: A booking needs a name and a phone number. Tokens start at 1 and go up by 1.
- R2: One phone number cannot have two waiting tokens. After being called or cancelled, the patient can book again.
- R3: The daily limit is 20 patients. Cancelled tokens do not count. Called patients do count.
- R4: Only a waiting token can be cancelled. A cancelled number is never used again (the counter never goes down).
- R5: "Call next" picks the lowest waiting token and marks it called.
- R6: If something is refused, or nobody is waiting, nothing changes and the page shows a clear message.
- R7: The data is still there after refreshing the page.

## Edge cases
- Empty name or empty phone on booking -> refuse with "Name and phone are required" (R1, R6).
- Same phone books while it already has a waiting token -> refuse with a clear message (R2, R6).
- Booking when 20 patients already count (called + waiting, cancelled excluded) -> refuse with "Limit reached" (R3, R6).
- Cancel a token number that does not exist -> refuse with a clear message (R6).
- Cancel a token that is already called or already cancelled -> refuse (R4, R6).
- "Call next" when nobody is waiting -> refuse with "Nobody is waiting" and nothing changes (R5, R6).
- Refresh the page -> tokens, statuses and the counter are restored from localStorage (R7).
- Corrupt or missing saved data -> start as if nothing was booked, never crash (R7).
- Unknown token number typed for cancel (e.g. 0, negative, non-number) -> refuse, nothing changes (R6).

## Not included
- Login or accounts.
- Sending SMS.
- Automatic new day / resetting for a new day. This version is for one day only.
- Printing, multiple counters, doctors, appointments.

## Change log
- Version 1: first version, built from client-brief.md.

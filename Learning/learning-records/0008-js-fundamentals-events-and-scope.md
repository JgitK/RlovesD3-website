# JS fundamentals: the user can now wire events, debug a broken script, and explain scope, but skips confidence ratings

On 2026-11-23, on machine JCCNBK159604, the user worked through the React Graph Gallery lesson "JavaScript fundamentals" and its 7 practice exercises. They did the exercises before the session. The coaching session reviewed them and then went deeper on Exercise 2.

**Exercise review:**
- Passed: 1 (textContent), 3 (script placement), 4 (barplot color), 5 (Lodash CDN plus `.join`), 6 (display toggle), and 7 (borderRadius).
- Failed: Exercise 2 (inline JS → `<script>` plus `addEventListener`). The script had three problems:
  1. There was no `addEventListener`, so the styles ran on page load.
  2. The `.style...` lines followed a `;` with nothing in front of them, and there was a stray `"`. This is a syntax error, so the whole script dies.
  3. The script styled `btn` when it should have styled `text`.
- The user diagnosed problems 1 and 2 on their own. Problem 3 needed a hint to re-read the task. Then they rebuilt the script correctly from a blank file, using a variable. They left out `</script>`, but that might have been a pasting mistake.

**Analogy (an extension of the house analogy):**
- HTML is the blueprint, and the DOM is the house the browser builds from it.
- JavaScript is a handyman who changes the finished house.
- `getElementById` is a room's unique nameplate.
- `addEventListener` is a note telling the handyman to do the work "when this doorbell rings."
- This also explains why the script goes at the bottom: otherwise the handyman shows up before the house is built.

**Predictions:**
- *Code outside the listener:* half right. They knew the code wouldn't wait for the click. They missed that it runs immediately when the page loads.
- *Surprise:* the coach expected `text is not defined`. Instead, the border appeared, because elements with an `id` become global variables. After the user renamed the id to `msg`, the console showed `ReferenceError: text is not defined`. This confirmed `const` scope.
- *Does the listener still work after a later crash?* Yes, and they were right. Their reason ("it's in the listener") was incomplete. The listener works because it was attached before the line that crashed. An error stops only the code after it.

**Weak spots:**
- **Reading what the task asks for.** They styled the wrong element. Re-read the target element before writing code.
- **Confidence ratings.** They left them out 3 times and gave a 3.75 when unprompted. Keep asking for one with every answer.
- **Execution order and how far an error reaches.** This is new. Probe it again.

**Glossary to add (merge GLOSSARY.md first):**
- **DOM:** the browser's tree of the page's elements, built from HTML. JS reads and changes it.
- **Event listener:** `el.addEventListener("click", fn)` runs `fn` later, each time the event happens.
- **Scope:** a `const`/`let` exists only inside the `{ }` where it was declared.
- **Syntax error:** code the browser can't parse. Nothing in that `<script>` runs.

**Next:**
- Warm-up: ask whether code outside a listener runs on load, and what happens when the error comes before `addEventListener`.
- Change the data in the Exercise 4 barplot. It bridges to D3's data join.
- Write `about.css` from CSS Lesson 3. It's still outstanding.
- Then go on to the next course lesson (JS syntax).

# 48-hour approval rule

- A client's Sim alone schedules a post that is due 48 hours or more after the Sim.
- A post due sooner also needs André's Sim.
- André is told about every client Sim and can stop the post with Ajuste until it goes out.
- Owen's own posts (`@owenstrategy`) need no Sim. Ajuste still stops them.
- Editing the post means the Sim has to be given again. A new date is checked against the 48 hours again.
- Only scheduled posts publish, and one more than 6 hours late waits for a new date.

Test: `node --test tools/regra48h/test.mjs`

## Not wired yet

The Studio engine's source is not in this repository, so nothing calls this file and merging it changes no behaviour.
The engine has to:

1. Run `evaluate(post)` when an answer is saved, and set the post to scheduled only on `cleared`.
2. Send `noticeFor(post)` to André when a client's Sim is saved. The delivery channel is not chosen.
3. Run `mayPublish(post)` right before publishing.
4. Pass `at` as ISO 8601 with a zone. Answers without one are ignored on purpose.

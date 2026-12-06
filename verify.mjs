import assert from "node:assert/strict";
import activate from "./mods/delivery-check.mjs";

let command;
const unregister = () => {};
const registered = activate({
  capabilities: { commands: true },
  commands: { register(entry) { command = entry; return unregister; } },
});
assert.equal(registered, unregister);
assert.equal(command.id, "giky-delivery-check");
for (const [args, output] of [
  ["succeeded 3 3", "All expected assets have been verified. The handoff is ready for operator approval."],
  ["succeeded 3 2", "Hold the handoff. Verified 2 of 3 expected assets."],
  ["needs_review 3 0", "Send to an operator for review."],
  ["failed 3 0", "Inspect the task failure before any handoff."],
  ["succeeded 2 3", "Check the expected and verified asset counts."],
  ["succeeded 1 https://example.invalid/asset", "Usage: /giky-delivery-check <status> <expected-assets> <verified-assets>"],
  ["surprise 2 0", "Unrecognized task status. Check the source observation."],
]) {
  assert.deepEqual(command.run({ args }), { type: "output", output });
}
assert.equal(activate({ capabilities: { commands: false } }), undefined);
console.log("Seven synthetic delivery decisions returned local output with no model prompt.");

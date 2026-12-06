const guidance = new Map([
  ["waiting", "Wait for processing."],
  ["needs_review", "Send to an operator for review."],
  ["failed", "Inspect the task failure before any handoff."],
]);

const usage = "Usage: /giky-delivery-check <status> <expected-assets> <verified-assets>";
const count = /^(?:0|[1-9][0-9]{0,3})$/;

export default function activate(letta) {
  if (!letta.capabilities.commands) return;
  return letta.commands.register({
    id: "giky-delivery-check",
    description: "Check delivery completeness from an existing Giky task observation",
    args: "<status> <expected-assets> <verified-assets>",
    run(ctx) {
      const fields = ctx.args.trim().split(/\s+/);
      const [status, expectedText, verifiedText] = fields;
      if (fields.length !== 3 || !count.test(expectedText) || !count.test(verifiedText)) {
        return { type: "output", output: usage };
      }
      const expected = Number(expectedText);
      const verified = Number(verifiedText);
      if (expected === 0 || verified > expected) {
        return { type: "output", output: "Check the expected and verified asset counts." };
      }
      if (guidance.has(status)) {
        return { type: "output", output: guidance.get(status) };
      }
      if (status !== "succeeded") {
        return { type: "output", output: "Unrecognized task status. Check the source observation." };
      }
      return {
        type: "output",
        output: verified === expected
          ? "All expected assets have been verified. The handoff is ready for operator approval."
          : `Hold the handoff. Verified ${verified} of ${expected} expected assets.`,
      };
    },
  });
}

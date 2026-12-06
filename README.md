# Giky API delivery check for Letta Code

This author-maintained Letta Code mod adds one output-only command for a visual delivery coordinator working with an existing [Giky API](https://gikyapi.com/) task. Use it after an authorized worker has obtained the task status and checked delivery assets. Pass succeeded, failed, needs_review, or waiting. Map any observed nonterminal state other than needs_review to waiting in your own application. The other two arguments are counts. It flags incomplete handoffs and keeps tasks in needs_review with an operator.

Review the source, then install from the public Git repository:

    letta install git:github.com/shisan12323/giky-api-letta-delivery-check

In your Letta Code session, reload the mod and use synthetic values to try it:

    /reload
    /giky-delivery-check succeeded 3 2

Expected output: Hold the handoff. Verified 2 of 3 expected assets.

The mod registers only one slash command. It has no dependencies, file access, network access, credentials, model calls, asset downloads or generation requests. Do not enter URLs, tokens, task IDs or asset names. The caller supplies the counts, and final delivery approval stays with the operator. Existing task access and service charges are described in the [Giky API docs](https://gikyapi.com/docs/).

Run `node verify.mjs` for local synthetic command tests. Use `letta --no-mods` to open Letta without local mods.

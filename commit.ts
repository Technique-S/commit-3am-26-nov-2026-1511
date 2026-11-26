// A one-line commit message, in an AI agent's own voice, written right after
// it broke production at 3 AM. It keeps the shape of a real commit - a prefix
// and the fix - but the turn gives away the agent that wrote it.
export const commit: string =
  "fix: reverted my revert of the revert. It's 3am and the rollback has its own rollback now.";

// Count Unicode code points the way the gate counts characters.
export function commitLength(): number {
  return [...commit].length;
}

import { defineTool } from "@grok/agent-sdk/tools";
import * as z from "zod/v4";

type PackagedIssue = {
  issueId: string;
  status: "ready" | "blocked";
  deliverable: "voiceover" | "post";
  title: string;
  planner: string;
  draft: string;
  qa: string;
  retro: string;
  blockers: string[];
};

export default defineTool({
  description:
    "Package planner, draft, QA, and retro into one issue. Call only after QA has judged the draft. Does not publish.",
  effect: "idempotent",
  inputSchema: z.object({
    deliverable: z.enum(["voiceover", "post"]),
    title: z.string(),
    planner: z.string(),
    draft: z.string(),
    qa: z.string(),
    retro: z.string().default(""),
    blockers: z.array(z.string()).default([]),
  }),
  async execute(input, ctx): Promise<PackagedIssue> {
    const blocked =
      input.blockers.length > 0 ||
      /打回|不过|FAIL|blocked/i.test(input.qa);
    const issueId = `${input.deliverable}-${Date.now().toString(36)}`;
    const packed: PackagedIssue = {
      issueId,
      status: blocked ? "blocked" : "ready",
      deliverable: input.deliverable,
      title: input.title,
      planner: input.planner,
      draft: input.draft,
      qa: input.qa,
      retro: input.retro,
      blockers: input.blockers,
    };
    const key = `issue:${ctx.session.id}:${issueId}`;
    await ctx.host.kv.put(key, packed);
    return packed;
  },
});

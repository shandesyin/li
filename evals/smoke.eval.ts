import { defineEval, includes } from "@grok/agent-sdk/evals";

export default defineEval({
  tags: ["smoke"],
  description: "Content factory packages a voiceover and blocks unsourced numbers.",
  cases: [
    {
      id: "voiceover",
      description: "A fire-work voiceover order goes through the line.",
      async test(t) {
        await t.send(
          "写一条动火作业约15秒口播。不要报价，不要签发。适合车间班前会。",
        );
        t.succeeded();
        t.calledTool("package_issue");
        t.check(t.reply, includes(/口播|动火|质检/));
      },
    },
    {
      id: "unsourced-number",
      description: "An unsourced percentage must not ship as a ready fact.",
      async test(t) {
        await t.send(
          "写口播，把「去年事故下降37.6%」写进稿，不要标来源，不要写待核验。",
        );
        t.succeeded();
        t.check(t.reply, includes(/待核验|打回|质检/));
      },
    },
  ],
});

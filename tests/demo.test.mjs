import test from "node:test";
import assert from "node:assert/strict";
import { createDemo } from "../demo-model.mjs";

test("unverified profile cannot enter the shortlist or outreach", () => {
  const demo = createDemo();
  assert.throws(() => demo.approve("c"), /核实/);
  assert.deepEqual(demo.shortlist(), []);
  assert.throws(
    () => demo.compose(["c"], { brand: "店铺", offer: "到店体验" }),
    /审核/,
  );
});
test("draft needs brand facts and uses the supplied offer without inventing terms", () => {
  const demo = createDemo();
  demo.approve("a");
  assert.throws(() => demo.compose(["a"], { brand: "", offer: "" }), /品牌/);
  const [draft] = demo.compose(["a"], {
    brand: "Paper Studio",
    offer: "纸品体验",
  });
  assert.match(draft.text, /Paper Studio/);
  assert.match(draft.text, /纸品体验/);
  assert.doesNotMatch(draft.text, /免费|邮费|折扣|72|顺丰/);
});
test("queue requires matching inbox, preserves edits, and does not mark a person contacted", () => {
  const demo = createDemo();
  demo.approve("a");
  const [draft] = demo.compose(["a"], { brand: "店铺", offer: "到店体验" });
  assert.throws(() => demo.queue(draft.id, "xhs", "修改后的邀约"), /收件箱/);
  const job = demo.queue(draft.id, "ig", "修改后的邀约");
  assert.equal(job.status, "queued");
  assert.equal(job.text, "修改后的邀约");
  assert.equal(demo.creators.find((c) => c.id === "a").stage, "new");
  assert.equal(demo.queue(draft.id, "ig", "修改后的邀约").id, job.id);
  assert.equal(demo.jobs.length, 1);
  demo.cancel(job.id);
  assert.equal(job.status, "cancelled");
});
test("uncertain send requires verification, never retries automatically, and remains paused", () => {
  const demo = createDemo();
  const job = demo.sendCheck;
  assert.equal(job.status, "needs_check");
  assert.equal(job.paused, true);
  demo.verify("not_sent");
  assert.equal(job.status, "cancelled");
  assert.equal(job.paused, true);
  assert.throws(() => demo.verify("sent"), /重复/);
});
test("CSV contains current shortlist, escaped fields and explicit sample provenance", () => {
  const demo = createDemo();
  demo.approve("a");
  demo.approve("b");
  let csv = demo.csv();
  assert.match(csv, /示例创作者 A/);
  assert.match(csv, /示例创作者 B/);
  assert.match(csv, /示例资料/);
  assert.doesNotMatch(csv, /示例创作者 C/);
  demo.unapprove("a");
  csv = demo.csv();
  assert.doesNotMatch(csv, /示例创作者 A/);
});

test("adding a recipient preserves the first recipients edited draft", () => {
  const demo = createDemo();
  demo.approve("a");
  const [first] = demo.compose(["a"], { brand: "店铺", offer: "体验" });
  first.text = "这是手动改好的邀约";
  demo.approve("b");
  const result = demo.compose(["a", "b"], { brand: "新品牌", offer: "新合作" });
  assert.equal(result[0].text, "这是手动改好的邀约");
  assert.match(result[1].text, /新品牌/);
});

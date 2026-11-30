import { createDemo } from "./demo-model.mjs";

const $ = (selector) => document.querySelector(selector);
const esc = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const DEFAULT_REPLY =
  "可以的，下周三 14:00–17:00 可以预约到店。你方便几点过来？";
let replyText = DEFAULT_REPLY;
const platform = {
  instagram: "Instagram",
  xiaohongshu: "小红书",
  tiktok: "TikTok",
};
let demo = createDemo(),
  filter = "all",
  reviewId = "a",
  selected = new Set(),
  activeCase = "reply",
  budgetNote = "",
  budgetState = "waiting";
const feedback = (text) => ($("#demo-feedback").textContent = text);
function download(name, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function renderCreators() {
  const rows = demo.creators.filter(
    (c) =>
      filter === "all" ||
      (filter === "email" && c.email) ||
      (filter === "shortlist" && c.approved),
  );
  $("#demo-creators").innerHTML = rows.length
    ? rows
        .map(
          (c) =>
            `<div class="demo-creator-row"><div class="demo-creator-name"><label><input type="checkbox" data-demo-select="${c.id}" aria-label="选择${c.name}" ${c.approved ? "" : "disabled"} ${selected.has(c.id) ? "checked" : ""}><span><strong>${esc(c.name)}</strong><small>${platform[c.platform]} · ${c.location === "未知" ? "地区待核实" : "墨尔本"}${c.email ? " · 有邮箱" : ""}</small></span></label></div><span class="demo-number">${(c.followers / 10000).toFixed(1)} 万</span><button type="button" class="demo-link" aria-label="审核资料：${esc(c.name)}" data-demo-review="${c.id}">${c.approved ? "已通过 · 查看" : "审核资料"}</button></div>`,
        )
        .join("")
    : '<p class="demo-empty">短名单还是空的。审核通过后，候选人会出现在这里。</p>';
  $("#demo-count-shortlist").textContent = demo.shortlist().length;
  $("#demo-result-count").textContent =
    `当前显示 ${rows.length} 位 · 示例资料中 2 位有地区依据，1 位待核实`;
  $("#demo-export").disabled = !demo.shortlist().length;
  $("#demo-compose-button").disabled = !selected.size;
  $("#demo-selection").textContent = selected.size
    ? `已选 ${selected.size} 位已审核对象 · 还未联系`
    : "先审核并通过一位创作者";
  document
    .querySelectorAll("[data-demo-filter]")
    .forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.demoFilter === filter)),
    );
}
function renderReview(focus = false) {
  const c = demo.creators.find((c) => c.id === reviewId);
  $("#demo-review").innerHTML =
    `<p class="demo-overline">资料审核 / 示例</p><h3 tabindex="-1">${esc(c.name)}</h3><dl class="review-facts"><dt>账号</dt><dd>@${c.handle}</dd><dt>粉丝</dt><dd>${(c.followers / 10000).toFixed(1)} 万</dd><dt>地区</dt><dd>${c.location === "未知" ? "未知，需继续核实" : "Melbourne"}</dd><dt>商务邮箱</dt><dd>${c.email || "未找到"}</dd><dt>来源</dt><dd>${esc(c.source)}</dd><dt>合作状态</dt><dd>未联系</dd></dl><p class="review-evidence">${esc(c.evidence)}</p><div class="review-actions"><button type="button" class="demo-primary" data-demo-approve="${c.id}" ${!c.verified || c.approved ? "disabled" : ""}>${c.approved ? "已审核通过" : "通过并审核下一位"}</button>${c.approved ? `<button type="button" class="demo-link" data-demo-unapprove="${c.id}">移出短名单</button>` : ""}</div>${!c.verified ? '<p class="demo-small">资料不足时继续核实，不用一个猜测填满名单。</p>' : ""}`;
  if (focus) $("#demo-review h3").focus({ preventScroll: true });
}
function renderDrafts() {
  const host = $("#demo-drafts");
  host.hidden = !demo.drafts.length;
  host.innerHTML = `<header class="delivery-heading"><div><p class="demo-overline">任务交付 / 可继续编辑</p><h3>邀约草稿与联系安排</h3></div><button type="button" class="demo-link" id="demo-download-drafts">下载草稿 Markdown</button></header>${demo.drafts
    .map((d) => {
      const c = demo.creators.find((c) => c.id === d.creatorId),
        job = demo.jobs.find(
          (j) => j.draftId === d.id && j.status === "queued",
        );
      return `<form class="draft-row" data-draft-form="${d.id}"><div><h4>${esc(c.name)}</h4><p class="demo-small">${platform[c.platform]} · ${c.approved ? "已审核，尚未联系" : "已移出短名单"}</p><label class="draft-channel-label">使用收件箱<select name="inbox" aria-label="${c.name}的联系收件箱" required><option value="">选择对应收件箱</option>${demo.inboxes.map((i) => `<option value="${i.id}" ${d.inboxId === i.id || job?.inbox === i.name ? "selected" : ""}>${i.name}</option>`).join("")}</select></label></div><div><label class="sr-only" for="text-${d.id}">${c.name}的邀约草稿</label><textarea id="text-${d.id}" data-draft-text="${d.id}" rows="4" maxlength="2000" ${job ? "disabled" : ""} required>${esc(d.text)}</textarea><div class="draft-actions"><button type="submit" class="demo-primary" ${job || !c.approved ? "disabled" : ""}>${job ? "已加入演示待发" : "核对并加入演示待发"}</button><button type="button" class="demo-link" data-draft-copy="${d.id}">复制草稿</button><span class="demo-small" role="status" tabindex="-1" data-draft-status="${d.id}">${job ? "队列已就绪，未发送" : ""}</span></div></div></form>`;
    })
    .join("")}`;
}
function renderOutbox() {
  $("#demo-outbox").innerHTML = demo.jobs.length
    ? demo.jobs
        .map(
          (j) =>
            `<div class="outbox-row"><div><strong>${esc(demo.creators.find((c) => c.id === j.creatorId)?.name || "示例对话")}</strong><small>${esc(j.inbox)}</small></div><p>${esc(j.text)}</p><div><span class="outbox-status">${j.status === "cancelled" ? "已取消 · 未发送" : "等待网页核对 · 未发送"}</span>${j.status === "queued" ? `<button type="button" class="demo-link" data-demo-cancel="${j.id}">取消发送</button>` : ""}</div></div>`,
        )
        .join("")
    : '<p class="demo-empty">还没有待发任务。可以从上面的邀约草稿加入，或体验一条常规回复。</p>';
}
function renderDuty(focus = false) {
  const host = $("#duty-detail");
  if (activeCase === "reply") {
    const job = demo.jobs.find(
      (j) => j.id === "reply-demo" && j.status === "queued",
    );
    host.innerHTML = `<p class="demo-overline">工位 / 常规询问</p><h3 tabindex="-1">对方问：下周三可以来体验吗？</h3><dl class="duty-context"><dt>知识依据 / 示例</dt><dd>品牌资料已确认：周三 14:00–17:00 可预约到店。</dd><dt>推进目标</dt><dd>确认对方方便的时间，再继续核对预约安排。</dd></dl><label class="reply-label" for="demo-reply">准备好的回复</label><textarea id="demo-reply" rows="3" maxlength="2000" ${job ? "disabled" : ""}>${esc(replyText)}</textarea><div class="duty-actions"><button type="button" class="demo-primary" id="demo-queue-reply" ${job ? "disabled" : ""}>${job ? "已加入演示待发" : "加入演示待发"}</button><span class="demo-small">回复准备好后进入队列，不直接显示为已发送。</span></div>`;
  } else if (activeCase === "budget") {
    host.innerHTML = `<p class="demo-overline">需要你处理 / 超出剧本</p><h3 tabindex="-1">对方提出了付费报价。</h3><blockquote>「图文和短视频一起，报价 $1,200 AUD。」</blockquote><dl class="duty-context"><dt>当前剧本 / 示例</dt><dd>只沟通到店体验；付费合作由你决定，助手不能代为承诺。</dd><dt>当前状态</dt><dd>${budgetState === "waiting" ? "已暂停自动推进，等待你的决定" : budgetState === "deferred" ? "暂不处理，会话保持暂停" : "已记录补充要求，等待助手继续准备"}</dd></dl>${budgetState === "waiting" ? `<label class="reply-label" for="demo-budget-note">给助手捎句话</label><textarea id="demo-budget-note" rows="2" placeholder="例如：这次先不承诺预算，问问是否愿意先到店体验">${esc(budgetNote)}</textarea><div class="duty-actions"><button type="button" class="demo-primary" id="demo-budget-resume">补充要求，交还助手</button><button type="button" class="demo-link" id="demo-budget-defer">暂不处理</button></div>` : '<p class="demo-small">演示已记录这个决定，没有向对方发送消息。重新体验可恢复初始状态。</p>'}`;
  } else {
    const checked = demo.sendCheck.status !== "needs_check";
    host.innerHTML = `<p class="demo-overline">需要你核对 / 发送结果不确定</p><h3 tabindex="-1">没有收到确定的发送结果。</h3><p class="duty-explanation">真实产品会停止后续操作，请你回到网页核对。这里演示核对后的两种记录，不会重发。</p><blockquote>${esc(demo.sendCheck.text)}</blockquote><dl class="duty-context"><dt>记录状态</dt><dd>${!checked ? "待核对" : demo.sendCheck.status === "sent" ? "演示记录：确认已发送" : "演示记录：确认未发送"}</dd><dt>会话状态</dt><dd>保持暂停，不自动重试</dd></dl>${!checked ? '<div class="duty-actions"><button type="button" class="demo-primary" data-verify-send="sent">确认已发送</button><button type="button" class="demo-link" data-verify-send="not_sent">确认未发送</button></div>' : '<p class="demo-small">核对结果已记录。只有明确恢复跟进后，产品才会继续处理这段会话。</p>'}`;
  }
  if (activeCase === "budget" && budgetState === "resumed") {
    const note = document.createElement("p");
    note.className = "duty-explanation";
    note.textContent = "交给助手的要求：" + budgetNote;
    host.append(note);
  }
  document
    .querySelectorAll("[data-duty-case]")
    .forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.dutyCase === activeCase)),
    );
  if (focus) host.querySelector("h3").focus({ preventScroll: true });
}
let activeDoc = "facts";
function renderDoc() {
  const brand = $("#demo-brand").value.trim() || "待补充",
    offer = $("#demo-offer").value.trim() || "待补充";
  const docs = {
    facts: {
      title: "品牌资料",
      lines: [
        `品牌名称：${brand}`,
        `合作方式：${offer}`,
        "这两项就是本次邀约草稿的事实来源；没有填写的安排不会补写。",
      ],
    },
    limits: {
      title: "合作底线",
      lines: [
        "本示例只沟通到店体验。",
        "遇到付费报价或合同条件，暂停自动推进，交给你决定。",
        "发送结果不明确时先核对网页，不自动重试。",
      ],
    },
    voice: {
      title: "说话风格",
      lines: [
        "自然称呼对方，说明品牌与合作方式。",
        "每次确认一个细节，不反复催促。",
        "缺少事实就先询问，不擅自承诺优惠、赠品或档期。",
      ],
    },
  };
  const doc = docs[activeDoc];
  $("#demo-document").innerHTML =
    `<p class="demo-overline">演示内容</p><h4>${doc.title}</h4><ul>${doc.lines.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
  document
    .querySelectorAll("[data-demo-doc]")
    .forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.demoDoc === activeDoc)),
    );
}
function refresh() {
  renderCreators();
  renderReview();
  renderDrafts();
  renderOutbox();
  renderDuty();
  renderDoc();
}
$("#demo-creators").addEventListener("click", (e) => {
  const b = e.target.closest("[data-demo-review]");
  if (b) {
    reviewId = b.dataset.demoReview;
    renderReview(true);
  }
});
$("#demo-creators").addEventListener("change", (e) => {
  const id = e.target.dataset.demoSelect;
  if (!id) return;
  if (e.target.checked) selected.add(id);
  else selected.delete(id);
  renderCreators();
  $(`[data-demo-select="${id}"]`)?.focus({ preventScroll: true });
});
$("#demo-review").addEventListener("click", (e) => {
  const a = e.target.closest("[data-demo-approve]"),
    r = e.target.closest("[data-demo-unapprove]");
  if (a) {
    const id = a.dataset.demoApprove;
    try {
      demo.approve(id);
      selected.add(id);
      feedback(
        `${demo.creators.find((c) => c.id === id).name}已通过演示审核，加入短名单；尚未联系。`,
      );
      reviewId = demo.creators.find((c) => !c.approved)?.id || id;
    } catch (err) {
      feedback(err.message);
    }
  } else if (r) {
    demo.unapprove(r.dataset.demoUnapprove);
    selected.delete(r.dataset.demoUnapprove);
    feedback("已移出短名单，已有草稿与任务记录仍然保留。");
  } else return;
  renderCreators();
  renderReview(true);
  renderDrafts();
});
document.querySelectorAll("[data-demo-filter]").forEach((b) =>
  b.addEventListener("click", () => {
    filter = b.dataset.demoFilter;
    renderCreators();
  }),
);
$("#demo-export").addEventListener("click", () => {
  download("Kuplo-短名单-演示.csv", demo.csv(), "text/csv;charset=utf-8");
  feedback("已下载当前短名单 CSV，包含账号、平台、地区、邮箱与示例来源。");
});
$("#demo-compose").addEventListener("submit", (e) => {
  e.preventDefault();
  try {
    demo.compose([...selected], {
      brand: $("#demo-brand").value,
      offer: $("#demo-offer").value,
    });
    renderDrafts();
    feedback("草稿已准备好。可以编辑、下载，再选择对应收件箱；还没有发送。");
    $("#demo-drafts").scrollIntoView({ block: "center", behavior: "smooth" });
  } catch (err) {
    feedback(err.message);
  }
});
$("#demo-drafts").addEventListener("input", (e) => {
  const id = e.target.dataset.draftText;
  if (id) demo.drafts.find((d) => d.id === id).text = e.target.value;
});
$("#demo-drafts").addEventListener("change", (e) => {
  const form = e.target.closest("[data-draft-form]");
  if (form && e.target.name === "inbox")
    demo.drafts.find((d) => d.id === form.dataset.draftForm).inboxId =
      e.target.value;
});
$("#demo-drafts").addEventListener("submit", (e) => {
  const form = e.target.closest("[data-draft-form]");
  if (!form) return;
  e.preventDefault();
  const id = form.dataset.draftForm;
  try {
    demo.queue(
      id,
      form.elements.inbox.value,
      $(`[data-draft-text="${id}"]`).value,
    );
    renderDrafts();
    renderOutbox();
    $(`[data-draft-status="${id}"]`).focus({ preventScroll: true });
    feedback(
      "已加入演示待发队列，联系状态仍为未联系。到下方「待发队列」可以查看或取消。",
    );
  } catch (err) {
    form.querySelector("[data-draft-status]").textContent = err.message;
  }
});
$("#demo-drafts").addEventListener("click", async (e) => {
  if (e.target.closest("#demo-download-drafts")) {
    const text =
      "# Kuplo 邀约草稿（演示）\n\n示例资料；未连接社交账号，未发送。\n\n" +
      demo.drafts
        .map(
          (d) =>
            `## ${demo.creators.find((c) => c.id === d.creatorId).name}\n\n${d.text}`,
        )
        .join("\n\n");
    download("Kuplo-邀约草稿-演示.md", text, "text/markdown;charset=utf-8");
    feedback("已下载当前编辑过的邀约草稿。");
  }
  const b = e.target.closest("[data-draft-copy]");
  if (b) {
    const status = $(`[data-draft-status="${b.dataset.draftCopy}"]`);
    try {
      await navigator.clipboard.writeText(
        demo.drafts.find((d) => d.id === b.dataset.draftCopy).text,
      );
      status.textContent = "草稿已复制";
    } catch {
      status.textContent = "复制未完成，请在上方文本框中选择并复制。";
    }
  }
});
document.querySelectorAll("[data-duty-case]").forEach((b) =>
  b.addEventListener("click", () => {
    activeCase = b.dataset.dutyCase;
    renderDuty();
  }),
);
$("#duty-detail").addEventListener("click", (e) => {
  if (e.target.closest("#demo-queue-reply")) {
    const text = $("#demo-reply").value.trim();
    if (!text) {
      $("#demo-reply").setCustomValidity("请填写回复内容");
      $("#demo-reply").reportValidity();
      return;
    }
    let job = demo.jobs.find((j) => j.id === "reply-demo");
    if (job) {
      job.status = "queued";
      job.text = text;
    } else
      demo.jobs.push({
        id: "reply-demo",
        inbox: "Instagram · 示例收件箱",
        creatorId: "reply",
        text,
        status: "queued",
      });
    renderOutbox();
    renderDuty(true);
  }
  if (e.target.closest("#demo-budget-resume")) {
    budgetNote = $("#demo-budget-note").value.trim();
    if (!budgetNote) {
      $("#demo-budget-note").setCustomValidity("请补充交给助手的要求");
      $("#demo-budget-note").reportValidity();
      return;
    }
    budgetState = "resumed";
    renderDuty(true);
  }
  if (e.target.closest("#demo-budget-defer")) {
    budgetState = "deferred";
    renderDuty(true);
  }
  const verify = e.target.closest("[data-verify-send]");
  if (verify) {
    demo.verify(verify.dataset.verifySend);
    renderDuty(true);
  }
});
$("#duty-detail").addEventListener("input", (e) => {
  if (e.target.id === "demo-reply") replyText = e.target.value;
  if (e.target.id === "demo-budget-note") budgetNote = e.target.value;
  if (e.target instanceof HTMLTextAreaElement) e.target.setCustomValidity("");
});
$("#demo-outbox").addEventListener("click", (e) => {
  const b = e.target.closest("[data-demo-cancel]");
  if (b) {
    demo.cancel(b.dataset.demoCancel);
    renderOutbox();
    renderDrafts();
    renderDuty();
    $("#demo-outbox").setAttribute("tabindex", "-1");
    $("#demo-outbox").focus({ preventScroll: true });
  }
});
document.querySelectorAll("[data-demo-doc]").forEach((b) =>
  b.addEventListener("click", () => {
    activeDoc = b.dataset.demoDoc;
    renderDoc();
  }),
);
["#demo-brand", "#demo-offer"].forEach((s) =>
  $(s).addEventListener("input", renderDoc),
);
$("#demo-reset").addEventListener("click", () => {
  demo = createDemo();
  filter = "all";
  reviewId = "a";
  selected = new Set();
  activeCase = "reply";
  replyText = DEFAULT_REPLY;
  budgetNote = "";
  budgetState = "waiting";
  activeDoc = "facts";
  $("#demo-brand").value = "示例品牌";
  $("#demo-offer").value = "到店体验";
  refresh();
  feedback("本次演示已重新开始，所有短名单、草稿、队列与核对状态已清空。");
});
refresh();

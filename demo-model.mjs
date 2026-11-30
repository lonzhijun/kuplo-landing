// Mirrors Kuplo's creator review / outreach / send-check contracts.
// These fixtures are intentionally fictional and never represent a live search.
export function createDemo() {
  const creators = [
    {
      id: "a",
      name: "示例创作者 A",
      handle: "demo_creator_a",
      platform: "instagram",
      followers: 42000,
      location: "Melbourne",
      niche: "美食",
      email: "creator-a@example.com",
      source: "示例资料 · 主页简介",
      evidence: "示例主页写明 Melbourne food；粉丝数与公开商务邮箱可见。",
      verified: true,
      approved: false,
      stage: "new",
    },
    {
      id: "b",
      name: "示例创作者 B",
      handle: "demo_creator_b",
      platform: "xiaohongshu",
      followers: 28000,
      location: "Melbourne",
      niche: "美食",
      email: "",
      source: "示例资料 · 主页简介",
      evidence: "示例主页写明墨尔本探店；粉丝数可见，未找到公开邮箱。",
      verified: true,
      approved: false,
      stage: "new",
    },
    {
      id: "c",
      name: "示例创作者 C",
      handle: "demo_creator_c",
      platform: "tiktok",
      followers: 65000,
      location: "未知",
      niche: "美食",
      email: "",
      source: "示例资料 · 地区待核实",
      evidence:
        "示例主页展示美食内容与粉丝数，没有确认所在城市，不能计入地区匹配名单。",
      verified: false,
      approved: false,
      stage: "new",
    },
  ];
  const inboxes = [
    { id: "ig", name: "Instagram · 示例品牌", platform: "instagram" },
    { id: "xhs", name: "小红书 · 示例品牌", platform: "xiaohongshu" },
  ];
  const drafts = [],
    jobs = [];
  const sendCheck = {
    id: "uncertain",
    status: "needs_check",
    paused: true,
    text: "你好，可以把你方便到店的时间发给我吗？",
  };
  const find = (id) => {
    const row = creators.find((c) => c.id === id);
    if (!row) throw Error("未找到这位创作者");
    return row;
  };
  return {
    creators,
    inboxes,
    drafts,
    jobs,
    sendCheck,
    approve(id) {
      const row = find(id);
      if (!row.verified) throw Error("地区尚未核实，不能通过审核");
      row.approved = true;
      return row;
    },
    unapprove(id) {
      find(id).approved = false;
    },
    shortlist() {
      return creators.filter((c) => c.approved);
    },
    compose(ids, facts) {
      if (!facts.brand?.trim() || !facts.offer?.trim())
        throw Error("请补充品牌名称和合作方式");
      if (!ids.length) throw Error("请先选择已审核的创作者");
      const rows = ids.map(find);
      if (rows.some((c) => !c.approved)) throw Error("请先审核选中的创作者");
      return rows.map((c) => {
        let d = drafts.find((d) => d.creatorId === c.id);
        if (!d) {
          d = { id: "draft-" + c.id, creatorId: c.id, text: "" };
          d.text = `${c.name}，你好！我们是${facts.brand.trim()}，想邀请你合作：${facts.offer.trim()}。有兴趣了解具体安排吗？`;
          drafts.push(d);
        }
        return d;
      });
    },
    queue(id, channel, text) {
      const draft = drafts.find((d) => d.id === id);
      if (!draft) throw Error("草稿不存在");
      const row = find(draft.creatorId);
      if (!row.approved) throw Error("请先审核创作者");
      const inbox = inboxes.find(
        (c) => c.id === channel && c.platform === row.platform,
      );
      if (!inbox) throw Error("请选择与创作者平台对应的启用收件箱");
      if (!text.trim()) throw Error("草稿不能为空");
      const previous = jobs.find(
        (j) => j.draftId === id && j.status !== "cancelled",
      );
      if (previous) return previous;
      draft.text = text;
      const job = {
        id: "job-" + (jobs.length + 1),
        draftId: id,
        creatorId: row.id,
        inbox: inbox.name,
        text,
        status: "queued",
      };
      jobs.push(job);
      return job;
    },
    cancel(id) {
      const job = jobs.find((j) => j.id === id);
      if (job?.status === "queued") job.status = "cancelled";
    },
    verify(outcome) {
      if (sendCheck.status !== "needs_check")
        throw Error("这一条已经核对，不重复记录");
      if (!["sent", "not_sent"].includes(outcome))
        throw Error("请选择网页中的实际结果");
      sendCheck.status = outcome === "sent" ? "sent" : "cancelled";
      sendCheck.paused = true;
      return sendCheck;
    },
    csv() {
      const quote = (v) => '"' + String(v ?? "").replaceAll('"', '""') + '"';
      return (
        "\uFEFF" +
        [
          ["姓名", "账号", "平台", "粉丝", "地区", "邮箱", "来源", "状态"],
          ...creators
            .filter((c) => c.approved)
            .map((c) => [
              c.name,
              c.handle,
              c.platform,
              c.followers,
              c.location,
              c.email,
              c.source,
              "已审核 / 未联系",
            ]),
        ]
          .map((r) => r.map(quote).join(","))
          .join("\r\n")
      );
    },
  };
}

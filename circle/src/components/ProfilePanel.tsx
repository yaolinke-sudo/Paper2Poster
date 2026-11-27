import { useEffect, useState, type ChangeEvent } from "react";
import { SELF_PROFILE } from "../data/members";

const KEY = "circle-self-profile-v1";

type Self = {
  name: string;
  title: string;
  org: string;
  city: string;
  bio: string;
  offers: string;
  seeks: string;
};

const defaults: Self = {
  name: "",
  title: "",
  org: "",
  city: "",
  bio: "",
  offers: "",
  seeks: "",
};

function load(): Self {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
  } catch {
    return defaults;
  }
}

export function ProfilePanel() {
  const [self, setSelf] = useState<Self>(() => load());

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(self));
  }, [self]);

  const set =
    (key: keyof Self) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setSelf((s) => ({ ...s, [key]: e.target.value }));

  return (
    <section className="panel">
      <span className="sample-pill">仅保存在本机</span>
      <h2 className="panel-title">我的档案</h2>
      <p className="panel-sub">像高端社群一样写清身份、资源与诉求——不谈恋爱，谈同频。</p>

      <div className="profile-hero">
        <img src={SELF_PROFILE.image} alt="" />
        <div className="profile-hero-text">
          <h2>{self.name || "完善你的名字"}</h2>
          <p>
            {[self.title, self.org].filter(Boolean).join(" · ") || "职位与机构"}
          </p>
        </div>
      </div>

      <div className="field">
        <label htmlFor="name">姓名</label>
        <input id="name" value={self.name} onChange={set("name")} placeholder="你希望被如何称呼" />
      </div>
      <div className="field">
        <label htmlFor="title">身份</label>
        <input id="title" value={self.title} onChange={set("title")} placeholder="如：创始人 / CIO / 合伙人" />
      </div>
      <div className="field">
        <label htmlFor="org">机构</label>
        <input id="org" value={self.org} onChange={set("org")} placeholder="公司、基金或工作室" />
      </div>
      <div className="field">
        <label htmlFor="city">常驻城市</label>
        <input id="city" value={self.city} onChange={set("city")} placeholder="如：上海 / 香港" />
      </div>
      <div className="field">
        <label htmlFor="bio">简介</label>
        <textarea
          id="bio"
          value={self.bio}
          onChange={set("bio")}
          placeholder="一段让同频的人愿意停下来的介绍"
        />
      </div>
      <div className="field">
        <label htmlFor="offers">可提供</label>
        <textarea
          id="offers"
          value={self.offers}
          onChange={set("offers")}
          placeholder="资源、经验、引荐、合作方式"
        />
      </div>
      <div className="field">
        <label htmlFor="seeks">在寻找</label>
        <textarea
          id="seeks"
          value={self.seeks}
          onChange={set("seeks")}
          placeholder="你希望遇见怎样的人与机会"
        />
      </div>
    </section>
  );
}

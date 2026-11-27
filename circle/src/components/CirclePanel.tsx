import type { Member } from "../types";

type Props = {
  connections: Member[];
  mutualIds: Set<string>;
};

export function CirclePanel({ connections, mutualIds }: Props) {
  return (
    <section className="panel">
      <span className="sample-pill">样本数据</span>
      <h2 className="panel-title">我的圈层</h2>
      <p className="panel-sub">你发出的连接与双向确认的人脉。</p>

      {connections.length === 0 ? (
        <div className="empty-deck" style={{ minHeight: "40vh" }}>
          <h2>尚无连接</h2>
          <p>在发现页向右滑动，向值得同桌的人发出连接。</p>
        </div>
      ) : (
        <div className="conn-list">
          {connections.map((m) => (
            <article className="conn-row" key={m.id}>
              <img src={m.image} alt="" />
              <div>
                <h3>{m.name}</h3>
                <p>
                  {m.title} · {m.org}
                </p>
              </div>
              {mutualIds.has(m.id) && <span className="badge">已互通</span>}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

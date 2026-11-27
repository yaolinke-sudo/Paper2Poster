type Props = {
  onEnter: () => void;
};

export function Landing({ onEnter }: Props) {
  return (
    <section className="landing" aria-label="CIRCLE 欢迎页">
      <div className="landing-bg" aria-hidden />
      <div className="landing-content">
        <h1 className="landing-brand">CIRCLE</h1>
        <p className="landing-headline">滑动连接，积累人脉。</p>
        <p className="landing-sub">
          高门槛、不分性别的纯粹社交——连接同频决策者、创始人与资本，不是相亲。
        </p>
        <button type="button" className="landing-cta" onClick={onEnter}>
          进入社群
        </button>
        <p className="landing-note">受邀制 · 样本数据演示</p>
      </div>
    </section>
  );
}

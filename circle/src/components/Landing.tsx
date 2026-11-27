type Props = {
  onEnter: () => void;
};

export function Landing({ onEnter }: Props) {
  return (
    <section className="landing" aria-label="CIRCLE 欢迎页">
      <div className="landing-bg" aria-hidden />
      <div className="landing-content">
        <h1 className="landing-brand">CIRCLE</h1>
        <p className="landing-headline">高门槛人脉网络<br />不分性别的纯粹社交</p>
        <p className="landing-sub">
          滑动连接同频的决策者、创始人与资本——为积累资源网络而生，不是相亲。
        </p>
        <button type="button" className="landing-cta" onClick={onEnter}>
          进入社群
        </button>
        <p className="landing-note">受邀制 · 样本数据演示</p>
      </div>
    </section>
  );
}

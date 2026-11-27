import { motion, useMotionValue, useTransform, type PanInfo } from "framer-motion";
import type { Member } from "../types";

type Props = {
  member: Member;
  active: boolean;
  onSwipe: (dir: "connect" | "pass") => void;
  onOpen: () => void;
};

const SWIPE_THRESHOLD = 110;

export function ProfileCard({ member, active, onSwipe, onOpen }: Props) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 220], [-12, 12]);
  const connectOpacity = useTransform(x, [40, 120], [0, 1]);
  const passOpacity = useTransform(x, [-120, -40], [1, 0]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (!active) return;
    if (info.offset.x > SWIPE_THRESHOLD || info.velocity.x > 700) {
      onSwipe("connect");
    } else if (info.offset.x < -SWIPE_THRESHOLD || info.velocity.x < -700) {
      onSwipe("pass");
    }
  };

  return (
    <motion.article
      className="card"
      style={{ x, rotate, zIndex: active ? 2 : 1 }}
      drag={active ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      onDragEnd={handleDragEnd}
      initial={active ? { scale: 0.98, opacity: 0.6 } : false}
      animate={{ scale: 1, opacity: 1 }}
      exit={{
        x: x.get() > 0 ? 420 : -420,
        opacity: 0,
        transition: { duration: 0.28 },
      }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      onClick={() => active && onOpen()}
      aria-label={`${member.name} 的简介`}
    >
      <img className="card-photo" src={member.image} alt="" draggable={false} />
      <div className="card-shade" />
      <motion.div className="stamp connect" style={{ opacity: connectOpacity }}>
        连接
      </motion.div>
      <motion.div className="stamp pass" style={{ opacity: passOpacity }}>
        跳过
      </motion.div>
      <div className="card-body">
        <p className="card-city">{member.city}</p>
        <h2 className="card-name">{member.name}</h2>
        <p className="card-role">
          {member.title} · {member.org}
        </p>
        <div className="card-tags">
          {member.industries.slice(0, 3).map((t) => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </div>
        <p className="card-bio">{member.bio}</p>
      </div>
    </motion.article>
  );
}

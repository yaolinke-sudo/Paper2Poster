import { AnimatePresence, motion } from "framer-motion";
import { SELF_PROFILE } from "../data/members";
import type { Member } from "../types";

type Props = {
  member: Member | null;
  onClose: () => void;
};

export function MatchModal({ member, onClose }: Props) {
  return (
    <AnimatePresence>
      {member && (
        <motion.div
          className="match-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="match-card"
            initial={{ scale: 0.92, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
          >
            <h2>已互通</h2>
            <p>
              你与 {member.name} 互相认可。这是一条人脉连接，不是匹配约会。
            </p>
            <div className="match-faces">
              <img src={SELF_PROFILE.image} alt="" />
              <span className="match-link" aria-hidden>
                ——
              </span>
              <img src={member.image} alt="" />
            </div>
            <button type="button" className="landing-cta" onClick={onClose}>
              继续发现
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

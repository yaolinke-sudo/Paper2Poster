import { AnimatePresence, motion } from "framer-motion";
import type { Member } from "../types";

type Props = {
  member: Member | null;
  onClose: () => void;
};

export function DetailSheet({ member, onClose }: Props) {
  return (
    <AnimatePresence>
      {member && (
        <>
          <motion.button
            type="button"
            className="sheet-backdrop"
            aria-label="关闭详情"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            className="sheet"
            role="dialog"
            aria-label={`${member.name} 详情`}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          >
            <div className="sheet-handle" />
            <h3>{member.name}</h3>
            <p className="muted">
              {member.nameEn} · {member.title} · {member.org}
            </p>
            <div className="card-tags">
              {member.industries.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
            <div className="sheet-section">
              <h4>简介</h4>
              <p>{member.bio}</p>
            </div>
            <div className="sheet-section">
              <h4>可提供</h4>
              <ul>
                {member.offers.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
            <div className="sheet-section">
              <h4>在寻找</h4>
              <ul>
                {member.seeks.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

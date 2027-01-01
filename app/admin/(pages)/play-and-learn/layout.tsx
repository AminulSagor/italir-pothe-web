import type { ReactNode } from "react";

import "./play-and-learn.css";

const PlayAndLearnLayout = ({ children }: { children: ReactNode }) => {
  return <div className="play-and-learn">{children}</div>;
};

export default PlayAndLearnLayout;

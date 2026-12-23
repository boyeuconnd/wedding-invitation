"use client";
import styles from "./disk.module.scss";
import classNames from "classnames/bind";
import { useEffect, useRef, useContext, useState } from "react";
import { MultiContext } from "@/app/context";
import { MUSIC_URL } from "@/app/configs/ui";

const cx = classNames.bind(styles);

// NEXT_PUBLIC_MUSIC_URL chua nhieu link cach nhau bang ";"
const TRACKS = MUSIC_URL.split(";").map((url) => url.trim()).filter(Boolean);

function Disk() {
  const ref = useRef(null);
  const [trackIndex, setTrackIndex] = useState(0);

  const { state, dispatch } = useContext(MultiContext);

  const { isOpenMusic } = state;

  const handleOpenAudio = () => {
    if (isOpenMusic === false) {
      dispatch({ type: "TURN_ON" });
      ref.current.play();
    } else {
      dispatch({ type: "TURN_OFF" });
      ref.current.pause();
    }
  };

  const handleEnded = () => {
    if (trackIndex < TRACKS.length - 1) {
      setTrackIndex(trackIndex + 1);
    } else {
      setTrackIndex(0);
      dispatch({ type: "TURN_OFF" });
    }
  };

  // Chay khi bat/tat nhac va khi chuyen bai: DOM da doi src nen bai moi o trang thai paused
  useEffect(() => {
    if (ref.current && isOpenMusic && ref.current.paused) {
      ref.current.play();
    }
  }, [isOpenMusic, trackIndex]);
  return (
    <div
      className={cx("music", isOpenMusic && "rotate")}
      onClick={handleOpenAudio}
    >
      <audio src={TRACKS[trackIndex]} ref={ref} preload="none" onEnded={handleEnded} />
    </div>
  );
}

export default Disk;

"use client";
import styles from "./invitation.module.scss";
import classNames from "classnames/bind";
import Days from "./days/days";
import Infomation from "./infomation";
import { weddingInfo, invitationSection } from "@/app/configs/ui";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const cx = classNames.bind(styles);

function Invitation() {
  const wedInfo = weddingInfo[0];
  const { imgs, activeDay } = invitationSection;

  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    amount: 0.2,
    margin: "0px 0px -10% 0px",
  });
  const [isInView, setIsInView] = useState(false);

  // Giữ trạng thái đã hiện, để 2 ảnh bên không bị ẩn vĩnh viễn
  useEffect(() => {
    if (inView) setIsInView(true);
  }, [inView]);

  // Fallback: section đã nằm sẵn trong viewport lúc mount thì observer có thể không bắn,
  // khi đó hiệu ứng vẫn phải chạy
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        setIsInView(true);
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div className={cx("wrapper")}>
      <h2 className={cx("title")}>Invitation</h2>
      <p className={cx("des")}>Đến dự đám cưới của chúng mình</p>
      <div className={cx("img-list")} ref={ref}>
        <div
          className={cx("img-wrap")}
          style={{
            transform: isInView ? "translateX(0)" : "translateX(80px)",
            opacity: isInView ? 1 : 0,
            transition: "all 1s cubic-bezier(0.17, 0.55, 0.55, 1) 0.5s",
          }}
        >
          <img className={cx("img")} src={imgs[1]} />
        </div>
        <div className={cx("img-wrap", "center-img")}>
          <img className={cx("img")} src={imgs[0]} />
        </div>
        <div
          className={cx("img-wrap")}
          style={{
            transform: isInView ? "translateX(0)" : "translateX(-80px)",
            opacity: isInView ? 1 : 0,
            transition: "all 1s cubic-bezier(0.17, 0.55, 0.55, 1) 0.5s  ",
          }}
        >
          <img className={cx("img")} src={imgs[2]} />
        </div>
      </div>
      <Days title="Tháng 12" activeDay={activeDay} />
      <Infomation
        time={wedInfo.time}
        bride={wedInfo.bride}
        groom={wedInfo.groom}
      />
    </div>
  );
}

export default Invitation;

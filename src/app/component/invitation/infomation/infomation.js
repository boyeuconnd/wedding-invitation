import classNames from "classnames/bind";
import styles from "./information.module.scss";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FaPhone } from "react-icons/fa6";
import { useInView } from "framer-motion";
import { useRef } from "react";
import House from "@/app/icons/house";
import { timeSection } from "@/app/configs/ui";

const cx = classNames.bind(styles);

const pad = (n) => String(n).padStart(2, "0");

function animStyle(inView, delay) {
  return {
    transform: inView ? "none" : "translateY(150px)",
    opacity: inView ? 1 : 0,
    transition: `all 1.5s cubic-bezier(0.17, 0.55, 0.55, 1) ${delay}s`,
  };
}

function ContactColumn({ data = {}, direction = "left", inView = false }) {
  const {
    label = "",
    address = "",
    street = "",
    mapUrl = "",
    phoneNo = "",
  } = data;

  const offset = direction === "left" ? "-60px" : "60px";

  return (
    <div
      className={cx("contact-col")}
      style={{
        transform: inView ? "none" : `translateX(${offset})`,
        opacity: inView ? 1 : 0,
        transition: "all 1.5s cubic-bezier(0.17, 0.55, 0.55, 1) 0.5s",
      }}
    >
      <p className={cx("contact-label")}>{label}</p>

      {address && <div className={cx("address")}>{address}</div>}

      {phoneNo && (
        <a className={cx("btn", "ani-btn")} href={`tel:${phoneNo}`}>
          <FaPhone className={cx("icon")} />
          {phoneNo}
        </a>
      )}

      {(mapUrl || street) && (
        <a
          className={cx("btn")}
          href={mapUrl || `http://maps.google.com/?q=${street}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaMapMarkerAlt className={cx("icon")} />
          Đường đi
        </a>
      )}
    </div>
  );
}

function TimeMilestone({ milestone, index, inView }) {
  const items = [
    { className: "date-label", text: milestone.label },
    {
      className: "date-detail",
      text: `${pad(milestone.day)}/${pad(milestone.month)}`,
    },
    { className: "date-detail", text: milestone.year },
    {
      className: "date-detail",
      text: `${pad(milestone.hour)}:${pad(milestone.minute)}`,
    },
  ];

  return (
    <span className={cx("milestone")}>
      {items.map((item, i) => (
        <span
          key={item.text}
          className={cx(item.className)}
          style={animStyle(
            inView,
            0.5 + Math.round((index * items.length + i) * 35) / 100
          )}
        >
          {item.text}
        </span>
      ))}
    </span>
  );
}

function Infomation({ className, img = "", groom = {}, bride = {} }) {
  const boxRef = useRef();
  const boxInView = useInView(boxRef, { once: true });
  return (
    <div className={cx("wrapper")} ref={boxRef}>
      <House className={cx("house")} />

      <p className={cx("date")}>
        {timeSection.milestones.map((milestone, index) => (
          <TimeMilestone
            key={milestone.label}
            milestone={milestone}
            index={index}
            inView={boxInView}
          />
        ))}
      </p>

      <div className={cx("contacts")}>
        <ContactColumn data={groom} direction="left" inView={boxInView} />
        <ContactColumn data={bride} direction="right" inView={boxInView} />
      </div>
    </div>
  );
}

export default Infomation;

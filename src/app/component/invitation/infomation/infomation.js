import classNames from "classnames/bind";
import styles from "./information.module.scss";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FaPhone } from "react-icons/fa6";
import { useInView } from "framer-motion";
import { useRef } from "react";
import House from "@/app/icons/house";

const cx = classNames.bind(styles);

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

function Infomation({ className, img = "", time = {}, groom = {}, bride = {} }) {
  const boxRef = useRef();
  const boxInView = useInView(boxRef, { once: true });
  return (
    <div className={cx("wrapper")} ref={boxRef}>
      <House className={cx("house")} />

      <p className={cx("date")}>
        <span
          className={cx("date-detail")}
          style={{
            transform: boxInView ? "none" : "translateY(150px)",
            opacity: boxInView ? 1 : 0,
            transition: "all 1.5s cubic-bezier(0.17, 0.55, 0.55, 1) 0.5s",
          }}
        >
          {time.date}
        </span>
        <span
          className={cx("date-detail")}
          style={{
            transform: boxInView ? "none" : "translateY(150px)",
            opacity: boxInView ? 1 : 0,
            transition: "all 1.5s cubic-bezier(0.17, 0.55, 0.55, 1) 1s",
          }}
        >
          {time.year}
        </span>
        <span
          className={cx("date-detail")}
          style={{
            transform: boxInView ? "none" : "translateY(150px)",
            opacity: boxInView ? 1 : 0,
            transition: "all 1.5s cubic-bezier(0.17, 0.55, 0.55, 1) 1.5s",
          }}
        >
          {time.time}
        </span>
      </p>

      <div className={cx("contacts")}>
        <ContactColumn data={groom} direction="left" inView={boxInView} />
        <ContactColumn data={bride} direction="right" inView={boxInView} />
      </div>
    </div>
  );
}

export default Infomation;

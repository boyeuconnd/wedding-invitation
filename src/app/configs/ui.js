import images from "../images";

const WISH_API_LINK = process.env.NEXT_PUBLIC_GG_APPS_SCRIPT || "";
const TOKEN_BODY = process.env.NEXT_PUBLIC_GG_APPS_SCRIPT_TOKEN_BODY || "";
const cdnLink2 = "https://res.cloudinary.com/ph4aqsxn/image/upload";
const MUSIC_URL = process.env.NEXT_PUBLIC_MUSIC_URL || "";

// common

// config Confetti

const configConfetti = {
  angle: "188",
  spread: 360,
  startVelocity: "50",
  elementCount: "133",
  dragFriction: 0.12,
  duration: 3000,
  stagger: "0",
  width: "10px",
  height: "10px",
  perspective: "500px",
  colors: ["#a864fd", "#29cdff", "#78ff44", "#ff718d", "#fdff6a"],
};

const weddingInfo = [
  {
    groom: {
      label: "Chú rể",
      address: "55 Âu Cơ, Phường Nam Định, Tỉnh Ninh Bình",
      street: "55 Âu Cơ, Phường Nam Định, Tỉnh Ninh Bình",
      mapUrl: "https://maps.app.goo.gl/45sihFA5EzDJ5J2WA",
      phoneNo: "0829 427 568",
    },
    bride: {
      label: "Cô dâu",
      address: "Xóm 2, Thôn Đồng Phú, Xã Lê Quý Đôn, tỉnh Hưng Yên",
      street: "Xóm 2, Thôn Đồng Phú, Xã Lê Quý Đôn, tỉnh Hưng Yên",
      mapUrl: "https://maps.app.goo.gl/7z6S6tcM4wwFPho99",
      phoneNo: "0945 343 786",
    },
    posision: "bottom left",
  },
];

// December
const daysInMonth = [
  {
    title: "mon",
    days: [0, 7, 14, 21, 28],
  },
  {
    title: "tue",
    days: [1, 8, 15, 22, 29],
  },
  {
    title: "wed",
    days: [2, 9, 16, 23, 30],
  },
  {
    title: "thu",
    days: [3, 10, 17, 24, 31],
  },
  {
    title: "fri",
    days: [4, 11, 18, 25, 0],
  },
  {
    title: "sat",
    days: [5, 12, 19, 26, 0],
  },
  {
    title: "sun",
    days: [6, 13, 20, 27, 0],
  },
];

// invitation intro (first section)
const introSection = {
  mainImage:
    `${cdnLink2}/f_auto,q_auto:good,h_0.40,w_0.40/NQM00539_1`,
  brideFirstLetter: "Đ",
  groomFirstLetter: "N",
};

// profile section

const profileSection = {
  description:
    "Hôn nhân không phải là một điểm đến mà là một cuộc hành trình nơi mà hai người cùng xây dựng và phát triển.",
  profiles: [
    {
      title: "bride",
      name: "Lê Thị Nga",
      avatar: `${cdnLink2}/f_auto,q_auto,h_0.40,w_0.40/NQM00247`,
      images: [`${cdnLink2}/f_auto,q_auto,h_0.40,w_0.40/NQM00293`,
        `${cdnLink2}/f_auto,q_auto,h_0.40,w_0.40/NQM00310`],
    },
    {
      title: "groom",
      name: "Phạm Hải Đăng",
      avatar: `${cdnLink2}/f_auto,q_auto,h_0.40,w_0.40/NQM00332`,
      images: [`${cdnLink2}/f_auto,q_auto,h_0.40,w_0.40/NQM00375`, `${cdnLink2}/f_auto,q_auto,h_0.40,w_0.40/NQM00381`],
    },
  ],
};

// invitation section

const invitationSection = {
  imgs: [
      `${cdnLink2}/f_auto,q_auto,h_0.40,w_0.40/NQM00192`,
      `${cdnLink2}/f_auto,q_auto,h_0.40,w_0.40/album/NQM00558`,
      `${cdnLink2}/f_auto,q_auto,h_0.40,w_0.40/NQM00576`],
  activeDay: 28,
};

// album section

const albumSection = {
  imagesNextTheText: [
    `${cdnLink2}/f_auto,q_auto,h_0.40,w_0.40/page-006`, // [0] left image (side-img)
    `${cdnLink2}/f_auto,q_auto,h_0.40,w_0.40/album/NQM00466`, // [1] right image (main-img)
  ],
  images: [
    `${cdnLink2}/f_auto,q_auto,h_0.40,w_0.40/NQM00831`,
    `${cdnLink2}/f_auto,q_auto,h_0.40,w_0.40/NQM00116`,
    `${cdnLink2}/f_auto,q_auto,h_0.40,w_0.40/album/NQM00234`,
    `${cdnLink2}/f_auto,q_auto,h_0.40,w_0.40/NQM00622`,
    `${cdnLink2}/f_auto,q_auto,h_0.40,w_0.40/NQM00176`,
    `${cdnLink2}/f_auto,q_auto,h_0.40,w_0.40/album/NQM00466`,
  ],
};

// guestbook section

let guestbookSection;
guestbookSection = {
  image: `${cdnLink2}/f_auto,q_auto,h_0.30,w_0.30/NQM00622`,
  time: "2026-12-28",
};

// gift section

const giftSection = {
  image:
    `${cdnLink2}/f_auto,q_auto,h_0.30,w_0.30/NQM00518`,
  brideBank: {
    name: "Le Thi Nga",
    bankName: "VIETCOMBANK",
    qr: images.qr_cd.default.src,
    bankNumber: "0451000481321",
  },
  groomBank: {
    name: "Pham Hai Dang",
    bankName: "TECHCOMBANK",
    qr: images.qr_cr.default.src,
    bankNumber: "8666666638",
  },
};

// timer
const timerSection = {
  weddingTime: {
    year: 2026,
    day: 28,
    month: 12,
    hour: 13,    // 24-hour format
    minute: 0,
    second: 0,
  },
  partyTime: {
    year: 2026,
    day: 27,
    month: 12,
    hour: 16,    // 24-hour format
    minute: 30,
    second: 0,
  },
};

// time section
const timeSection = {
  full: "Thứ Hai, Ngày 28 Tháng 12 năm 2026",
  milestones: [
    { label: "Lễ Thành Hôn", ...timerSection.weddingTime },
    { label: "Tiệc Nhà Trai", ...timerSection.partyTime },
  ],
};

// final section

const finalSection = {
  images: [
    `${cdnLink2}/c_fill,ar_1:1,g_auto,w_1000/f_auto,q_auto/NQM00805`,
    `${cdnLink2}/c_fill,ar_1:1,g_auto,w_1000/f_auto,q_auto/NQM00763`,
    `${cdnLink2}/c_fill,ar_1:1,g_auto,w_1000/f_auto,q_auto/NQM00869`,
    `${cdnLink2}/c_fill,ar_1:1,g_auto,w_1000/f_auto,q_auto/NQM00831`,
  ],
};

// Album Page

const albumPage = {
  topImage: `${cdnLink2}/f_auto,q_auto,g_auto/wedding-album-header.jpg`,
  bottomImage: `${cdnLink2}/f_auto,q_auto,g_auto/wedding-album-footer.jpg`,
  mainImage: `${cdnLink2}/f_auto,q_auto:good,w_1000,c_limit/NQM00082`,
};

const albumA = [
  {
    imgs: [
      {
        id: 1,
        img: `${cdnLink2}/f_auto,q_auto,h_0.50,w_0.50/NQM00866.jpg`,
      },

      {
        id: 2,
        img: `${cdnLink2}/f_auto,q_auto/album/NQM00234`,
      },
    ],
  },

  {
    imgs: [
      {
        id: 3,
        img: `${cdnLink2}/f_auto,q_auto,h_0.50,w_0.50/NQM00208.jpg`,
      },
      {
        id: 4,
        img: `${cdnLink2}/f_auto,q_auto,h_0.50,w_0.50/NQM00017.jpg`,
      },
    ],
  },

  {
    imgs: [
      {
        id: 5,
        img: `${cdnLink2}/f_auto,q_auto,h_0.50,w_0.50/NQM00500.jpg`, // ngang
      },
      {
        id: 6,
        img: `${cdnLink2}/f_auto,q_auto,h_0.50,w_0.50/NQM00529.jpg`,
      },
    ],
  },

  {
    imgs: [
      {
        id: 7,
        img: `${cdnLink2}/f_auto,q_auto,h_0.50,w_0.50/NQM00825.jpg`, //ngang
      },
      {
        id: 8,
        img: `${cdnLink2}/f_auto,q_auto,h_0.50,w_0.50/NQM00090.jpg`,
      },
    ],
  },
];

const albumB = [
  {
    imgs: [
      {
        id: 9,
        img: `${cdnLink2}/f_auto,q_auto,h_0.50,w_0.50/NQM00669.jpg`,
      },
    ],
  },

  {
    imgs: [
      {
        id: 10,
        img: `${cdnLink2}/f_auto,q_auto,h_0.50,w_0.50/NQM00559.jpg`,
      },
    ],
  },
  {
    imgs: [
      {
        id: 11,
        img: `${cdnLink2}/f_auto,q_auto,h_0.50,w_0.50/NQM00645.jpg`,
      },
    ],
  },
  {
    imgs: [
      {
        id: 12,
        img: `${cdnLink2}/f_auto,q_auto,h_0.50,w_0.50/NQM00576.jpg`,
      },
    ],
  },
];

const albumC = [
  {
    imgs: [
      {
        id: 13,
        img: `${cdnLink2}/f_auto,q_auto,h_0.50,w_0.50/NQM00788.jpg`,
      },
    ],
  },
  {
    imgs: [
      {
        id: 14,
        img: `${cdnLink2}/f_auto,q_auto,h_0.50,w_0.50/NQM00892.jpg`,
      },
      {
        id: 17,
        img: `${cdnLink2}/f_auto,q_auto,h_0.50,w_0.50/NQM00762.jpg`,
      }
    ],
  },
  {
    imgs: [
      {
        id: 15,
        img: `${cdnLink2}/f_auto,q_auto,h_0.50,w_0.50/album/NQM00959.jpg`,
      },
    ],
  },
  {
    imgs: [
      {
        id: 16,
        img: `${cdnLink2}/f_auto,q_auto/album/NQM00712.jpg`,
      },
    ],
  },
];

const albums = [...albumA, ...albumB, ...albumC]; // for preview

const metaData = {
  main: {
    title: "Báo Hỉ Đăng - Nga | Kính Mời",
    graphImage:
        `${cdnLink2}/f_auto,q_auto/graph_img_home.jpg`,
  },

  wish: {
    title: "Tất cả lời chúc dành cho Đăng - Nga",
    graphImage:
        `${cdnLink2}/f_auto,q_auto,h_0.50,w_0.50/NQM00927.jpg`,
  },

  invitation: {
    title: "Báo Hỉ | Form Nhập Tên",
    graphImage:
        `${cdnLink2}/f_auto,q_auto,h_0.50,w_0.50/NQM00927.jpg`,
  },
  album: {
    title: "Album của Đăng - Nga",
    graphImage:
        `${cdnLink2}/f_auto,q_auto/graph_img_album.jpg`,
  },
};

export {
  weddingInfo,
  daysInMonth,
  albumPage,
  albumA,
  albumB,
  albumC,
  albums,
  configConfetti,
  introSection,
  profileSection,
  invitationSection,
  albumSection,
  guestbookSection,
  giftSection,
  timerSection,
  timeSection,
  finalSection,
  WISH_API_LINK,
  metaData,
  TOKEN_BODY,
  MUSIC_URL,
};

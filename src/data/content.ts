import type { Lang } from "@/lib/i18n";

/** A bilingual string. */
export type L = { vi: string; en: string };

/** Resolve a bilingual string for the active language. */
export const t = (value: L, lang: Lang): string => value[lang];

/* ------------------------------------------------------------------ */
/* Language-neutral profile data                                       */
/* ------------------------------------------------------------------ */

export const profile = {
  name: "Nguyễn Văn Trung",
  email: "trungnguyen268.work@gmail.com",
  phone: "0337 317 301",
  github: "https://github.com/gnurt268",
  linkedin: "https://www.linkedin.com/in/trung-nguyen-2k2/",
  cvPath: "/cv/CV_NguyenVanTrung_FresherJavaDev.pdf",
  avatar: "/images/NguyenVanTrung_AnhCaNhan.jpg",
} as const;

/* ------------------------------------------------------------------ */
/* UI labels                                                           */
/* ------------------------------------------------------------------ */

export const nav: { id: string; label: L }[] = [
  { id: "about", label: { vi: "Giới thiệu", en: "About" } },
  { id: "skills", label: { vi: "Kỹ năng", en: "Skills" } },
  { id: "experience", label: { vi: "Kinh nghiệm", en: "Experience" } },
  { id: "projects", label: { vi: "Dự án", en: "Projects" } },
  { id: "contact", label: { vi: "Liên hệ", en: "Contact" } },
];

export const ui = {
  hero: {
    available: { vi: "Sẵn sàng cho cơ hội mới", en: "Open to opportunities" },
    greeting: { vi: "Xin chào, tôi là", en: "Hi, I'm" },
    role: { vi: "Java Backend Developer", en: "Java Backend Developer" },
    location: { vi: "Mễ Trì, Hà Nội", en: "Me Tri, Hanoi" },
    objective: {
      vi: "Java Backend Developer với 6 tháng thực tập trong dự án migration hệ thống doanh nghiệp tại VTI Group. Nền tảng vững về hệ sinh thái Spring Framework và hệ thống phân tán. Có kinh nghiệm thực tế với Redis, WebSocket và tích hợp cổng thanh toán. Mong muốn vị trí Java Developer để đóng góp vào các dự án production và phát triển thành Backend Developer chuyên nghiệp.",
      en: "Java Backend Developer with 6 months of internship experience in enterprise system migration at VTI Group. Strong foundation in the Spring Framework ecosystem and distributed systems. Hands-on experience with Redis, WebSocket, and payment gateway integration. Seeking a Java Developer position to contribute to production projects and advance toward becoming a professional Backend Developer.",
    },
    downloadCV: { vi: "Tải CV", en: "Download CV" },
    contactMe: { vi: "Liên hệ", en: "Contact me" },
  },
  sections: {
    about: { vi: "Giới thiệu", en: "About" },
    skills: { vi: "Kỹ năng", en: "Skills" },
    experience: { vi: "Kinh nghiệm & Học vấn", en: "Experience & Education" },
    projects: { vi: "Dự án cá nhân", en: "Personal Projects" },
    contact: { vi: "Liên hệ", en: "Get in touch" },
  },
  labels: {
    workExperience: { vi: "Kinh nghiệm làm việc", en: "Work Experience" },
    education: { vi: "Học vấn", en: "Education" },
    technologies: { vi: "Công nghệ", en: "Technologies" },
    highlights: { vi: "Điểm nổi bật", en: "Key highlights" },
    techStack: { vi: "Tech stack", en: "Tech stack" },
    viewCode: { vi: "Xem code", en: "View code" },
    liveDemo: { vi: "Demo", en: "Live demo" },
    present: { vi: "Hiện tại", en: "Present" },
  },
  contact: {
    intro: {
      vi: "Tôi luôn sẵn sàng cho các cơ hội Java Developer. Hãy liên hệ qua các kênh dưới đây.",
      en: "I'm open to Java Developer opportunities. Feel free to reach out through any channel below.",
    },
    emailLabel: { vi: "Email", en: "Email" },
    phoneLabel: { vi: "Điện thoại", en: "Phone" },
    locationLabel: { vi: "Địa chỉ", en: "Location" },
  },
  footer: {
    builtWith: {
      vi: "Xây dựng bằng Next.js & Tailwind CSS",
      en: "Built with Next.js & Tailwind CSS",
    },
  },
} satisfies Record<string, Record<string, unknown>>;

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export const skillGroups: { label: L; items: string[] }[] = [
  {
    label: { vi: "Ngôn ngữ lập trình", en: "Programming Languages" },
    items: ["Java", "JavaScript", "HTML5", "CSS3"],
  },
  {
    label: { vi: "Backend Frameworks", en: "Backend Frameworks" },
    items: ["Spring Boot", "Spring Security", "Spring Data JPA", "Spring Batch"],
  },
  {
    label: { vi: "Cơ sở dữ liệu & Caching", en: "Databases & Caching" },
    items: ["MySQL", "Oracle Database", "Redis"],
  },
  {
    label: { vi: "Công cụ phát triển", en: "Development Tools" },
    items: ["Git / GitHub / GitLab", "Maven", "Docker", "Nginx", "AWS EC2", "Postman"],
  },
  {
    label: { vi: "Công nghệ khác", en: "Other Technologies" },
    items: [
      "RESTful API",
      "WebSocket (STOMP/SockJS)",
      "VNPay Integration",
      "QR Code (ZXing)",
      "Cloudinary",
    ],
  },
  {
    label: { vi: "Kỹ năng mềm", en: "Soft Skills" },
    items: ["Teamwork", "Problem Solving", "Communication", "Self-learning"],
  },
  {
    label: { vi: "Ngoại ngữ", en: "English" },
    items: ["TOEIC 585"],
  },
];

/* ------------------------------------------------------------------ */
/* Experience & Education                                              */
/* ------------------------------------------------------------------ */

export const experience: {
  company: string;
  role: L;
  period: L;
  project: L;
  bullets: { vi: string[]; en: string[] };
  tech: string[];
}[] = [
  {
    company: "VTI Group",
    role: { vi: "Thực tập sinh Java Developer", en: "Java Developer Intern" },
    period: { vi: "03/2025 – 09/2025", en: "Mar 2025 – Sep 2025" },
    project: {
      vi: "Migration hệ thống doanh nghiệp từ Struts Framework sang Spring Framework cho Yamato Transport Corporation.",
      en: "Enterprise system migration from Struts Framework to Spring Framework for Yamato Transport Corporation.",
    },
    bullets: {
      vi: [
        "Phân tích codebase Struts cũ và thiết kế phần triển khai tương đương trên Spring Boot.",
        "Phát triển RESTful API và tích hợp Oracle Database bằng MyBatis.",
        "Xây dựng và bảo trì batch job với Spring Batch phục vụ migration dữ liệu.",
        "Tham gia các nghi thức Agile: daily stand-up, sprint planning và retrospective.",
      ],
      en: [
        "Analyzed the legacy Struts codebase and designed equivalent Spring Boot implementations.",
        "Developed RESTful APIs and integrated with Oracle Database using MyBatis.",
        "Created and maintained batch processing jobs with Spring Batch for data migration.",
        "Participated in Agile ceremonies: daily stand-ups, sprint planning, and retrospectives.",
      ],
    },
    tech: ["Spring Boot", "Spring MVC", "Spring Batch", "MyBatis", "Oracle Database", "Maven", "Git"],
  },
];

export const education: {
  school: string;
  period: L;
  major: L;
  note: L;
}[] = [
  {
    school: "Hanoi University of Science and Technology (HUST)",
    period: { vi: "09/2020 – Hiện tại", en: "Sep 2020 – Present" },
    major: { vi: "Chuyên ngành: Toán – Tin", en: "Major: Mathematics and Informatics" },
    note: { vi: "Sinh viên năm cuối", en: "Final-year Student" },
  },
];

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export const projects: {
  name: string;
  period: L;
  tagline: L;
  stack: string[];
  highlights: { vi: string[]; en: string[] };
  github: string;
  demo?: string;
}[] = [
  {
    name: "TicketGo — Event Ticketing Platform",
    period: { vi: "12/2025 – Hiện tại", en: "Dec 2025 – Present" },
    tagline: {
      vi: "Nền tảng bán vé sự kiện với đặt ghế đồng thời an toàn, thanh toán bảo mật và vé QR chống giả mạo.",
      en: "Event ticketing platform with safe concurrent seat booking, secure payments and anti-forgery QR tickets.",
    },
    stack: ["Java 21", "Spring Boot 3.4", "Spring Security", "Spring Data JPA", "MySQL", "Redis (Redisson)"],
    highlights: {
      vi: [
        "Triển khai Redis Distributed Lock (Redisson MultiLock) chống race condition khi đặt ghế đồng thời, sắp xếp seat ID để tránh deadlock.",
        "Tích hợp cổng thanh toán VNPay với xác thực chữ ký HMAC-SHA512 cho giao dịch an toàn.",
        "Phát triển vé QR với chữ ký HMAC-SHA256 chống giả mạo.",
        "Xây dựng xác thực JWT kèm refresh token và phân quyền theo vai trò (Admin, Organizer, Customer, Staff).",
        "Thiết kế Virtual Waiting Room với pre-queue shuffling và quản lý hàng đợi dựa trên Redis.",
      ],
      en: [
        "Implemented Redis Distributed Lock (Redisson MultiLock) to prevent race conditions in concurrent seat booking, with sorted seat IDs to avoid deadlocks.",
        "Integrated the VNPay payment gateway with HMAC-SHA512 signature validation for secure transactions.",
        "Developed QR code ticketing with an HMAC-SHA256 signature for anti-forgery protection.",
        "Implemented JWT authentication with refresh tokens and role-based access control (Admin, Organizer, Customer, Staff).",
        "Designed a Virtual Waiting Room system with pre-queue shuffling and Redis-based queue management.",
      ],
    },
    github: "https://github.com/gnurt268/ticketgo-api",
  },
  {
    name: "VibeTalk — Real-time Chat Application",
    period: { vi: "05/2025 – 10/2025", en: "May 2025 – Oct 2025" },
    tagline: {
      vi: "Ứng dụng chat thời gian thực với hiển thị trạng thái, read receipt và chia sẻ media, triển khai trên AWS.",
      en: "Real-time chat app with presence, read receipts and media sharing, deployed on AWS.",
    },
    stack: [
      "Java 21",
      "Spring Boot 3.5",
      "Spring Security",
      "Spring Data JPA",
      "WebSocket (STOMP/SockJS)",
      "MySQL",
      "Redis",
      "Docker",
      "Nginx",
      "AWS EC2",
    ],
    highlights: {
      vi: [
        "Xây dựng nhắn tin thời gian thực bằng WebSocket (STOMP + SockJS): typing indicator, trạng thái online/offline, read receipt và badge tin chưa đọc kèm xử lý chống trùng.",
        "Chia sẻ ảnh/file qua Cloudinary, tự nhận diện loại nội dung (IMAGE vs FILE) và kiểm tra dung lượng (10MB ảnh / 25MB file).",
        "Tối ưu JPA với open-in-view: false, LEFT JOIN FETCH tường minh cho quan hệ lazy và Redis cache cho tin nhắn, hồ sơ người dùng.",
        "Xử lý lỗi deserialization Redis do @JsonIgnore loại bỏ field password khi lấy cache — fix bằng cách fetch trực tiếp từ DB ở các service liên quan.",
        "Đóng gói bằng Docker multi-stage + Docker Compose (Nginx + Spring Boot + Redis), deploy trên AWS EC2 với Aiven MySQL và Cloudflare SSL.",
      ],
      en: [
        "Built real-time messaging with WebSocket (STOMP + SockJS): typing indicators, online/offline presence, read receipts, and unread-count badges with deduplication logic.",
        "Implemented image/file sharing via Cloudinary with auto-detection of content type (IMAGE vs FILE) and size validation (10MB images / 25MB files).",
        "Optimized JPA performance with open-in-view: false, explicit LEFT JOIN FETCH for lazy associations, and Redis caching for messages and user profiles.",
        "Resolved a Redis deserialization issue caused by @JsonIgnore stripping the password field during cache retrieval — fixed via direct DB fetch in the affected service methods.",
        "Containerized with a Docker multi-stage build and Docker Compose (Nginx + Spring Boot + Redis), deployed on AWS EC2 with Aiven MySQL and Cloudflare SSL.",
      ],
    },
    github: "https://github.com/gnurt268/vibetalk-api",
    demo: "https://vibetalk-web.vercel.app/",
  },
];

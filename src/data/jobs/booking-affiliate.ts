import { DATE_POSTED, OFFICE_HOURS, VALID_THROUGH } from "./shared";
import type { JobRecord } from "./types";

export const bookingAffiliate: JobRecord = {
  slug: "booking-affiliate",
  employmentType: "FULL_TIME",
  salary: { min: 20000, max: 35000, unit: "MONTH" },
  datePosted: DATE_POSTED,
  validThrough: VALID_THROUGH,
  needsChinese: false,
  freshGradOk: true,
  content: {
    th: {
      title: "Booking Affiliate",
      subtitle: "ดูแลโปรแกรม Affiliate บน TikTok Shop",
      summary: "ดูแลโปรแกรม Affiliate บน TikTok Shop และสร้างเครือข่าย Creator ไม่จำเป็นต้องมีประสบการณ์",
      intro:
        "คุณชื่นชอบ TikTok สนใจการสร้างสรรค์คอนเทนต์ และอยากเติบโตในสายงาน Influencer Marketing หรือไม่? มาร่วมเป็นส่วนหนึ่งกับทีม Rich and Fun",
      responsibilities: [
        "ดูแลและพัฒนาโปรแกรม Affiliate ของแบรนด์บน TikTok Shop ให้ได้ตามเป้ายอดขายและประสิทธิภาพของแคมเปญ",
        "ค้นหา ติดต่อ และสร้างเครือข่าย KOL / KOC / Creator ที่เหมาะกับสินค้าและภาพลักษณ์ของแบรนด์",
        "รับคำขอ ตรวจสอบ และจัดการการขอรับสินค้าตัวอย่าง (Sample) จาก Creator ให้เป็นไปตามเกณฑ์และงบประมาณ",
        "งานอื่น ๆ ตามที่หัวหน้ามอบหมาย",
      ],
      qualifications: [
        "ยินดีรับนักศึกษาจบใหม่และผู้ที่ยังไม่มีประสบการณ์ทำงาน",
        "เข้าใจเทรนด์และคอนเทนต์บน TikTok",
        "สื่อสารและเจรจาต่อรองเก่ง มีมนุษยสัมพันธ์ดี กระตือรือร้น มีความคิดสร้างสรรค์",
        "ทำงานเป็นทีม เป็นระบบ และจัดการหลายงานพร้อมกันได้",
        "รับผิดชอบ ปรับตัวเก่ง ทำงานภายใต้แรงกดดันและกำหนดเวลาได้",
      ],
      niceToHave: [
        "มีประสบการณ์ด้าน Online Marketing, TikTok Shop หรือ Influencer Marketing",
        "สื่อสารภาษาจีนหรือภาษาอังกฤษได้",
      ],
      perks: [
        "ประกันสังคม บริษัทจ่ายสมทบตามกฎหมาย",
        "ลาป่วย 30 วัน/ปี",
        "ลากิจ 3 วัน/ปี",
        "หัวหน้าชอบเลี้ยงชานมไข่มุกอยู่บ่อย ๆ",
      ],
      tags: ["ไม่มีประสบการณ์สมัครได้", "TikTok Shop", "Affiliate"],
      schedule: OFFICE_HOURS.th,
      salaryExtra: "+ KPI + โบนัส",
    },
    en: {
      title: "Booking Affiliate",
      subtitle: "Run the brand's TikTok Shop affiliate program",
      summary: "Run the TikTok Shop affiliate program and build a network of creators. No experience needed.",
      intro:
        "Into TikTok and content, and want to grow a career in influencer marketing? Come and join the Rich and Fun team.",
      responsibilities: [
        "Run and grow the brand's affiliate program on TikTok Shop to hit sales and campaign targets",
        "Find, contact and build a network of KOLs, KOCs and creators who fit the products and the brand",
        "Handle creators' sample requests: check them and keep them within the criteria and budget",
        "Other tasks assigned by your manager",
      ],
      qualifications: [
        "Fresh graduates and people without work experience are welcome",
        "You understand TikTok trends and content",
        "Good at communicating and negotiating, friendly, proactive and creative",
        "Works well in a team, organised, can handle several tasks at once",
        "Responsible and adaptable, fine with pressure and deadlines",
      ],
      niceToHave: [
        "Experience in online marketing, TikTok Shop or influencer marketing",
        "Chinese or English",
      ],
      perks: [
        "Social security, with company contributions as required by law",
        "30 days of sick leave a year",
        "3 days of personal leave a year",
        "The boss often buys the team bubble tea",
      ],
      tags: ["No experience needed", "TikTok Shop", "Affiliate"],
      schedule: OFFICE_HOURS.en,
      salaryExtra: "+ KPI + bonus",
    },
    zh: {
      title: "达人建联（Booking Affiliate）",
      subtitle: "负责 TikTok Shop 联盟带货计划",
      summary: "负责 TikTok Shop 联盟带货（Affiliate）计划，搭建达人资源。无经验可投。",
      intro: "喜欢刷 TikTok、对内容创作感兴趣，想在达人营销方向发展？欢迎加入 Rich and Fun。",
      responsibilities: [
        "运营并拓展品牌在 TikTok Shop 的联盟带货计划，完成销售和活动目标",
        "寻找、联系并积累适合产品和品牌调性的 KOL / KOC / 达人资源",
        "接收并审核达人的样品申请，按标准和预算管理寄样",
        "完成上级安排的其他工作",
      ],
      qualifications: [
        "欢迎应届生和没有工作经验的人",
        "了解 TikTok 上的趋势和内容",
        "沟通和谈判能力好，人缘好，积极主动，有创意",
        "有团队意识，做事有条理，能同时处理多项工作",
        "有责任心，适应能力强，能承受压力和时间要求",
      ],
      niceToHave: ["有网络营销、TikTok Shop 或达人营销经验", "会中文或英文"],
      perks: ["按法律缴纳社保", "每年 30 天病假", "每年 3 天事假", "老板经常请喝珍珠奶茶"],
      tags: ["无经验可投", "TikTok Shop", "Affiliate"],
      schedule: OFFICE_HOURS.zh,
      salaryExtra: "+ KPI + 奖金",
    },
    vi: {
      title: "Booking Affiliate",
      subtitle: "Quản lý chương trình affiliate trên TikTok Shop",
      summary: "Quản lý chương trình affiliate trên TikTok Shop và xây dựng mạng lưới creator. Không cần kinh nghiệm.",
      intro:
        "Bạn thích TikTok, quan tâm đến làm nội dung và muốn phát triển trong mảng influencer marketing? Hãy về team Rich and Fun.",
      responsibilities: [
        "Quản lý và phát triển chương trình affiliate của thương hiệu trên TikTok Shop để đạt mục tiêu doanh số và hiệu quả chiến dịch",
        "Tìm, liên hệ và xây dựng mạng lưới KOL / KOC / creator phù hợp với sản phẩm và hình ảnh thương hiệu",
        "Nhận, kiểm tra và xử lý yêu cầu nhận hàng mẫu (sample) của creator theo tiêu chí và ngân sách",
        "Các việc khác do quản lý giao",
      ],
      qualifications: [
        "Nhận sinh viên mới ra trường và người chưa có kinh nghiệm",
        "Hiểu trend và nội dung trên TikTok",
        "Giao tiếp và đàm phán tốt, hòa đồng, nhiệt tình, sáng tạo",
        "Làm việc nhóm tốt, có hệ thống, xử lý nhiều việc cùng lúc",
        "Có trách nhiệm, thích nghi nhanh, chịu được áp lực và deadline",
      ],
      niceToHave: ["Có kinh nghiệm online marketing, TikTok Shop hoặc influencer marketing", "Biết tiếng Trung hoặc tiếng Anh"],
      perks: [
        "Bảo hiểm xã hội, công ty đóng theo luật",
        "30 ngày nghỉ ốm mỗi năm",
        "3 ngày nghỉ việc riêng mỗi năm",
        "Sếp hay mời cả team uống trà sữa trân châu",
      ],
      tags: ["Không cần kinh nghiệm", "TikTok Shop", "Affiliate"],
      schedule: OFFICE_HOURS.vi,
      salaryExtra: "+ KPI + thưởng",
    },
  },
};

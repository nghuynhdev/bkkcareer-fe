import { DATE_POSTED, VALID_THROUGH } from "./shared";
import type { JobRecord } from "./types";

export const telesalePartTime: JobRecord = {
  slug: "telesale-part-time",
  employmentType: "PART_TIME",
  salary: { min: 50, max: 50, unit: "HOUR" },
  datePosted: DATE_POSTED,
  validThrough: VALID_THROUGH,
  needsChinese: false,
  freshGradOk: true,
  content: {
    th: {
      title: "Telesale Part-time",
      subtitle: "พนักงานโทรศัพท์ยืนยันความร่วมมือกับ KOL / KOC",
      summary: "โทรยืนยันความร่วมมือกับ KOL / KOC มีสคริปต์และสอนงานให้ ทำงาน 2 – 3 วัน/สัปดาห์ เหมาะกับนักศึกษา",
      responsibilities: [
        "โทรหา KOL / KOC เพื่อยืนยันข้อมูลและคุยเรื่องความร่วมมือ ตามรายชื่อและสคริปต์ที่บริษัทเตรียมไว้",
        "งานอื่น ๆ ตามที่ผู้จัดการมอบหมาย",
      ],
      qualifications: [
        "มีโน้ตบุ๊กส่วนตัว",
        "คล่องแคล่ว สื่อสารดี แก้ปัญหาเฉพาะหน้าได้",
        "ไม่มีประสบการณ์ก็สมัครได้ มีสอนงาน",
      ],
      niceToHave: ["มีประสบการณ์ด้าน Telesale"],
      perks: [
        "บริษัทเตรียมรายชื่อและสคริปต์สำหรับการโทรให้",
        "มีคนสอนงานและให้คำแนะนำระหว่างทำงาน",
        "ทีมเป็นกันเอง กระตือรือร้น และทำงานแบบมืออาชีพ",
        "เวลายืดหยุ่น เหมาะกับนักศึกษาและคนที่อยากหารายได้เสริม",
      ],
      tags: ["Part-time", "เหมาะกับนักศึกษา", "มีสอนงาน"],
      schedule: "ยืดหยุ่น สลับกะได้ ทำงาน 2 – 3 วัน/สัปดาห์",
    },
    en: {
      title: "Telesales (Part-time)",
      subtitle: "Call KOLs and KOCs to confirm collaborations",
      summary: "Call KOLs and KOCs to confirm collaborations, with a script and training provided. 2 to 3 days a week, good for students.",
      responsibilities: [
        "Call KOLs and KOCs to confirm details and talk about collaborations, using the list and script the company provides",
        "Other tasks assigned by your manager",
      ],
      qualifications: [
        "Your own laptop",
        "Quick, good on the phone, able to handle problems on the spot",
        "No experience needed; we train you",
      ],
      niceToHave: ["Telesales experience"],
      perks: [
        "Call list and script provided",
        "Training and guidance while you work",
        "A friendly, energetic team that takes the work seriously",
        "Flexible hours that suit students and anyone looking for side income",
      ],
      tags: ["Part-time", "Good for students", "Training provided"],
      schedule: "Flexible, shifts can be swapped, 2 to 3 days a week",
    },
    zh: {
      title: "兼职电话销售",
      subtitle: "打电话与 KOL / KOC 确认合作",
      summary: "按名单和话术打电话给 KOL / KOC 确认合作，有培训。每周 2–3 天，适合学生。",
      responsibilities: [
        "按公司提供的名单和话术，打电话给 KOL / KOC 确认信息、沟通合作",
        "完成经理安排的其他工作",
      ],
      qualifications: ["自带笔记本电脑", "反应快，表达好，能处理突发情况", "无经验可投，有培训"],
      niceToHave: ["有电话销售经验"],
      perks: [
        "公司提供通话名单和话术",
        "有人带，工作中随时指导",
        "团队氛围轻松，做事积极专业",
        "时间灵活，适合学生和想赚外快的人",
      ],
      tags: ["兼职", "适合学生", "有培训"],
      schedule: "时间灵活，可换班，每周 2–3 天",
    },
    vi: {
      title: "Telesale Part-time",
      subtitle: "Gọi điện xác nhận hợp tác với KOL / KOC",
      summary: "Gọi điện xác nhận hợp tác với KOL / KOC, có kịch bản và hướng dẫn. Làm 2 đến 3 ngày/tuần, hợp với sinh viên.",
      responsibilities: [
        "Gọi cho KOL / KOC để xác nhận thông tin và trao đổi về hợp tác, theo danh sách và kịch bản công ty chuẩn bị",
        "Các việc khác do quản lý giao",
      ],
      qualifications: [
        "Có laptop riêng",
        "Nhanh nhẹn, giao tiếp tốt, xử lý tình huống được",
        "Chưa có kinh nghiệm vẫn ứng tuyển được, có hướng dẫn",
      ],
      niceToHave: ["Có kinh nghiệm telesale"],
      perks: [
        "Công ty chuẩn bị sẵn danh sách và kịch bản gọi",
        "Có người hướng dẫn trong lúc làm",
        "Team thân thiện, năng động, làm việc chuyên nghiệp",
        "Giờ giấc linh hoạt, hợp với sinh viên và người muốn kiếm thêm thu nhập",
      ],
      tags: ["Part-time", "Hợp với sinh viên", "Có hướng dẫn"],
      schedule: "Linh hoạt, đổi ca được, 2 đến 3 ngày/tuần",
    },
  },
};

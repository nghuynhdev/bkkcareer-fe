export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://bkkcareer.online").replace(/\/$/, "");

export const company = {
  name: "Rich and Fun",
  legalName: "บริษัท ริช แอนด์ ฟัน จำกัด",
  legalNameEn: "Rich and Fun Co., Ltd.",
  email: "richandfunoffice@gmail.com",
  lineId: "dengmei172",
  linePhone: "0909031050",
  wechatId: "dengmei172",
  address: {
    building: "PIER 111 อาคาร M2 ชั้น 19 (ห้อง 1907)",
    street: "111 ถนนราชดำริ",
    streetEn: "111 Ratchadamri Road",
    locality: "แขวงลุมพินี เขตปทุมวัน",
    localityEn: "Pathum Wan",
    region: "กรุงเทพมหานคร",
    regionEn: "Bangkok",
    postalCode: "10330",
    country: "TH",
    landmark: "ใกล้ CentralWorld",
  },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pier+111+Ratchadamri+Bangkok",
};

export function lineUrl(id = company.lineId) {
  return `https://line.me/ti/p/~${encodeURIComponent(id)}`;
}

export function mailtoApply(jobTitle?: string) {
  const subject = jobTitle ? `สมัครงานตำแหน่ง ${jobTitle}` : "สมัครงาน Rich and Fun";
  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}`;
}

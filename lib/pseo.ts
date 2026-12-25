export type PseoService = Readonly<{
  kind: 'service';
  slug: string;
  name: string;
  title: string;
  description: string;
  intent: string;
  buyer: string;
  context: string;
  workflow: readonly string[];
  deliverables: readonly string[];
  evidence: readonly string[];
  readiness: string;
  agencySlug: string;
  agencyName: string;
  agencyThaiName: string;
  agencyStatus: 'incubating' | 'target' | 'locked';
  agencyStage: string;
}>;

export const pseoService: PseoService = {
  "kind": "service",
  "slug": "property-data-operations-strategy",
  "name": "วางแผนข้อมูลและการดูแลทรัพย์สิน (แผนในอนาคต)",
  "title": "วางแผนข้อมูลและการดูแลอาคาร สำหรับเจ้าของทรัพย์สิน",
  "description": "จัดข้อมูลทรัพย์สินและการดูแลให้เป็นแผนผังเดียว สำหรับใช้ตัดสินใจเรื่องทรัพย์สินที่ถืออยู่",
  "intent": "ต้องการเอาข้อมูลทำเล ทรัพย์สิน และการดูแลมาใช้ตัดสินใจอย่างเป็นระบบ",
  "buyer": "เจ้าของทรัพย์สิน ผู้พัฒนาโครงการ และผู้บริหารอาคาร",
  "context": "เป็นบริการที่วางแผนไว้ในอนาคต ด้านกลยุทธ์และวิธีดูแลทรัพย์สิน ยังไม่ใช่นายหน้า และไม่รับประกันผลตอบแทน",
  "workflow": [
    "ตกลงว่ามีทรัพย์สินอะไร และอยากตัดสินใจเรื่องอะไร",
    "รวบรวมข้อมูลทำเล ตัวอาคาร และการดูแล",
    "แยกแหล่งข้อมูล สมมติฐาน ข้อจำกัด และคนรับผิดชอบ",
    "ส่งแผนผังการตัดสินใจให้เจ้าของเลือกเรื่องที่จะทดลอง"
  ],
  "deliverables": [
    "บัญชีข้อมูลทรัพย์สิน",
    "แผนผังการตัดสินใจเรื่องทรัพย์สินและการดูแล",
    "ตารางคุณภาพข้อมูลและคนรับผิดชอบ",
    "ขอบเขตการทดลองและรอบทบทวน"
  ],
  "evidence": [
    "ไม่อ้างราคาประเมิน อัตราเช่า ผลตอบแทน หรือข้อมูลตลาดที่ไม่ได้ตรวจ",
    "เว็บนี้ไม่เก็บข้อมูลผู้เช่าหรือเอกสารสิทธิ์",
    "งานนายหน้า กฎหมาย และการประเมินราคา ต้องใช้ผู้มีคุณสมบัติเหมาะสม"
  ],
  "readiness": "ต้องมีเจ้าของทรัพย์สิน สิทธิ์ใช้ข้อมูล คนตรวจด้านกฎหมายและข้อมูลส่วนบุคคล และหัวหน้าฝ่ายดูแลอาคาร ก่อนเปิดรับงาน",
  "agencySlug": "real-estate",
  "agencyName": "Real Estate",
  "agencyThaiName": "อสังหาริมทรัพย์",
  "agencyStatus": "locked",
  "agencyStage": "P3"
};

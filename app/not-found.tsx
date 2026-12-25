import Link from 'next/link';
import { PseoHeader } from '@/components/pseo-page';

export default function NotFound() {
  return <div className="pseo-shell"><PseoHeader /><main id="main-content" className="pseo-main"><section className="pseo-index-hero"><h1>ไม่พบหน้านี้</h1><p>ลิงก์อาจพิมพ์ผิด หรือหน้านี้ไม่มีแล้ว</p><p><Link className="pseo-button" href="/">กลับหน้าแรก</Link></p></section></main></div>;
}

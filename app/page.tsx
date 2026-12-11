import Link from 'next/link';
import { pseoService } from '@/lib/pseo';
import { LangText } from '@/components/lang-text';
import SiteLinks, { portfolioHref } from '@/components/site-links';
import { type AgencyStatus, readinessCopy } from '@/lib/readiness';
import { site } from '@/lib/site';
import { serviceFlow } from '@/lib/service-flow';
import { FlowDiagram } from '@bookchaowalit/ui-flow-diagram';
import '@bookchaowalit/ui-flow-diagram/styles.css';
import { SiteMark } from '@/components/site-mark';
import { FloorPlan } from '@/components/floor-plan';

export default function HomePage() {
  const readiness = readinessCopy(site.status);
  // Widened so the same page compiles for every vertical, whatever its status literal.
  const locked = (site.status as AgencyStatus) === 'locked';
  const servicePath = `/services/${pseoService.slug}`;
  const sheet = String(site.number).padStart(2, '0');

  // Floor plan: the page is one plan drawn on a grid with axis labels. Each section is a room with walls and a
  // door gap (ENTRY, DATA, ASSET, OPS, ACCESS — the artifact's room names), scope items are sub-rooms of ASSET,
  // and a dimension line runs across the top of the plan.
  return (
    <div className={`site-shell plan-shell archetype-${site.design.archetype}`} data-site={site.slug}>
      <header className="site-header plan-titlebar">
        <a className="brand" href="#top">
          <SiteMark />
          <span><strong>{site.name}</strong><small>{site.thaiName}</small></span>
        </a>
        <p className="plan-sheet" aria-hidden="true">SHEET A-{sheet} · FLOOR PLAN</p>
        <nav aria-label="เมนูหลัก" className="plan-nav"><a href="#offer"><span aria-hidden="true">03</span>ขอบเขต</a><a href="#readiness"><span aria-hidden="true">05</span>ความพร้อม</a><Link href={servicePath}><span aria-hidden="true">↗</span>บริการ</Link></nav>
      </header>

      <main id="main-content" className="site-main plan">
        <div className="plan-axis plan-axis-top" aria-hidden="true"><span>A</span><span>B</span><span>C</span><span>D</span></div>
        <div className="plan-dimension" aria-hidden="true"><i /><span>A — D</span><i /></div>

        <div className="plan-grid">
          <section id="top" className="hero plan-room-block plan-entry">
            <p className="plan-tag" aria-hidden="true"><span>01</span>ENTRY</p>
            <div className="hero-copy">
              <h1><LangText text={site.promise} /></h1>
              <p className="hero-thesis"><LangText text={site.design.thesis} /></p>
              <div className="hero-actions">
                <a className="primary-link" href="#offer">{site.cta}<span className="link-mark" aria-hidden="true" /></a>
                {locked ? <span className="status-badge">ยังไม่เปิดรับงาน</span> : null}
              </div>
              {/* No portfolio link here: the readiness note below holds the page's one link to it (pSEO plan). */}
              {locked ? <p className="locked-note">{site.fit}</p> : null}
              <Link className="pseo-home-link" href={servicePath}>ดู service page <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="hero-art plan-keyplan">
              <FloorPlan />
              <p className="artifact-caption" lang="en">{site.design.artifactCaption}</p>
            </div>
          </section>

          <section className="plan-room-block plan-data" aria-labelledby="data-title">
            <p className="plan-tag" aria-hidden="true"><span>02</span>DATA</p>
            <h2 id="data-title" className="plan-dim-head">โจทย์ที่ต้องทำให้เห็นชัด</h2>
            <p className="plan-lead">{site.problem}</p>
            <dl className="plan-schedule" aria-label="ขอบเขตของ vertical">
              <div><dt>สำหรับใคร</dt><dd>{site.buyer}</dd></div>
              <div><dt>เริ่มจาก</dt><dd><LangText text={site.offer} /></dd></div>
              <div><dt>สถานะ</dt><dd>{readiness.label}</dd></div>
            </dl>
          </section>

          <section id="offer" className="plan-room-block plan-asset" aria-labelledby="offer-title">
            <p className="plan-tag" aria-hidden="true"><span>03</span>ASSET</p>
            <h2 id="offer-title"><LangText text={site.offer} /></h2>
            <p className="plan-detail">{site.offerDetail}</p>
            <h3 className="plan-subhead">ขอบเขตตั้งต้น</h3>
            <ul className="plan-subrooms">{site.scope.map((item, index) => <li key={item}><span aria-hidden="true">03.{index + 1}</span><strong><LangText text={item} /></strong></li>)}</ul>
            <dl className="plan-notes">
              <div><dt>สิ่งที่ต้อง build</dt><dd><LangText text={site.asset} /></dd></div>
              <div><dt>fit ตอนนี้</dt><dd>{site.fit}</dd></div>
            </dl>
          </section>

          <section id="flow" className="plan-room-block plan-ops flow-section" aria-labelledby="flow-title">
            <p className="plan-tag" aria-hidden="true"><span>04</span>OPS</p>
            <h2 id="flow-title">ขั้นตอนทำงาน</h2>
            <FlowDiagram spec={serviceFlow} ariaLabel={`${site.offer}: ${pseoService.workflow.join(' → ')}`} />
          </section>

          <section id="readiness" className="plan-room-block plan-access" aria-labelledby="readiness-title">
            <p className="plan-tag" aria-hidden="true"><span>05</span>ACCESS</p>
            <div><h2 id="readiness-title">สถานะที่พูดได้ตรง ๆ</h2><p>หน้านี้เป็นตัวอย่างแนวคิดบริการ ยังไม่มีแบบฟอร์มรับงานและไม่เก็บข้อมูลลูกค้า</p></div>
            <div className="readiness-note"><strong>{readiness.label}</strong><p>{readiness.note}</p>{/* No inquiry call to action until the readiness gate opens intake (AGENTS.md); point to the portfolio instead. */}<a className="readiness-link" href={portfolioHref}>ดูทั้ง 14 กลุ่มงาน <span aria-hidden="true">↗</span></a></div>
          </section>
        </div>

        <footer className="site-footer plan-footer"><span className="plan-legend" aria-hidden="true"><i className="lg-wall" />WALL<i className="lg-door" />DOOR<i className="lg-win" />WINDOW</span><span className="plan-footer-name"><SiteMark className="site-mark-sm" />SE / {site.name}</span><span>ตัวอย่างบริการ · ไม่มีชื่อหรือผลงานลูกค้า</span><SiteLinks /></footer>
      </main>
    </div>
  );
}

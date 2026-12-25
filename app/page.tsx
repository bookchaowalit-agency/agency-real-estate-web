import Link from 'next/link';
import { pseoService } from '@/lib/pseo';
import { LangText } from '@/components/lang-text';
import SiteLinks, { portfolioHref } from '@/components/site-links';
import { type AgencyStatus, readinessCopy } from '@/lib/readiness';
import { site } from '@/lib/site';
import { serviceFlow } from '@/lib/service-flow';
import { FlowDiagram } from '@bookchaowalit/ui-flow-diagram';
import '@bookchaowalit/ui-flow-diagram/styles.css';

function Artifact() {
  const labels = site.scope.slice(0, 4);

  switch (site.design.motif as string) {
    case 'editorial':
      return <div className="artifact artifact-editorial" aria-hidden="true"><span>NO. {String(site.number).padStart(2, '0')} / role scorecard</span><strong>Role scorecard</strong><ol className="editorial-rows"><li>ผลลัพธ์ที่ role ต้องส่ง</li><li>หลักฐานที่ใช้ตัดสินแต่ละข้อ</li><li>ผู้ตัดสินใจและจุดส่งต่อ</li></ol><i /><em>fit / proof / handoff</em></div>;
    case 'terminal':
      return <div className="artifact artifact-terminal" aria-hidden="true"><div className="terminal-top">READINESS_CONSOLE</div>{labels.map((label, index) => <div className="terminal-row" key={label}><span>{String(index + 1).padStart(2, '0')}</span><strong>{label}</strong><i /></div>)}<small>status: inspectable</small></div>;
    case 'blueprint':
      return <div className="artifact artifact-blueprint" aria-hidden="true"><span className="blueprint-axis blueprint-axis-x" /><span className="blueprint-axis blueprint-axis-y" /><span className="blueprint-node node-a" /><span className="blueprint-node node-b" /><span className="blueprint-node node-c" /><span className="blueprint-label label-a">ฐานเดิม</span><span className="blueprint-label label-b">ต้นแบบ</span><span className="blueprint-label label-c">ตรวจรับ</span><strong>ONE WORKFLOW</strong><small>baseline → prototype → acceptance</small></div>;
    case 'boardpaper':
      return <div className="artifact artifact-boardpaper" aria-hidden="true"><div className="boardpaper-head"><strong>CONTROL REGISTER</strong><span>REV / 01</span></div>{labels.map((label, index) => <div className="boardpaper-row" key={label}><span>0{index + 1}</span><strong>{label}</strong><i>owner / evidence</i></div>)}</div>;
    case 'dealroom':
      return <div className="artifact artifact-dealroom" aria-hidden="true"><div className="dealroom-ticker"><strong>FACT</strong><span>ASSUMPTION</span><em>GAP</em></div><div className="dealroom-bars"><i><b>ข้อเท็จจริง</b></i><i><b>สมมติฐาน</b></i><i><b>ช่องว่าง</b></i></div><small>DILIGENCE / TRACEABLE</small></div>;
    case 'fieldmanual':
      return <div className="artifact artifact-fieldmanual" aria-hidden="true"><div className="fieldmanual-stamp">FIELD<br />CHECK</div><div className="fieldmanual-route"><i /><i /><i /><i /></div><strong>ASSET / RISK / ACCEPTANCE</strong><small>HANDOFF MAP — REV A</small></div>;
    case 'labnote':
      return <div className="artifact artifact-labnote" aria-hidden="true"><span className="lab-orbit orbit-one" /><span className="lab-orbit orbit-two" /><span className="lab-node lab-node-a" /><span className="lab-node lab-node-b" /><span className="lab-node lab-node-c" /><strong>TECH → IP → MARKET</strong><small>unknowns remain visible</small></div>;
    case 'chambers':
      return <div className="artifact artifact-chambers" aria-hidden="true"><div className="chambers-seal">ก</div><div className="chambers-rule" /><strong>สิทธิ / หน้าที่ / ผู้รับผิดชอบ</strong><em>RIGHT / DUTY / OWNER</em><small>CAPABILITY FOLIO / FUTURE</small></div>;
    case 'capitalledger':
      return <div className="artifact artifact-capitalledger" aria-hidden="true"><div className="ledger-head"><strong>CAPITAL LEDGER</strong><span>THESIS</span></div>{labels.slice(0, 3).map((label, index) => <div className="ledger-row" key={label}><span>0{index + 1}</span><strong>{label}</strong><i /></div>)}<small>risk / governance / operations</small></div>;
    case 'clinical':
      return <div className="artifact artifact-clinical" aria-hidden="true"><div className="clinical-pulse"><i /><i /><i /><i /><i /></div><strong>SAFETY FIRST / EVIDENCE NEXT</strong><small>qualified review boundary</small></div>;
    case 'architectural':
      return <div className="artifact artifact-architectural" aria-hidden="true"><div className="plan-room room-one">ข้อมูล</div><div className="plan-room room-two">ทรัพย์สิน</div><div className="plan-room room-three">การดูแล</div><div className="plan-door" /><strong>ตัวอย่างแผนอาคาร</strong></div>;
    case 'solarfield':
      return <div className="artifact artifact-solarfield" aria-hidden="true"><div className="solar-sun" /><span className="solar-orbit solar-orbit-one" /><span className="solar-orbit solar-orbit-two" /><strong>PROJECT / PERMIT / GRID</strong><small>OPERATING RISK VISIBLE</small></div>;
    case 'missionbrief':
      return <div className="artifact artifact-missionbrief" aria-hidden="true"><div className="mission-stamp">MISSION<br />ASSURANCE</div><div className="mission-grid"><i /><i /><i /><i /><i /><i /></div><strong>AUTHORIZATION BOUNDARY</strong></div>;
    case 'riskmatrix':
      return <div className="artifact artifact-riskmatrix" aria-hidden="true"><div className="risk-cells">{Array.from({ length: 9 }, (_, index) => <i key={index} />)}</div><strong>EXPOSURE / CAPITAL / TRANSFER</strong><small>DATA BEFORE STRUCTURE</small></div>;
    default:
      return null;
  }
}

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
          <span className="brand-mark" aria-hidden="true">{sheet}</span>
          <span><strong>{site.name}</strong><small>{site.thaiName}</small></span>
        </a>
        <p className="plan-sheet" aria-hidden="true">SHEET A-{sheet} · FLOOR PLAN</p>
        <nav aria-label="เมนูหลัก"><a href="#offer">ขอบเขต</a><a href="#readiness">ความพร้อม</a><Link href={servicePath}>บริการ</Link></nav>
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
              <Link className="pseo-home-link" href={servicePath}>ดูรายละเอียดบริการ <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="hero-art plan-keyplan">
              <Artifact />
              <p className="artifact-caption">{site.design.artifactCaption}</p>
            </div>
          </section>

          <section className="plan-room-block plan-data" aria-labelledby="data-title">
            <p className="plan-tag" aria-hidden="true"><span>02</span>DATA</p>
            <h2 id="data-title">ปัญหาที่อยากช่วยแก้</h2>
            <p className="plan-lead">{site.problem}</p>
            <dl className="plan-schedule" aria-label="สรุปบริการ">
              <div><dt>สำหรับใคร</dt><dd>{site.buyer}</dd></div>
              <div><dt>บริการแรก</dt><dd><LangText text={site.offer} /></dd></div>
              <div><dt>สถานะ</dt><dd>{readiness.label}</dd></div>
            </dl>
          </section>

          <section id="offer" className="plan-room-block plan-asset" aria-labelledby="offer-title">
            <p className="plan-tag" aria-hidden="true"><span>03</span>ASSET</p>
            <h2 id="offer-title"><LangText text={site.offer} /></h2>
            <p className="plan-detail">{site.offerDetail}</p>
            <h3 className="plan-subhead">ขอบเขตที่วางแผนไว้</h3>
            <ul className="plan-subrooms">{site.scopeLabels.map((item, index) => <li key={item}><span aria-hidden="true">03.{index + 1}</span><strong><LangText text={item} /></strong></li>)}</ul>
            <dl className="plan-notes">
              <div><dt>สิ่งที่จะได้</dt><dd><ul className="plain-list">{pseoService.deliverables.map((item) => <li key={item}>{item}</li>)}</ul></dd></div>
              <div><dt>ข้อจำกัดที่ควรรู้</dt><dd><ul className="plain-list">{pseoService.evidence.map((item) => <li key={item}>{item}</li>)}</ul></dd></div>
            </dl>
          </section>

          <section id="flow" className="plan-room-block plan-ops flow-section" aria-labelledby="flow-title">
            <p className="plan-tag" aria-hidden="true"><span>04</span>OPS</p>
            <h2 id="flow-title">เริ่มอย่างไร</h2>
            <FlowDiagram spec={serviceFlow} ariaLabel={`${site.offer}: ${pseoService.workflow.join(' → ')}`} />
          </section>

          <section id="readiness" className="plan-room-block plan-access" aria-labelledby="readiness-title">
            <p className="plan-tag" aria-hidden="true"><span>05</span>ACCESS</p>
            <div><h2 id="readiness-title">ตอนนี้อยู่ขั้นไหน</h2><p>หน้านี้เป็นตัวอย่างแนวคิดบริการ ยังไม่มีแบบฟอร์มรับงานและไม่เก็บข้อมูลลูกค้า</p></div>
            <div className="readiness-note"><strong>{readiness.label}</strong><p>{readiness.note}</p>{/* The advisory service stays closed; rooms go through the property site (owner approval 2026-12-25, AGENTS.md). */}<p>หาห้อง หรือมีห้องให้เช่าหรือขาย ใช้เว็บบ้านกลางของเราได้แล้ว</p><div style={{ display: 'flex', flexWrap: 'wrap', columnGap: 20 }}><a className="readiness-link" href="https://baanklang.vercel.app/wanted">ฝากหาห้อง <span aria-hidden="true">↗</span></a> <a className="readiness-link" href="https://baanklang.vercel.app/post">ฝากห้องฟรี <span aria-hidden="true">↗</span></a> <a className="readiness-link" href={portfolioHref}>ดูทั้ง 14 กลุ่มงาน <span aria-hidden="true">↗</span></a></div></div>
          </section>
        </div>

        <footer className="site-footer plan-footer"><span>{site.name}</span><span>ตัวอย่างบริการ · ไม่มีชื่อหรือผลงานลูกค้า</span><SiteLinks /></footer>
      </main>
    </div>
  );
}

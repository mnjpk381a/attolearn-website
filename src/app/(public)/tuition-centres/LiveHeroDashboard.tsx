import Image from "next/image";

const tutors = [
  ["Sarah Mitchell", "Mathematics Tutor", "28", "/images/tuition-centres/tutor-woman-v2.png"],
  ["James Carter", "Physics Tutor", "32", "/images/tuition-centres/tutor-man-v2.png"],
  ["Emily Baxter", "English Tutor", "26", "/images/tuition-centres/tutor-emily-baxter-generated.png"],
] as const;
const learners = [
  ["Lachlan Brown", "Year 8 · Mathematics", "82%", "/images/tuition-centres/learner-lachlan-generated.png"],
  ["Sophie Williams", "Year 7 · Science", "76%", "/images/tuition-centres/learner-sophie-generated.png"],
  ["Noah Johnson", "Year 9 · English", "68%", "/images/tuition-centres/learner-noah-generated.png"],
] as const;

function PeopleCard({ title, rows, learner = false }: { title: string; rows: typeof tutors | typeof learners; learner?: boolean }) {
  return <article className="live-dash-card"><header><h3>{title}</h3><span>View all</span></header><div className="live-dash-people">{rows.map(([name, role, stat, image]) => <div className="live-dash-person" key={name}><Image src={image} alt="" width={44} height={44} /><div><strong>{name}</strong><small>{role}</small></div><b className={learner ? "live-dash-score" : ""}>{stat}{!learner && <small>Learners</small>}</b></div>)}</div></article>;
}

export default function LiveHeroDashboard() {
  return <figure className="live-hero-dashboard"><div className="live-dash-grid"><div className="live-dash-stack"><PeopleCard title="Tutors" rows={tutors} /><PeopleCard title="Learners" rows={learners} learner /></div><div className="live-dash-stack"><article className="live-dash-card live-dash-progress"><h3>Centre Progress</h3><p>Assessments Completed</p><strong>1,342</strong><small>↑ 18% · This Month</small><div className="live-dash-chart" aria-hidden="true">{[24,34,29,48,46,61,58,72,68,88].map((height, index) => <i key={index} style={{height:`${height}%`}} />)}</div></article><article className="live-dash-callout"><span aria-hidden="true">✓</span><div><h3>Consistent Practice</h3><p>Shared Assessments.<br />Better Outcomes.</p></div></article><article className="live-dash-card live-dash-subjects"><h3>Performance Overview <small>By Subject</small></h3>{[["Mathematics","78%"],["Science","72%"],["English","68%"],["Other","60%"]].map(([name,value]) => <div key={name}><span>{name}</span><i><b style={{width:value}} /></i><strong>{value}</strong></div>)}</article></div></div><figcaption>Illustrative dashboard with fictional people and example figures. These are not customer results.</figcaption></figure>;
}

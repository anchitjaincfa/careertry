import Link from "next/link";
import { SYNTHETIC_LABEL } from "@/contracts/copy";

export function ConsoleShell({ eyebrow, title, description, children }:{ eyebrow:string; title:string; description:string; children:React.ReactNode }) {
  return <><header className="console-top"><Link href="/">CareerTry</Link><nav aria-label="Demo consoles"><Link href="/educator">Educator</Link><Link href="/editorial">Editorial</Link><Link href="/admin">Admin</Link></nav></header><div className="synthetic-band" role="note">{SYNTHETIC_LABEL}</div><main id="main" className="console-main"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="lede">{description}</p>{children}</main></>;
}

export function Panel({ title, children }:{title:string;children:React.ReactNode}) { return <section className="console-panel"><h2>{title}</h2>{children}</section>; }
export function Stat({ label, value, detail }:{label:string;value:string;detail:string}) { return <div className="stat"><p>{label}</p><strong>{value}</strong><span>{detail}</span></div>; }

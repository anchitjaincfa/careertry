import { ILLUSTRATIVE_LABEL } from "@/contracts/copy";

export function DemoBanner() {
  return <div className="demo-banner" role="note"><span aria-hidden="true">◇</span> {ILLUSTRATIVE_LABEL}</div>;
}

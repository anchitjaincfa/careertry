type ReleasedBand = "suppressed" | "few" | "some" | "most" | "nearly all";
const bandWidth: Record<Exclude<ReleasedBand,"suppressed">,number> = { few:20, some:45, most:72, "nearly all":90 };
const display = (value:ReleasedBand) => value === "suppressed" ? "<10 — suppressed" : value;
export function AggregateChart({ rows }:{ rows:readonly {label:string;value:ReleasedBand}[] }) {
  return <div className="aggregate-chart" aria-label="Released qualitative aggregate bands"><figure>{rows.map((row)=><div className="bar-row" key={row.label}><span>{row.label}</span><div className="bar-track" aria-hidden="true">{row.value === "suppressed" ? null : <i style={{width:`${bandWidth[row.value]}%`}} />}</div><b>{display(row.value)}</b></div>)}</figure><table><caption>Text equivalent for aggregate chart</caption><thead><tr><th>Measure</th><th>Released band</th></tr></thead><tbody>{rows.map((row)=><tr key={row.label}><th>{row.label}</th><td>{display(row.value)}</td></tr>)}</tbody></table></div>;
}

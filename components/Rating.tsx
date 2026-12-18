export function Rating({value}:{value:number}){return <span className="text-amber-500" aria-label={`${value} out of 5 stars`}>★★★★★ <span className="text-sm text-slate-500">{value}</span></span>}

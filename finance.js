export const rupiah = value => new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(Number(value)||0);
export function summarize(transactions){let income=0,expense=0;for(const t of transactions){const amount=Math.max(0,Math.round(Number(t.amount)||0));if(t.type==='income')income+=amount;else if(t.type==='expense')expense+=amount;}return {income,expense,balance:income-expense,net:income-expense,count:transactions.length};}
export function filterByPeriod(transactions,start,end){return transactions.filter(t=>(!start||t.date>=start)&&(!end||t.date<=end)).sort((a,b)=>b.date.localeCompare(a.date)||b.id-a.id);}
export function escapeCsv(value){const s=String(value??'');return '"'+s.replace(/"/g,'""')+'"';}

import { legal, LEGAL_DRAFT } from '../data/legal'
import { useMeta } from '../hooks'
import NotFound from './NotFound'
const Marked = ({ t }: { t: string }) => <>{t.split(/(\[TODO:[^\]]*\])/g).map((s, i) => s.startsWith('[TODO:') ? <mark key={i} className="rounded bg-amber-200 px-1 text-amber-950">{s}</mark> : s)}</>
export default function Legal({ page }: { page: string }) {
 const d = legal[page]
 useMeta(d ? `${d.title} | TOOLORA` : 'Not found | TOOLORA', d?.description ?? '', { noindex: LEGAL_DRAFT || !d })
 if (!d) return <NotFound />
 return <article className="mx-auto max-w-2xl px-4 py-12"><h1 className="text-3xl font-bold">{d.title}</h1>
  {LEGAL_DRAFT && <p role="note" className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 dark:bg-amber-500/10 dark:text-amber-200"><strong>Draft.</strong> This is not legal advice and has not been reviewed. Highlighted [TODO] items must be completed in <code>src/data/legal.ts</code> before launch.</p>}
  {d.sections.map(s => <section key={s.h} className="mt-8"><h2 className="text-xl font-semibold">{s.h}</h2>{s.p.map((p, i) => <p key={i} className="mt-2 text-slate-600 dark:text-slate-400"><Marked t={p} /></p>)}</section>)}</article>
}

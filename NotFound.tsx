import { Link } from 'react-router-dom'
import { useMeta } from '../hooks'
export default function NotFound(){useMeta('Page not found | TOOLORA','This page does not exist.',{noindex:true})
 return <div className="mx-auto max-w-md px-4 py-24 text-center"><h1 className="text-2xl font-bold">Page not found</h1><p className="mt-2 text-slate-500">That address doesn’t match any page or tool.</p><Link to="/tools" className="btn-primary mt-6">Browse all tools</Link></div>}

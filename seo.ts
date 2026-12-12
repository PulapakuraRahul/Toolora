import { tools, type Tool } from './tools'
const n = tools.length, done = tools.filter(t => t.implemented).length
export const toolMeta = (t: Tool) => ({ title: `${t.name} – Free Online Tool | TOOLORA`, description: `${t.description} Free, private and no signup: it runs in your browser.` })
export const pageMeta = {
 home: { title: 'TOOLORA – One place. Every tool you need.', description: 'Free online tools to convert, create, calculate, edit and simplify your everyday work.' },
 tools: { title: 'All Tools | TOOLORA', description: `Browse ${n} free online tools by category or search. ${done} are ready to use now.` }}

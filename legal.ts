// DRAFT legal content. Edit freely. Anything in [TODO: ...] is highlighted on the page and must be completed.
// Not legal advice: have a qualified lawyer review before launch. Set LEGAL_DRAFT to false only after review.
export const LEGAL_DRAFT = true
export interface Doc { title: string; description: string; sections: { h: string; p: string[] }[] }
export const legal: Record<string, Doc> = {
 privacy: { title: 'Privacy Policy', description: 'How TOOLORA handles your data. Draft, pending review.', sections: [
  { h: 'Who we are', p: ['[TODO: legal name of the operator and a way to contact them. Do not publish until this is real.]'] },
  { h: 'What the tools do with your input', p: ['The working tools process the text and files you give them inside your browser. They are not sent to a TOOLORA server by the tools.', '[TODO: confirm this stays true for every tool before each release.]'] },
  { h: 'What is stored in your browser', p: ['Your favorite tools, recently used tools and light/dark preference are saved in your browser’s local storage. This stays on your device.'] },
  { h: 'Third parties', p: ['Pages load fonts from Google Fonts, so Google may receive your IP address. [TODO: self-host fonts or keep this disclosure.]', 'Our hosting provider may keep technical logs. [TODO: name the host and the retention period.]', 'No analytics or advertising is used at the moment. [TODO: update this section before adding either.]'] },
  { h: 'Your rights', p: ['[TODO: rights and legal bases that apply to your users (for example India, EU/UK), written with a lawyer.]'] },
  { h: 'Changes and contact', p: ['[TODO: last-updated date.]', '[TODO: privacy contact method.]'] }] },
 terms: { title: 'Terms of Service', description: 'Terms for using TOOLORA. Draft, pending review.', sections: [
  { h: 'Using TOOLORA', p: ['TOOLORA provides free online tools. By using the site you agree to these terms. [TODO: lawyer to confirm wording.]'] },
  { h: 'No warranty', p: ['Tools are provided as they are, without promises about accuracy or availability. Check important results yourself. [TODO: formal disclaimer.]'] },
  { h: 'Your content', p: ['You keep ownership of what you enter. You are responsible for having the right to process it.'] },
  { h: 'Acceptable use', p: ['Do not use the site to break the law, attack the service or process content you have no right to use. [TODO: complete list.]'] },
  { h: 'Liability and governing law', p: ['[TODO: limitation of liability.]', '[TODO: governing law and jurisdiction.]'] },
  { h: 'Changes and contact', p: ['[TODO: how changes are announced and the last-updated date.]', '[TODO: contact method.]'] }] },
 about: { title: 'About TOOLORA', description: 'What TOOLORA is. Draft page.', sections: [
  { h: 'What it is', p: ['TOOLORA is a growing collection of free online tools for everyday tasks. Working tools run in your browser, with no signup.'] },
  { h: 'Who is behind it', p: ['[TODO: add a short, true description of the team or founder.]'] }] },
 contact: { title: 'Contact', description: 'How to contact TOOLORA. Draft page.', sections: [
  { h: 'Get in touch', p: ['[TODO: add a real contact email or form. No address or email has been published yet.]'] },
  { h: 'Response times', p: ['[TODO: state expected reply time, or remove this section.]'] }] } }

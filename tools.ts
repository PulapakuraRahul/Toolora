import { Image, FileText, Type, Code2, Sparkles, Palette, type LucideIcon } from 'lucide-react'
export type CategoryId = 'image'|'pdf'|'text'|'developer'|'everyday'|'creator'
export interface Tool { slug:string; name:string; description:string; category:CategoryId; implemented:boolean; popular?:boolean; added?:string }
export const categories: {id:CategoryId;name:string;blurb:string;icon:LucideIcon}[] = [
 {id:'image',name:'Image Tools',blurb:'Compress, resize, crop and convert pictures.',icon:Image},
 {id:'pdf',name:'PDF Tools',blurb:'Merge, split, rotate and convert PDFs.',icon:FileText},
 {id:'text',name:'Text Tools',blurb:'Count, clean up and transform text.',icon:Type},
 {id:'developer',name:'Developer Tools',blurb:'Format and encode JSON, URLs and more.',icon:Code2},
 {id:'everyday',name:'Everyday Tools',blurb:'Quick calculators and generators.',icon:Sparkles},
 {id:'creator',name:'Creator Tools',blurb:'Sizes and formats for social content.',icon:Palette}]
const t=(slug:string,name:string,category:CategoryId,description:string,o:Partial<Tool>={}):Tool=>({slug,name,category,description,implemented:false,...o})
export const tools: Tool[] = [
 t('image-compressor','Image Compressor','image','Reduce image file size while keeping quality.',{popular:true,implemented:true,added:'2026-12'}),
 t('image-resizer','Image Resizer','image','Resize images to exact dimensions.'),
 t('image-cropper','Image Cropper','image','Crop images to any area or aspect ratio.'),
 t('jpg-to-png','JPG to PNG','image','Convert JPG images to PNG.',{implemented:true,added:'2026-12'}),
 t('png-to-jpg','PNG to JPG','image','Convert PNG images to JPG.'),
 t('webp-converter','WebP Converter','image','Convert images to and from WebP.'),
 t('image-to-base64','Image to Base64','image','Turn an image into a Base64 string.'),
 t('background-color-changer','Background Color Changer','image','Change or fill an image background color.'),
 t('pdf-merger','PDF Merger','pdf','Combine multiple PDFs into one file.',{popular:true,implemented:true,added:'2026-12'}),
 t('pdf-splitter','PDF Splitter','pdf','Split a PDF into separate pages or ranges.'),
 t('pdf-compressor','PDF Compressor','pdf','Make PDF files smaller.'),
 t('pdf-to-images','PDF to Images','pdf','Export each PDF page as an image.'),
 t('images-to-pdf','Images to PDF','pdf','Combine images into a single PDF.',{implemented:true,added:'2026-12'}),
 t('pdf-page-rotator','PDF Page Rotator','pdf','Rotate pages in a PDF.'),
 t('word-counter','Word Counter','text','Count words, characters, sentences and reading time.',{implemented:true,popular:true,added:'2026-12'}),
 t('case-converter','Case Converter','text','Change text to upper, lower, title, sentence and more.',{implemented:true,popular:true,added:'2026-12'}),
 t('text-formatter','Text Formatter','text','Clean up spacing and line breaks in text.'),
 t('duplicate-line-remover','Duplicate Line Remover','text','Remove repeated lines from a list.'),
 t('lorem-ipsum-generator','Lorem Ipsum Generator','text','Generate placeholder text.'),
 t('json-formatter','JSON Formatter','developer','Pretty-print or minify JSON.',{implemented:true,popular:true,added:'2026-12'}),
 t('json-validator','JSON Validator','developer','Check JSON and see exactly where it breaks.',{implemented:true,added:'2026-12'}),
 t('base64-encoder-decoder','Base64 Encoder/Decoder','developer','Encode or decode Base64 text.'),
 t('url-encoder-decoder','URL Encoder/Decoder','developer','Encode or decode URL components.'),
 t('html-entity-encoder-decoder','HTML Entity Encoder/Decoder','developer','Escape or unescape HTML entities.'),
 t('qr-code-generator','QR Code Generator','everyday','Create QR codes for links, text and Wi-Fi.',{implemented:true,popular:true,added:'2026-12'}),
 t('age-calculator','Age Calculator','everyday','Work out exact age from a date of birth.',{implemented:true,added:'2026-12'}),
 t('percentage-calculator','Percentage Calculator','everyday','Solve common percentage problems.'),
 t('youtube-thumbnail-resizer','YouTube Thumbnail Resizer','creator','Resize images to 1280×720 for YouTube.'),
 t('social-media-bio-formatter','Social Media Bio Formatter','creator','Format bios with line breaks and spacing.'),
 t('hashtag-formatter','Hashtag Formatter','creator','Turn words into clean hashtags.')]
export const bySlug=(s?:string)=>tools.find(x=>x.slug===s)
export const catName=(id:CategoryId)=>categories.find(c=>c.id===id)!.name

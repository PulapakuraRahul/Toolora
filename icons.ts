import { Minimize2, Maximize, Crop, FileImage, RefreshCw, Binary, PaintBucket, Combine, Scissors, FileDown, Images, FilePlus2, RotateCw, CaseSensitive, AlignLeft, Eraser, Pilcrow, Braces, CircleCheck, Link2, Code2, QrCode, Cake, Percent, Youtube, AtSign, Hash, ScanText, type LucideIcon } from 'lucide-react'
import type { CategoryId } from './tools'
export const icons: Record<string, LucideIcon> = {
 'image-compressor':Minimize2,'image-resizer':Maximize,'image-cropper':Crop,'jpg-to-png':FileImage,'png-to-jpg':FileImage,'webp-converter':RefreshCw,'image-to-base64':Binary,'background-color-changer':PaintBucket,
 'pdf-merger':Combine,'pdf-splitter':Scissors,'pdf-compressor':FileDown,'pdf-to-images':Images,'images-to-pdf':FilePlus2,'pdf-page-rotator':RotateCw,
 'word-counter':ScanText,'case-converter':CaseSensitive,'text-formatter':AlignLeft,'duplicate-line-remover':Eraser,'lorem-ipsum-generator':Pilcrow,
 'json-formatter':Braces,'json-validator':CircleCheck,'base64-encoder-decoder':Binary,'url-encoder-decoder':Link2,'html-entity-encoder-decoder':Code2,
 'qr-code-generator':QrCode,'age-calculator':Cake,'percentage-calculator':Percent,'youtube-thumbnail-resizer':Youtube,'social-media-bio-formatter':AtSign,'hashtag-formatter':Hash}
export const catColor: Record<CategoryId,string> = {image:'#7c4dff',pdf:'#e5484d',text:'#2f5bff',developer:'#0891b2',everyday:'#12a36b',creator:'#e08a00'}

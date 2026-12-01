// Interface translation. Two tables, English and Hindi, and a tiny lookup.
//
// Only visible text is here: sheet titles, buttons, hints, notes, toasts. File
// names, CSS, colour names that must match a font list, and anything the PDF
// itself carries stay in English, because they are data rather than interface.
//
// Usage:
//   t('Save')                        -> the string in the current language
//   applyStaticText()                -> translate everything marked data-i18n
//   setLang('hi') / getLang()        -> switch and read the choice
//
// A missing key falls back to the English text, so a new string cannot leave a
// blank label behind on the Hindi screen.

export const LANGS = [
  { id: 'en', label: 'English' },
  { id: 'hi', label: 'हिन्दी' },
];

const STORE_KEY = 'pdfeditor.lang';

const EN = {
  // ---------- shell ----------
  'PDF Editor': 'PDF Editor',
  'PDF Editor: free, private PDF editor for Android and the web': 'PDF Editor: free, private PDF editor for Android and the web',
  'Edit, sign, merge, split, compress and convert PDFs on your phone. Files never leave your device.': 'Edit, sign, merge, split, compress and convert PDFs on your phone. Files never leave your device.',
  'Save': 'Save',
  'Undo': 'Undo',
  'Redo': 'Redo',
  'Edit': 'Edit',
  'Pages': 'Pages',
  'Tools': 'Tools',
  'Working…': 'Working…',
  'Drop PDFs or images': 'Drop PDFs or images',
  'Close': 'Close',
  'Cancel': 'Cancel',
  'Done': 'Done',
  'Apply': 'Apply',
  'Delete': 'Delete',
  'Remove': 'Remove',
  'Update': 'Update',
  'Copy': 'Copy',
  'Copied': 'Copied',

  // ---------- home ----------
  'Edit PDFs right on your phone.': 'Edit PDFs right on your phone.',
  'Your files are processed on this device and are never uploaded.': 'Your files are processed on this device and are never uploaded.',
  'Open PDF': 'Open PDF',
  'Images → PDF': 'Images → PDF',
  'Start with a blank page': 'Start with a blank page',
  'On a computer you can also drag and drop files here.': 'On a computer you can also drag and drop files here.',
  'Add text': 'Add text',
  'Sign': 'Sign',
  'Draw & highlight': 'Draw & highlight',
  'Shapes & stamps': 'Shapes & stamps',
  'Whiteout': 'Whiteout',
  'Secure redact': 'Secure redact',
  'Merge': 'Merge',
  'Split': 'Split',
  'Reorder & rotate': 'Reorder & rotate',
  'Compress': 'Compress',
  'PDF → JPG/PNG': 'PDF → JPG/PNG',
  'Fill forms': 'Fill forms',
  'Watermark': 'Watermark',
  'Page numbers': 'Page numbers',
  'Extract text': 'Extract text',
  'Unlock': 'Unlock',
  'Edit details': 'Edit details',

  // ---------- editor toolbar ----------
  'Select': 'Select',
  'Text': 'Text',
  'Draw': 'Draw',
  'Highlight': 'Highlight',
  'Image': 'Image',
  'Stamp': 'Stamp',
  'Redact': 'Redact',
  'Duplicate': 'Duplicate',
  'Front': 'Front',
  'Zoom in': 'Zoom in',
  'Zoom out': 'Zoom out',

  // ---------- tool hints ----------
  'Tap the page where you want to add text.': 'Tap the page where you want to add text.',
  'Tap the page where the image should go.': 'Tap the page where the image should go.',
  'Tap the page where you want to sign.': 'Tap the page where you want to sign.',
  'Tap the page to place a stamp.': 'Tap the page to place a stamp.',
  'Drag over anything to cover it with white. Great for fixing mistakes.': 'Drag over anything to cover it with white. Great for fixing mistakes.',
  // The hint text grows by one sentence when the tool-hint fix lands; both
  // strings are here so the hint stays translated either way.
  'Drag over anything to cover it with white. Great for fixing mistakes. It only covers the page. Use Redact to remove the text.': 'Drag over anything to cover it with white. Great for fixing mistakes. It only covers the page. Use Redact to remove the text.',
  'Drag to black out sensitive info. On save, these pages are flattened so the hidden text is truly removed.': 'Drag to black out sensitive info. On save, these pages are flattened so the hidden text is truly removed.',

  // ---------- pages view ----------
  'Tap pages to select them, then pick an action.': 'Tap pages to select them, then pick an action.',
  'Select all': 'Select all',
  'Select none': 'Select none',
  'Rotate left': 'Rotate left',
  'Rotate right': 'Rotate right',
  'Move up': 'Move up',
  'Move down': 'Move down',
  'Extract': 'Extract',
  'Open': 'Open',
  'Blank page': 'Blank page',
  'Add PDF': 'Add PDF',
  'Add images': 'Add images',
  'Reverse order': 'Reverse order',
  'Delete all pages?': 'Delete all pages?',
  'The document will be empty. You can undo this.': 'The document will be empty. You can undo this.',
  'Delete all': 'Delete all',
  'Blank page added': 'Blank page added',
  'Extracting pages…': 'Extracting pages…',
  'Select one or more pages first': 'Select one or more pages first',
  'Open a PDF first': 'Open a PDF first',

  // ---------- tools cards ----------
  'Edit & sign': 'Edit & sign',
  'Organize': 'Organize',
  'Convert': 'Convert',
  'Optimize & finish': 'Optimize & finish',
  'Type anywhere on a page': 'Type anywhere on a page',
  'Draw or type your signature': 'Draw or type your signature',
  'Fill form': 'Fill form',
  'Fill in fillable PDF fields': 'Fill in fillable PDF fields',
  'Permanently black out info': 'Permanently black out info',
  'Merge PDFs': 'Merge PDFs',
  'Combine several PDFs into one': 'Combine several PDFs into one',
  'Split PDF': 'Split PDF',
  'Break into several files': 'Break into several files',
  'Extract pages': 'Extract pages',
  'Save chosen pages as a new PDF': 'Save chosen pages as a new PDF',
  'Organize pages': 'Organize pages',
  'Reorder, rotate, delete, duplicate': 'Reorder, rotate, delete, duplicate',
  'Images to PDF': 'Images to PDF',
  'JPG, PNG and more to PDF': 'JPG, PNG and more to PDF',
  'PDF to images': 'PDF to images',
  'Save pages as JPG or PNG': 'Save pages as JPG or PNG',
  'Copy all the text from the PDF': 'Copy all the text from the PDF',
  'Make the file smaller': 'Make the file smaller',
  'Add text across every page': 'Add text across every page',
  'Number every page': 'Number every page',
  'Unlock PDF': 'Unlock PDF',
  'Open a password-protected PDF': 'Open a password-protected PDF',
  'Document details': 'Document details',
  'Title, author, keywords': 'Title, author, keywords',

  // ---------- split / extract ----------
  'Enter at least one page': 'Enter at least one page',
  'e.g. 1-3, 4-6, 7-': 'e.g. 1-3, 4-6, 7-',
  'Pages per file': 'Pages per file',
  'Every N pages': 'Every N pages',
  'Custom ranges': 'Custom ranges',
  'Splitting…': 'Splitting…',
  'Also remove them from this document': 'Also remove them from this document',
  'Extracting…': 'Extracting…',

  // ---------- images ----------
  'Please choose PDF or image files.': 'Please choose PDF or image files.',
  'Opening…': 'Opening…',
  'Page size': 'Page size',
  'US Letter': 'US Letter',
  'Same as image': 'Same as image',
  'A4': 'A4',
  'None': 'None',
  'Small': 'Small',
  'Large': 'Large',
  'Margin': 'Margin',
  'Create pages': 'Create pages',
  'Converting images…': 'Converting images…',
  'Building pages…': 'Building pages…',
  'Loading image…': 'Loading image…',

  // ---------- to images ----------
  'Format': 'Format',
  'Quality': 'Quality',
  'Screen': 'Screen',
  'Standard': 'Standard',
  'Print': 'Print',
  'Rendering pages…': 'Rendering pages…',
  'Preparing…': 'Preparing…',

  // ---------- compress ----------
  'Compress PDF': 'Compress PDF',
  'Compression': 'Compression',
  'Strong': 'Strong',
  'Balanced': 'Balanced',
  'Light': 'Light',
  'Convert to black & white (smaller)': 'Convert to black & white (smaller)',
  'Compressed': 'Compressed',
  'Already compact': 'Already compact',
  'Download original': 'Download original',
  'Download compressed': 'Download compressed',

  // ---------- watermark / page numbers ----------
  'Angle': 'Angle',
  'Opacity': 'Opacity',
  'Watermark removed': 'Watermark removed',
  'Enter watermark text': 'Enter watermark text',
  'Watermark added': 'Watermark added',
  'Bottom centre': 'Bottom centre',
  'Bottom right': 'Bottom right',
  'Bottom left': 'Bottom left',
  'Top centre': 'Top centre',
  'Top right': 'Top right',
  'Top left': 'Top left',
  'Position': 'Position',
  'Start at': 'Start at',
  'Page {n}': 'Page {n}',
  'Page {n} of {total}': 'Page {n} of {total}',
  '{n} / {total}': '{n} / {total}',
  '- {n} -': '- {n} -',
  'Page numbers removed': 'Page numbers removed',
  'Page numbers added': 'Page numbers added',

  // ---------- forms ----------
  'No fillable form fields found in this PDF': 'No fillable form fields found in this PDF',
  'Reading form…': 'Reading form…',
  'This form has no fields that can be filled here': 'This form has no fields that can be filled here',
  "Lock answers (flatten) so they can't be changed": "Lock answers (flatten) so they can't be changed",
  'Filling form…': 'Filling form…',
  'Form updated': 'Form updated',

  // ---------- details / save ----------
  'File name': 'File name',
  'Title': 'Title',
  'Author': 'Author',
  'Subject': 'Subject',
  'Save details': 'Save details',
  'Details saved': 'Details saved',
  'Reading text…': 'Reading text…',
  'Extracted text': 'Extracted text',
  'Download .txt': 'Download .txt',
  'Saving PDF…': 'Saving PDF…',
  'Save PDF': 'Save PDF',
  'Share…': 'Share…',
  'Download': 'Download',
  'All your edits are written into the PDF.': 'All your edits are written into the PDF.',
  'Pages with redactions are flattened into images so the hidden text is gone for good.': 'Pages with redactions are flattened into images so the hidden text is gone for good.',

  // ---------- menu / about ----------
  'Menu': 'Menu',
  'Open a different PDF…': 'Open a different PDF…',
  'Open PDF…': 'Open PDF…',
  'Add PDF to this document…': 'Add PDF to this document…',
  'Save / share…': 'Save / share…',
  'Document details…': 'Document details…',
  'Close document': 'Close document',
  'Close document?': 'Close document?',
  'Unsaved changes will be lost.': 'Unsaved changes will be lost.',
  'Install app on this device': 'Install app on this device',
  'Install on iPhone': 'Install on iPhone',
  'Install on iPhone…': 'Install on iPhone…',
  'Install on iPhone: tap Share → "Add to Home Screen"': 'Install on iPhone: tap Share → "Add to Home Screen"',
  'Add to Home Screen': 'Add to Home Screen',
  'In Safari, tap the Share button in the toolbar.': 'In Safari, tap the Share button in the toolbar.',
  'Then choose "Add to Home Screen" and tap Add.': 'Then choose "Add to Home Screen" and tap Add.',
  'Safari is the only browser on iPhone that can install a web app.': 'Safari is the only browser on iPhone that can install a web app.',
  'Got it': 'Got it',
  'About': 'About',
  'About PDF Editor': 'About PDF Editor',
  'Everything happens on your device: your PDFs are never uploaded. Works offline after the first visit.': 'Everything happens on your device: your PDFs are never uploaded. Works offline after the first visit.',
  'Built with pdf.js (Mozilla) and pdf-lib.': 'Built with pdf.js (Mozilla) and pdf-lib.',
  'Appearance': 'Appearance',
  'Appearance…': 'Appearance…',
  'System follows your phone’s light or dark setting. The PDF pages stay white.': 'System follows your phone’s light or dark setting. The PDF pages stay white.',
  'Language': 'Language',
  'System': 'System',
  'Dark': 'Dark',
  'Theme': 'Theme',
  'Appearance saved': 'Appearance saved',
  'Language changed': 'Language changed',

  // ---------- signature ----------
  'Type your text…': 'Type your text…',
  'Font': 'Font',
  'Colour': 'Colour',
  'Edit text': 'Edit text',
  'Type your name': 'Type your name',
  'Clear': 'Clear',
  'Your name': 'Your name',
  'Style': 'Style',
  'Saved signatures': 'Saved signatures',
  'Saved signature': 'Saved signature',
  'Signature': 'Signature',
  'Type': 'Type',
  'Place signature': 'Place signature',
  'Type your name first': 'Type your name first',
  'Draw your signature first': 'Draw your signature first',
  'Custom colour': 'Custom colour',
  'Size': 'Size',
  'Size (pt)': 'Size (pt)',
  'Width': 'Width',
  'Box': 'Box',
  'Circle': 'Circle',
  'Line': 'Line',
  'Arrow': 'Arrow',
  'Custom stamp text': 'Custom stamp text',
  'Enter stamp text': 'Enter stamp text',
  'Edit stamp': 'Edit stamp',
  'Choose a stamp': 'Choose a stamp',
  'Custom': 'Custom',
  'Use custom': 'Use custom',

  // ---------- shared errors ----------
  'Something went wrong': 'Something went wrong',
  'Could not save the file': 'Could not save the file',
  // Added by the Android open-from-apps change.
  'Could not open that PDF. Try saving it to this device first.': 'Could not open that PDF. Try saving it to this device first.',
  'Could not read the incoming file': 'Could not read the incoming file',
  'Could not read the PDF this app was opened with': 'Could not read the PDF this app was opened with',
  'Could not restore this PDF': 'Could not restore this PDF',
  'Could not undo that change': 'Could not undo that change',
  'Could not redo that change': 'Could not redo that change',
  // Added by the form-fill undo change; kept here so the sheet stays translated
  // whichever branch merges first.
  'Applying keeps the old file so Undo can put the answers back.': 'Applying keeps the old file so Undo can put the answers back.',
  'Form updated. Undo puts the answers back.': 'Form updated. Undo puts the answers back.',
  'Could not reopen the source PDF': 'Could not reopen the source PDF',
  'This document has no pages.': 'This document has no pages.',
  'Add a PDF': 'Add a PDF',
  'This page is too large to export at this quality. Try a lower compression or a smaller page.': 'This page is too large to export at this quality. Try a lower compression or a smaller page.',

  // ---------- labels shared with other panels ----------
  'Shapes': 'Shapes',
  'OK': 'OK',
  'Sans': 'Sans',
  'Sans Bold': 'Sans Bold',
  'Serif': 'Serif',
  'Serif Bold': 'Serif Bold',
  'Mono': 'Mono',
  'Outline': 'Outline',
  'Filled': 'Filled',
  'Script': 'Script',
  'Hand': 'Hand',
  'Black': 'Black',
  'Blue': 'Blue',

  // ---------- password sheet ----------
  'Password': 'Password',
  'Password required': 'Password required',
  'That password was not correct. Try again.': 'That password was not correct. Try again.',
  'After unlocking, pages are converted to images so the file can be edited and saved without the password. Text will no longer be selectable.': 'After unlocking, pages are converted to images so the file can be edited and saved without the password. Text will no longer be selectable.',
  'Unlocking pages…': 'Unlocking pages…',
  'Unlocked. Pages were converted to images.': 'Unlocked. Pages were converted to images.',
  'Save or share': 'Save or share',

  // ---------- notes in sheets ----------
  'All pages (or e.g. 1-3, 5)': 'All pages (or e.g. 1-3, 5)',
  'Ranges (each range becomes one file)': 'Ranges (each range becomes one file)',
  'Keywords (comma separated)': 'Keywords (comma separated)',
  'Each image becomes one page, in the order you picked them. Landscape images get landscape pages.': 'Each image becomes one page, in the order you picked them. Landscape images get landscape pages.',
  'Your edits, watermark and page numbers are included. Several images are saved as one ZIP.': 'Your edits, watermark and page numbers are included. Several images are saved as one ZIP.',
  'Compression turns pages into images. The text will look the same but can no longer be selected or searched.': 'Compression turns pages into images. The text will look the same but can no longer be selected or searched.',
  'Compressing made this file bigger, so the original is the better choice. You can still download either one.': 'Compressing made this file bigger, so the original is the better choice. You can still download either one.',
  'Applied to every page. You can preview it in the editor before saving.': 'Applied to every page. You can preview it in the editor before saving.',
  'No text found. This PDF may be scanned images; text can only be read from PDFs that contain real text.': 'No text found. This PDF may be scanned images; text can only be read from PDFs that contain real text.',
  '1. Tap the Share button in Safari.': '1. Tap the Share button in Safari.',
  '2. Choose "Add to Home Screen", then "Add".': '2. Choose "Add to Home Screen", then "Add".',
  'PDF Editor then opens like an app, and works offline.': 'PDF Editor then opens like an app, and works offline.',

  // ---------- dynamic text ----------
  // Placeholders are filled in by tf() in this file. Keep the braces exactly
  // as they are, including their names, so a translation cannot lose a value.
  'Saved to Documents/PDF Editor/{name}': 'Saved to Documents/PDF Editor/{name}',
  'Opening {name}…': 'Opening {name}…',
  '"{name}" is password-protected.': '"{name}" is password-protected.',
  'Add {n} image as a page': 'Add {n} image as a page',
  'Add {n} images as pages': 'Add {n} images as pages',
  'Added {n} PDF': 'Added {n} PDF',
  'Added {n} PDFs': 'Added {n} PDFs',
  'Reading image {i} of {n}…': 'Reading image {i} of {n}…',
  '{n} page': '{n} page',
  '{n} pages': '{n} pages',
  '{n} page selected': '{n} page selected',
  '{n} pages selected': '{n} pages selected',
  'Deleted {n} page': 'Deleted {n} page',
  'Deleted {n} pages': 'Deleted {n} pages',
  'Couldn\'t understand "{part}"': 'Couldn\'t understand "{part}"',
  '"{part}" is outside pages 1–{n}': '"{part}" is outside pages 1–{n}',
  'This document has {n} pages. Several files are saved together as one ZIP.': 'This document has {n} pages. Several files are saved together as one ZIP.',
  'Creating file {i} of {n}…': 'Creating file {i} of {n}…',
  'Created {n} file': 'Created {n} file',
  'Created {n} files': 'Created {n} files',
  'Pages to extract (1–{n})': 'Pages to extract (1–{n})',
  'Page {i} of {n}…': 'Page {i} of {n}…',
  'Preparing page {i} of {n}…': 'Preparing page {i} of {n}…',
  'Compressing page {i} of {n}…': 'Compressing page {i} of {n}…',
  'Before: {before} · After: {after}': 'Before: {before} · After: {after}',
  'Saved {percent}%.': 'Saved {percent}%.',
  'Reading page {i} of {n}…': 'Reading page {i} of {n}…',
  'Saving page {i} of {n}…': 'Saving page {i} of {n}…',
  'Saved {name} ({size})': 'Saved {name} ({size})',
  // Used by the Extract text change that withholds redacted pages, so the note
  // is translated when that branch merges too.
  'The text on page {pages} was left out because it contains redactions. Only text you added on those pages is included.': 'The text on page {pages} was left out because it contains redactions. Only text you added on those pages is included.',
  'The text on pages {pages} was left out because they contain redactions. Only text you added on those pages is included.': 'The text on pages {pages} was left out because they contain redactions. Only text you added on those pages is included.',
};

const HI = {
  // ---------- shell ----------
  'PDF Editor': 'PDF एडिटर',
  'PDF Editor: free, private PDF editor for Android and the web': 'PDF एडिटर: Android और वेब के लिए मुफ़्त, निजी PDF एडिटर',
  'Edit, sign, merge, split, compress and convert PDFs on your phone. Files never leave your device.': 'अपने फ़ोन पर PDF एडिट करें, साइन करें, मर्ज करें, स्प्लिट करें, कंप्रेस करें और कन्वर्ट करें। फ़ाइलें कभी आपका डिवाइस नहीं छोड़तीं।',
  'Save': 'सेव करें',
  'Undo': 'अनडू',
  'Redo': 'रीडू',
  'Edit': 'एडिट',
  'Pages': 'पेज',
  'Tools': 'टूल्स',
  'Working…': 'काम चल रहा है…',
  'Drop PDFs or images': 'PDF या इमेज यहाँ छोड़ें',
  'Close': 'बंद करें',
  'Cancel': 'रद्द करें',
  'Done': 'हो गया',
  'Apply': 'लागू करें',
  'Delete': 'हटाएँ',
  'Remove': 'हटाएँ',
  'Update': 'अपडेट करें',
  'Copy': 'कॉपी करें',
  'Copied': 'कॉपी हो गया',

  // ---------- home ----------
  'Edit PDFs right on your phone.': 'PDF को सीधे अपने फ़ोन पर एडिट करें।',
  'Your files are processed on this device and are never uploaded.': 'आपकी फ़ाइलें इसी डिवाइस पर प्रोसेस होती हैं, कभी अपलोड नहीं होतीं।',
  'Open PDF': 'PDF खोलें',
  'Images → PDF': 'इमेज → PDF',
  'Start with a blank page': 'खाली पेज से शुरू करें',
  'On a computer you can also drag and drop files here.': 'कंप्यूटर पर आप फ़ाइलें यहाँ ड्रैग-ड्रॉप भी कर सकते हैं।',
  'Add text': 'टेक्स्ट जोड़ें',
  'Sign': 'साइन करें',
  'Draw & highlight': 'ड्रॉ और हाइलाइट',
  'Shapes & stamps': 'शेप और स्टैम्प',
  'Whiteout': 'व्हाइटआउट',
  'Secure redact': 'सुरक्षित रीडैक्ट',
  'Merge': 'मर्ज',
  'Split': 'स्प्लिट',
  'Reorder & rotate': 'क्रम बदलें और घुमाएँ',
  'Compress': 'कंप्रेस',
  'PDF → JPG/PNG': 'PDF → JPG/PNG',
  'Fill forms': 'फ़ॉर्म भरें',
  'Watermark': 'वॉटरमार्क',
  'Page numbers': 'पेज नंबर',
  'Extract text': 'टेक्स्ट निकालें',
  'Unlock': 'अनलॉक',
  'Edit details': 'जानकारी एडिट करें',

  // ---------- editor toolbar ----------
  'Select': 'चुनें',
  'Text': 'टेक्स्ट',
  'Draw': 'ड्रॉ',
  'Highlight': 'हाइलाइट',
  'Image': 'इमेज',
  'Stamp': 'स्टैम्प',
  'Redact': 'रीडैक्ट',
  'Duplicate': 'कॉपी बनाएँ',
  'Front': 'सामने',
  'Zoom in': 'ज़ूम इन',
  'Zoom out': 'ज़ूम आउट',

  // ---------- tool hints ----------
  'Tap the page where you want to add text.': 'जहाँ टेक्स्ट जोड़ना है, उस पेज पर टैप करें।',
  'Tap the page where the image should go.': 'जहाँ इमेज चाहिए, उस पेज पर टैप करें।',
  'Tap the page where you want to sign.': 'जहाँ साइन करना है, उस पेज पर टैप करें।',
  'Tap the page to place a stamp.': 'स्टैम्प लगाने के लिए पेज पर टैप करें।',
  'Drag over anything to cover it with white. Great for fixing mistakes. It only covers the page. Use Redact to remove the text.': 'किसी भी हिस्से पर ड्रैग करके उसे सफ़ेद से ढकें। गलतियाँ सुधारने के लिए बढ़िया। यह सिर्फ़ ऊपर से ढकता है। टेक्स्ट हटाने के लिए रीडैक्ट इस्तेमाल करें।',
  'Drag over anything to cover it with white. Great for fixing mistakes.': 'किसी भी हिस्से पर ड्रैग करके उसे सफ़ेद से ढकें। गलतियाँ सुधारने के लिए बढ़िया।',
  'Drag to black out sensitive info. On save, these pages are flattened so the hidden text is truly removed.': 'संवेदनशील जानकारी काली करने के लिए ड्रैग करें। सेव करने पर ये पेज इमेज में बदल जाते हैं, जिससे छिपा टेक्स्ट सचमुच हट जाता है।',

  // ---------- pages view ----------
  'Tap pages to select them, then pick an action.': 'पेज चुनने के लिए उन पर टैप करें, फिर कोई काम चुनें।',
  'Select all': 'सभी चुनें',
  'Select none': 'कोई नहीं',
  'Rotate left': 'बाएँ घुमाएँ',
  'Rotate right': 'दाएँ घुमाएँ',
  'Move up': 'ऊपर ले जाएँ',
  'Move down': 'नीचे ले जाएँ',
  'Extract': 'निकालें',
  'Open': 'खोलें',
  'Blank page': 'खाली पेज',
  'Add PDF': 'PDF जोड़ें',
  'Add images': 'इमेज जोड़ें',
  'Reverse order': 'क्रम उलटें',
  'Delete all pages?': 'सभी पेज हटाएँ?',
  'The document will be empty. You can undo this.': 'दस्तावेज़ खाली हो जाएगा। आप इसे अनडू कर सकते हैं।',
  'Delete all': 'सब हटाएँ',
  'Blank page added': 'खाली पेज जोड़ा गया',
  'Extracting pages…': 'पेज निकाले जा रहे हैं…',
  'Select one or more pages first': 'पहले एक या ज़्यादा पेज चुनें',
  'Open a PDF first': 'पहले कोई PDF खोलें',

  // ---------- tools cards ----------
  'Edit & sign': 'एडिट और साइन',
  'Organize': 'व्यवस्थित करें',
  'Convert': 'कन्वर्ट',
  'Optimize & finish': 'अनुकूलित करें',
  'Type anywhere on a page': 'पेज पर कहीं भी टाइप करें',
  'Draw or type your signature': 'अपना साइन बनाएँ या टाइप करें',
  'Fill form': 'फ़ॉर्म भरें',
  'Fill in fillable PDF fields': 'PDF के भरने योग्य फ़ील्ड भरें',
  'Permanently black out info': 'जानकारी हमेशा के लिए काली करें',
  'Merge PDFs': 'PDF मर्ज करें',
  'Combine several PDFs into one': 'कई PDF को एक में जोड़ें',
  'Split PDF': 'PDF स्प्लिट करें',
  'Break into several files': 'कई फ़ाइलों में बाँटें',
  'Extract pages': 'पेज निकालें',
  'Save chosen pages as a new PDF': 'चुने पेज नई PDF में सेव करें',
  'Organize pages': 'पेज व्यवस्थित करें',
  'Reorder, rotate, delete, duplicate': 'क्रम बदलें, घुमाएँ, हटाएँ, कॉपी करें',
  'Images to PDF': 'इमेज से PDF',
  'JPG, PNG and more to PDF': 'JPG, PNG और अन्य से PDF',
  'PDF to images': 'PDF से इमेज',
  'Save pages as JPG or PNG': 'पेज JPG या PNG में सेव करें',
  'Copy all the text from the PDF': 'PDF का सारा टेक्स्ट कॉपी करें',
  'Make the file smaller': 'फ़ाइल छोटी करें',
  'Add text across every page': 'हर पेज पर टेक्स्ट जोड़ें',
  'Number every page': 'हर पेज पर नंबर डालें',
  'Unlock PDF': 'PDF अनलॉक करें',
  'Open a password-protected PDF': 'पासवर्ड वाली PDF खोलें',
  'Document details': 'दस्तावेज़ की जानकारी',
  'Title, author, keywords': 'शीर्षक, लेखक, कीवर्ड',

  // ---------- split / extract ----------
  'Enter at least one page': 'कम से कम एक पेज लिखें',
  'e.g. 1-3, 4-6, 7-': 'जैसे 1-3, 4-6, 7-',
  'Pages per file': 'हर फ़ाइल में पेज',
  'Every N pages': 'हर N पेज',
  'Custom ranges': 'अपनी रेंज',
  'Splitting…': 'स्प्लिट हो रहा है…',
  'Also remove them from this document': 'इन्हें इस दस्तावेज़ से भी हटाएँ',
  'Extracting…': 'निकाला जा रहा है…',

  // ---------- images ----------
  'Please choose PDF or image files.': 'कृपया PDF या इमेज फ़ाइलें चुनें।',
  'Opening…': 'खुल रहा है…',
  'Page size': 'पेज साइज़',
  'US Letter': 'US लेटर',
  'Same as image': 'इमेज जैसा',
  'A4': 'A4',
  'None': 'कोई नहीं',
  'Small': 'छोटा',
  'Large': 'बड़ा',
  'Margin': 'मार्जिन',
  'Create pages': 'पेज बनाएँ',
  'Converting images…': 'इमेज कन्वर्ट हो रही हैं…',
  'Building pages…': 'पेज बन रहे हैं…',
  'Loading image…': 'इमेज लोड हो रही है…',

  // ---------- to images ----------
  'Format': 'फ़ॉर्मैट',
  'Quality': 'क्वालिटी',
  'Screen': 'स्क्रीन',
  'Standard': 'सामान्य',
  'Print': 'प्रिंट',
  'Rendering pages…': 'पेज रेंडर हो रहे हैं…',
  'Preparing…': 'तैयार हो रहा है…',

  // ---------- compress ----------
  'Compress PDF': 'PDF कंप्रेस करें',
  'Compression': 'कंप्रेशन',
  'Strong': 'ज़्यादा',
  'Balanced': 'संतुलित',
  'Light': 'हल्का',
  'Convert to black & white (smaller)': 'ब्लैक एंड व्हाइट करें (छोटा)',
  'Compressed': 'कंप्रेस हुआ',
  'Already compact': 'पहले से छोटा है',
  'Download original': 'मूल फ़ाइल डाउनलोड करें',
  'Download compressed': 'कंप्रेस की गई डाउनलोड करें',

  // ---------- watermark / page numbers ----------
  'Angle': 'कोण',
  'Opacity': 'अपारदर्शिता',
  'Watermark removed': 'वॉटरमार्क हटा दिया',
  'Enter watermark text': 'वॉटरमार्क टेक्स्ट लिखें',
  'Watermark added': 'वॉटरमार्क जोड़ दिया',
  'Bottom centre': 'नीचे बीच में',
  'Bottom right': 'नीचे दाएँ',
  'Bottom left': 'नीचे बाएँ',
  'Top centre': 'ऊपर बीच में',
  'Top right': 'ऊपर दाएँ',
  'Top left': 'ऊपर बाएँ',
  'Position': 'जगह',
  'Start at': 'शुरू करें',
  'Page {n}': 'पेज {n}',
  'Page {n} of {total}': 'पेज {n} / {total}',
  '{n} / {total}': '{n} / {total}',
  '- {n} -': '- {n} -',
  'Page numbers removed': 'पेज नंबर हटा दिए',
  'Page numbers added': 'पेज नंबर जोड़ दिए',

  // ---------- forms ----------
  'No fillable form fields found in this PDF': 'इस PDF में कोई भरने योग्य फ़ील्ड नहीं मिला',
  'Reading form…': 'फ़ॉर्म पढ़ा जा रहा है…',
  'This form has no fields that can be filled here': 'इस फ़ॉर्म में यहाँ भरने योग्य कोई फ़ील्ड नहीं है',
  "Lock answers (flatten) so they can't be changed": 'जवाब लॉक करें (फ़्लैटन) ताकि बदले न जा सकें',
  'Filling form…': 'फ़ॉर्म भरा जा रहा है…',
  'Form updated': 'फ़ॉर्म अपडेट हो गया',

  // ---------- details / save ----------
  'File name': 'फ़ाइल का नाम',
  'Title': 'शीर्षक',
  'Author': 'लेखक',
  'Subject': 'विषय',
  'Save details': 'जानकारी सेव करें',
  'Details saved': 'जानकारी सेव हो गई',
  'Reading text…': 'टेक्स्ट पढ़ा जा रहा है…',
  'Extracted text': 'निकाला गया टेक्स्ट',
  'Download .txt': '.txt डाउनलोड करें',
  'Saving PDF…': 'PDF सेव हो रही है…',
  'Save PDF': 'PDF सेव करें',
  'Share…': 'शेयर करें…',
  'Download': 'डाउनलोड',
  'All your edits are written into the PDF.': 'आपके सारे बदलाव PDF में लिखे जाते हैं।',
  'Pages with redactions are flattened into images so the hidden text is gone for good.': 'रीडैक्ट वाले पेज इमेज में बदल दिए जाते हैं, ताकि छिपा टेक्स्ट हमेशा के लिए चला जाए।',

  // ---------- menu / about ----------
  'Menu': 'मेन्यू',
  'Open a different PDF…': 'दूसरी PDF खोलें…',
  'Open PDF…': 'PDF खोलें…',
  'Add PDF to this document…': 'इस दस्तावेज़ में PDF जोड़ें…',
  'Save / share…': 'सेव / शेयर करें…',
  'Document details…': 'दस्तावेज़ की जानकारी…',
  'Close document': 'दस्तावेज़ बंद करें',
  'Close document?': 'दस्तावेज़ बंद करें?',
  'Unsaved changes will be lost.': 'बिना सेव किए बदलाव चले जाएँगे।',
  'Install app on this device': 'इस डिवाइस पर ऐप इंस्टॉल करें',
  'Install on iPhone': 'iPhone पर इंस्टॉल करें',
  'Install on iPhone…': 'iPhone पर इंस्टॉल करें…',
  'Install on iPhone: tap Share → "Add to Home Screen"': 'iPhone पर इंस्टॉल करने के लिए Share दबाएँ → "Add to Home Screen"',
  'Add to Home Screen': 'होम स्क्रीन पर जोड़ें',
  'In Safari, tap the Share button in the toolbar.': 'Safari में टूलबार का शेयर बटन दबाएँ।',
  'Then choose "Add to Home Screen" and tap Add.': 'फिर "Add to Home Screen" चुनें और Add दबाएँ।',
  'Safari is the only browser on iPhone that can install a web app.': 'iPhone पर सिर्फ़ Safari ही वेब ऐप इंस्टॉल कर सकता है।',
  'Got it': 'समझ गया',
  'About': 'ऐप के बारे में',
  'About PDF Editor': 'PDF एडिटर के बारे में',
  'Everything happens on your device: your PDFs are never uploaded. Works offline after the first visit.': 'सब कुछ आपके डिवाइस पर होता है: आपकी PDF कभी अपलोड नहीं होतीं। पहली बार खोलने के बाद ऑफ़लाइन भी चलता है।',
  'Built with pdf.js (Mozilla) and pdf-lib.': 'pdf.js (Mozilla) और pdf-lib से बना।',
  'Appearance': 'रूप',
  'Appearance…': 'रूप…',
  'System follows your phone’s light or dark setting. The PDF pages stay white.': 'सिस्टम आपके फ़ोन की लाइट या डार्क सेटिंग के साथ चलता है। PDF पेज सफ़ेद ही रहते हैं।',
  'Language': 'भाषा',
  'System': 'सिस्टम',
  'Dark': 'गहरा',
  'Theme': 'थीम',
  'Appearance saved': 'रूप सेव हो गया',
  'Language changed': 'भाषा बदल गई',

  // ---------- signature ----------
  'Type your text…': 'अपना टेक्स्ट लिखें…',
  'Font': 'फ़ॉन्ट',
  'Colour': 'रंग',
  'Edit text': 'टेक्स्ट एडिट करें',
  'Type your name': 'अपना नाम लिखें',
  'Clear': 'साफ़ करें',
  'Your name': 'आपका नाम',
  'Style': 'स्टाइल',
  'Saved signatures': 'सेव किए साइन',
  'Saved signature': 'सेव किया साइन',
  'Signature': 'साइन',
  'Type': 'टाइप करें',
  'Place signature': 'साइन लगाएँ',
  'Type your name first': 'पहले अपना नाम लिखें',
  'Draw your signature first': 'पहले अपना साइन बनाएँ',
  'Custom colour': 'अपना रंग',
  'Size': 'साइज़',
  'Size (pt)': 'साइज़ (pt)',
  'Width': 'चौड़ाई',
  'Box': 'बॉक्स',
  'Circle': 'गोला',
  'Line': 'लाइन',
  'Arrow': 'तीर',
  'Custom stamp text': 'अपना स्टैम्प टेक्स्ट',
  'Enter stamp text': 'स्टैम्प टेक्स्ट लिखें',
  'Edit stamp': 'स्टैम्प एडिट करें',
  'Choose a stamp': 'स्टैम्प चुनें',
  'Custom': 'अपना',
  'Use custom': 'अपना इस्तेमाल करें',

  // ---------- shared errors ----------
  'Something went wrong': 'कुछ गड़बड़ हो गई',
  'Could not save the file': 'फ़ाइल सेव नहीं हो सकी',
  'Could not open that PDF. Try saving it to this device first.': 'वह PDF नहीं खुल सकी। पहले उसे इस डिवाइस पर सेव करके देखें।',
  'Could not read the incoming file': 'आई हुई फ़ाइल नहीं पढ़ी जा सकी',
  'Could not read the PDF this app was opened with': 'जिस PDF से ऐप खुला वह नहीं पढ़ी जा सकी',
  'Could not restore this PDF': 'यह PDF बहाल नहीं हो सकी',
  'Could not undo that change': 'वह बदलाव अनडू नहीं हो सका',
  'Could not redo that change': 'वह बदलाव रीडू नहीं हो सका',
  'Applying keeps the old file so Undo can put the answers back.': 'लागू करने पर पुरानी फ़ाइल रखी जाती है, ताकि अनडू से जवाब वापस आ सकें।',
  'Form updated. Undo puts the answers back.': 'फ़ॉर्म अपडेट हो गया। अनडू से जवाब वापस आ जाएँगे।',
  'Could not reopen the source PDF': 'सोर्स PDF फिर नहीं खुल सकी',
  'This page is too large to export at this quality. Try a lower compression or a smaller page.': 'यह पेज इस क्वालिटी पर एक्सपोर्ट करने के लिए बहुत बड़ा है। कम कंप्रेशन या छोटा पेज आज़माएँ।',
  'This document has no pages.': 'इस दस्तावेज़ में कोई पेज नहीं है।',
  'Add a PDF': 'PDF जोड़ें',

  // ---------- लेबल ----------
  'Shapes': 'शेप',
  'OK': 'ठीक है',
  'Sans': 'सैन्स',
  'Sans Bold': 'सैन्स बोल्ड',
  'Serif': 'सेरिफ़',
  'Serif Bold': 'सेरिफ़ बोल्ड',
  'Mono': 'मोनो',
  'Outline': 'खोखला',
  'Filled': 'भरा हुआ',
  'Script': 'स्क्रिप्ट',
  'Hand': 'हैंडराइटिंग',
  'Black': 'काला',
  'Blue': 'नीला',

  // ---------- पासवर्ड ----------
  'Password': 'पासवर्ड',
  'Password required': 'पासवर्ड चाहिए',
  'That password was not correct. Try again.': 'पासवर्ड सही नहीं था। फिर कोशिश करें।',
  'After unlocking, pages are converted to images so the file can be edited and saved without the password. Text will no longer be selectable.': 'अनलॉक करने पर पेज इमेज में बदल जाते हैं, ताकि फ़ाइल बिना पासवर्ड के एडिट और सेव हो सके। टेक्स्ट अब सेलेक्ट नहीं होगा।',
  'Unlocking pages…': 'पेज अनलॉक हो रहे हैं…',
  'Unlocked. Pages were converted to images.': 'अनलॉक हो गया। पेज इमेज में बदल दिए गए।',
  'Save or share': 'सेव या शेयर करें',

  // ---------- शीट में नोट्स ----------
  'All pages (or e.g. 1-3, 5)': 'सभी पेज (या जैसे 1-3, 5)',
  'Ranges (each range becomes one file)': 'रेंज (हर रेंज एक फ़ाइल बनेगी)',
  'Keywords (comma separated)': 'कीवर्ड (कॉमा से अलग करें)',
  'Each image becomes one page, in the order you picked them. Landscape images get landscape pages.': 'हर इमेज एक पेज बनती है, उसी क्रम में जिसमें आपने चुनी थीं। लैंडस्केप इमेज के पेज लैंडस्केप होंगे।',
  'Your edits, watermark and page numbers are included. Several images are saved as one ZIP.': 'आपके बदलाव, वॉटरमार्क और पेज नंबर साथ आते हैं। कई इमेज एक ZIP में सेव होती हैं।',
  'Compression turns pages into images. The text will look the same but can no longer be selected or searched.': 'कंप्रेशन पेजों को इमेज में बदल देता है। टेक्स्ट वैसा दिखेगा, पर अब सेलेक्ट या सर्च नहीं होगा।',
  'Compressing made this file bigger, so the original is the better choice. You can still download either one.': 'कंप्रेस करने से फ़ाइल बड़ी हो गई, इसलिए मूल फ़ाइल बेहतर है। आप दोनों में से कोई भी डाउनलोड कर सकते हैं।',
  'Applied to every page. You can preview it in the editor before saving.': 'हर पेज पर लगेगा। सेव करने से पहले एडिटर में देख सकते हैं।',
  'No text found. This PDF may be scanned images; text can only be read from PDFs that contain real text.': 'कोई टेक्स्ट नहीं मिला। यह PDF स्कैन की गई इमेज हो सकती है; टेक्स्ट सिर्फ़ उन PDF से पढ़ा जा सकता है जिनमें असली टेक्स्ट हो।',
  '1. Tap the Share button in Safari.': '1. Safari में शेयर बटन दबाएँ।',
  '2. Choose "Add to Home Screen", then "Add".': '2. "Add to Home Screen" चुनें, फिर "Add" दबाएँ।',
  'PDF Editor then opens like an app, and works offline.': 'इसके बाद PDF एडिटर ऐप की तरह खुलेगा और ऑफ़लाइन भी चलेगा।',

  // ---------- डायनामिक टेक्स्ट ----------
  'Saved to Documents/PDF Editor/{name}': 'Documents/PDF Editor/{name} में सेव हो गया',
  'Opening {name}…': '{name} खुल रही है…',
  '"{name}" is password-protected.': '"{name}" पासवर्ड से सुरक्षित है।',
  'Add {n} image as a page': '{n} इमेज को पेज बनाएँ',
  'Add {n} images as pages': '{n} इमेज को पेज बनाएँ',
  'Added {n} PDF': '{n} PDF जोड़ी गई',
  'Added {n} PDFs': '{n} PDF जोड़ी गईं',
  'Reading image {i} of {n}…': 'इमेज {i}/{n} पढ़ी जा रही है…',
  '{n} page': '{n} पेज',
  '{n} pages': '{n} पेज',
  '{n} page selected': '{n} पेज चुना गया',
  '{n} pages selected': '{n} पेज चुने गए',
  'Deleted {n} page': '{n} पेज हटाया गया',
  'Deleted {n} pages': '{n} पेज हटाए गए',
  'Couldn\'t understand "{part}"': '"{part}" समझ नहीं आया',
  '"{part}" is outside pages 1–{n}': '"{part}" पेज 1–{n} से बाहर है',
  'This document has {n} pages. Several files are saved together as one ZIP.': 'इस दस्तावेज़ में {n} पेज हैं। कई फ़ाइलें एक ZIP में साथ सेव होती हैं।',
  'Creating file {i} of {n}…': 'फ़ाइल {i}/{n} बन रही है…',
  'Created {n} file': '{n} फ़ाइल बनी',
  'Created {n} files': '{n} फ़ाइलें बनीं',
  'Pages to extract (1–{n})': 'निकालने के पेज (1–{n})',
  'Page {i} of {n}…': 'पेज {i}/{n}…',
  'Preparing page {i} of {n}…': 'पेज {i}/{n} तैयार हो रहा है…',
  'Compressing page {i} of {n}…': 'पेज {i}/{n} कंप्रेस हो रहा है…',
  'Before: {before} · After: {after}': 'पहले: {before} · बाद में: {after}',
  'Saved {percent}%.': '{percent}% बचा।',
  'Reading page {i} of {n}…': 'पेज {i}/{n} पढ़ा जा रहा है…',
  'Saving page {i} of {n}…': 'पेज {i}/{n} सेव हो रहा है…',
  'Saved {name} ({size})': '{name} सेव हो गई ({size})',
  'The text on page {pages} was left out because it contains redactions. Only text you added on those pages is included.': 'पेज {pages} का टेक्स्ट छोड़ दिया गया क्योंकि उस पर रीडैक्शन है। उन पेजों पर आपने जो टेक्स्ट जोड़ा है, वह शामिल है।',
  'The text on pages {pages} was left out because they contain redactions. Only text you added on those pages is included.': 'पेज {pages} का टेक्स्ट छोड़ दिया गया क्योंकि उन पर रीडैक्शन है। उन पेजों पर आपने जो टेक्स्ट जोड़ा है, वह शामिल है।',
};

const TABLES = { en: EN, hi: HI };

let lang = 'en';

export function getLang() { return lang; }

/** The current language's text for `key`, falling back to the key itself. */
export function t(key) {
  if (key == null) return '';
  const table = TABLES[lang] || EN;
  const hit = table[key];
  if (hit !== undefined) return hit;
  return EN[key] !== undefined ? EN[key] : key;
}

/** True when the current language has an entry for `key`. */
export function has(key) {
  return (TABLES[lang] || EN)[key] !== undefined;
}

/**
 * Translate a sentence with placeholders, then fill them in.
 *
 *   tf('Deleted {n} pages', { n: 3 })
 *
 * The English key is the lookup key, so a sentence that has a singular and a
 * plural form is two keys. Values are inserted as text, never as markup.
 */
export function tf(key, vars = {}) {
  const text = t(key);
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (m, name) => (name in vars ? String(vars[name]) : m));
}

/** Read the saved choice. Anything unknown falls back to English. */
export function loadLang() {
  let saved = 'en';
  try { saved = localStorage.getItem(STORE_KEY) || 'en'; } catch { /* storage blocked */ }
  lang = TABLES[saved] ? saved : 'en';
  applyLangAttribute();
  return lang;
}

export function setLang(next) {
  lang = TABLES[next] ? next : 'en';
  try { localStorage.setItem(STORE_KEY, lang); } catch { /* storage blocked */ }
  applyLangAttribute();
  applyStaticText();
  // The rest of the interface is built in JS and is re-rendered by the caller.
}

function applyLangAttribute() {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lang;
  // The tab title and the description search engines read are part of the
  // interface too, so they follow the chosen language.
  const titleKey = 'PDF Editor: free, private PDF editor for Android and the web';
  if (document.title && has(titleKey)) document.title = t(titleKey);
  const desc = document.querySelector('meta[name="description"]');
  if (desc) {
    const descKey = 'Edit, sign, merge, split, compress and convert PDFs on your phone. Files never leave your device.';
    if (has(descKey)) desc.setAttribute('content', t(descKey));
  }
}

/**
 * Translate every element carrying data-i18n. The English text is kept in the
 * attribute value, so switching back needs no second table for the markup.
 */
export function applyStaticText(root = document) {
  for (const el of root.querySelectorAll('[data-i18n]')) {
    const text = t(el.dataset.i18n);
    // Keep child elements (icons, spans) when there are any.
    if (el.children.length) {
      const leaf = [...el.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
      if (leaf) leaf.textContent = text;
    } else {
      el.textContent = text;
    }
  }
  // Attribute-only text: placeholders and screen-reader labels.
  for (const el of root.querySelectorAll('[data-i18n-placeholder]')) {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  }
  for (const el of root.querySelectorAll('[data-i18n-aria]')) {
    el.setAttribute('aria-label', t(el.dataset.i18nAria));
  }
}

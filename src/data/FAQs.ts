export interface FAQItem {
  id: string;
  question: string;
  questionTa: string;
  answer: string;
  answerTa: string;
  category: 'tailoring' | 'visiting' | 'fabric' | 'demo';
}

export const faqs: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'tailoring',
    question: 'What is the turnaround time for express custom tailoring in Salem?',
    questionTa: 'சேலத்தில் விரைவு தையல் சேவைக்கான கால அளவு என்ன?',
    answer: 'Our Salem master atelier offers express 24-to-48 hour shirt and designer blouse tailoring. Complete bridal trousseaus and bespoke festive suits are completed within 3 to 5 business days with trial fitting sessions included.',
    answerTa: 'எங்கள் சேலம் தையலகத்தில் 24 முதல் 48 மணிநேரத்தில் விரைவு சட்டை மற்றும் பிளவுஸ் தைத்துத்தரப்படுகிறது. திருமண ஆடைகள் 3 முதல் 5 நாட்களில் டிரையல் ஃபிட்டிங்குடன் தயாராகும்.',
  },
  {
    id: 'faq-2',
    category: 'visiting',
    question: 'How do I plan my visit to the Salem showroom and what are store hours?',
    questionTa: 'சேலம் ஷோரூம் வேலை நேரங்கள் மற்றும் வருகை திட்டமிடல் எவ்வாறு?',
    answer: 'Our Salem flagship showroom located on Heritage Handloom Avenue is open 7 days a week from 10:00 AM to 9:00 PM. Walk-ins are always welcome, or you can pre-book a private master styling session online via our Contact page.',
    answerTa: 'எங்கள் சேலம் ஷோரூம் வாரத்தின் 7 நாட்களும் காலை 10:00 முதல் இரவு 9:00 மணி வரை இயங்குகிறது. நேரில் வரலாம் அல்லது முன்பதிவு செய்து கொள்ளலாம்.',
  },
  {
    id: 'faq-3',
    category: 'fabric',
    question: 'Can I purchase unstitched fabrics or bring my own material for custom stitching?',
    questionTa: 'தைக்கப்படாத துணிகளை வாங்கலாமா அல்லது எனது சொந்த துணியை எடுத்து வரலாமா?',
    answer: 'Yes! We offer 200+ varieties of unstitched pure Salem silk, Egyptian cotton, and linen suitings available by the meter. You may also bring your own cherished heirloom fabrics for master tailoring consultation.',
    answerTa: 'ஆம்! 200க்கும் மேற்பட்ட தைக்கப்படாத பட்டு மற்றும் பருத்தி துணிகள் எங்களிடம் உள்ளன. உங்கள் சொந்த துணிகளையும் எடுத்து வரலாம்.',
  },
  {
    id: 'faq-4',
    category: 'demo',
    question: 'Is Aadhira Loom & Lifestyle an operational online store?',
    questionTa: 'ஆதிரா லும் & லைஃப்ஸ்டைல் ஒரு இயங்கும் ஆன்லைன் கடையா?',
    answer: 'This application is a private concept prototype designed by Zentrix Technology. All products, prices, reviews, and store details are presented as demo content for interactive representation.',
    answerTa: 'இந்த செயலி ஜென்ட்ரிக்ஸ் டெக்னாலஜியால் உருவாக்கப்பட்ட ஒரு மாதிரி (prototype) ஆகும். இதில் உள்ள விவரங்கள் அனைத்தும் மாதிரித் தரவுகளாகும்.',
  },
];

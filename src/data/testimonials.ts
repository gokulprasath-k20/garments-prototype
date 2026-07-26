export interface Testimonial {
  id: string;
  name: string;
  location: string;
  role: string;
  rating: number;
  comment: string;
  commentTa: string;
  garmentPurchased: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Kavitha Sundaram',
    location: 'Salem, TN',
    role: 'Bridal Patron',
    rating: 5,
    comment: 'The Kanchipuram bridal saree I ordered for my daughter was beyond breathtaking. Pure silk zari lustre and custom blouse tailoring was done within 3 days!',
    commentTa: 'என் மகளின் திருமணத்திற்கான காஞ்சீபுரம் பட்டுப் புடவை மற்றும் பிளவுஸ் தையல் 3 நாட்களில் கச்சிதமாக முடித்துக் கொடுக்கப்பட்டது.',
    garmentPurchased: 'Kanchipuram Silk Saree',
  },
  {
    id: 't2',
    name: 'Rajesh Subramaniam',
    location: 'Coimbatore, TN',
    role: 'Groom Patron',
    rating: 5,
    comment: 'Express shirt tailoring service in Salem saved my wedding reception outfit. Perfect shoulder drop and luxury linen fabric feel.',
    commentTa: 'சேலம் ஷோரூமில் 24 மணிநேரத்தில் விரைவு சட்டை தையல் சேவை மூலம் எனது வரவேற்பு ஆடை சிறப்பாக தைக்கப்பட்டது.',
    garmentPurchased: 'Custom Silk Kurta & Dhoti',
  },
  {
    id: 't3',
    name: 'Meenakshi Raman',
    location: 'Chennai, TN',
    role: 'Regular Patron',
    rating: 5,
    comment: 'Direct weaver handloom fabrics with Silk Mark certification. Aadhira Loom is our go-to showroom for family festive attire.',
    commentTa: 'சான்றளிக்கப்பட்ட பட்டு மற்றும் தூய கைத்தறி துணிகள். குடும்ப விழாக்களுக்கு எங்கள் முதல் தேர்வு ஆதிரா லும்.',
    garmentPurchased: 'Soft Silk Saree & Kids Pattu Pavada',
  },
];

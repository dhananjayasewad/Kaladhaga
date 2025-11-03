export interface Testimonial {
  id: string
  name: string
  location: string
  avatar: string
  rating: number
  review: string
  productPurchased?: string
  date: string
}

export const mockTestimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    location: 'Mumbai, Maharashtra',
    avatar: '👩',
    rating: 5,
    review: 'Absolutely love the quality of the sarees! The fabric is premium and the embroidery is exquisite. Received so many compliments at my friend\'s wedding. Will definitely order again!',
    productPurchased: 'Embroidered Silk Saree',
    date: '2025-10-15',
  },
  {
    id: '2',
    name: 'Ananya Reddy',
    location: 'Hyderabad, Telangana',
    avatar: '👩‍🦱',
    rating: 5,
    review: 'The Indo-Western collection is amazing! Perfect blend of traditional and modern. The fit is great and delivery was super fast. Highly recommend Kaladhaga!',
    productPurchased: 'Indo-Western Kurti',
    date: '2025-10-20',
  },
  {
    id: '3',
    name: 'Meera Patel',
    location: 'Ahmedabad, Gujarat',
    avatar: '👱‍♀️',
    rating: 4,
    review: 'Great variety and affordable prices. The customer service team was very helpful in choosing the right size. Only wish there were more color options available.',
    productPurchased: 'Designer Anarkali Suit',
    date: '2025-10-12',
  },
  {
    id: '4',
    name: 'Divya Krishnan',
    location: 'Bangalore, Karnataka',
    avatar: '👩‍🦰',
    rating: 5,
    review: 'Best online shopping experience! The western wear collection is trendy and stylish. Love the quality and the packaging was beautiful. Will be a regular customer!',
    productPurchased: 'Floral Maxi Dress',
    date: '2025-10-18',
  },
  {
    id: '5',
    name: 'Sneha Gupta',
    location: 'Delhi',
    avatar: '🧕',
    rating: 5,
    review: 'The lehenga I ordered was stunning! Perfect for festive occasions. The craftsmanship is top-notch and it arrived well before the expected date. Thank you Kaladhaga!',
    productPurchased: 'Party Wear Lehenga',
    date: '2025-10-25',
  },
  {
    id: '6',
    name: 'Aisha Khan',
    location: 'Pune, Maharashtra',
    avatar: '👩‍💼',
    rating: 4,
    review: 'Impressed with the fusion collection. Modern designs with traditional touch. Easy returns policy made shopping stress-free. Would love to see more sizes in the future.',
    productPurchased: 'Embellished Palazzo Set',
    date: '2025-10-22',
  },
]

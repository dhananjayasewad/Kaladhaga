export interface MockProduct {
  id: string
  name: string
  slug: string
  category: 'ethnic' | 'western' | 'fusion'
  price: number
  mrp: number
  discount: number
  image: string
  colors: string[]
  sizes: string[]
  rating: number
  reviews: number
  inStock: boolean
  isFeatured: boolean
  isNew: boolean
}

export const mockProducts: MockProduct[] = [
  {
    id: '1',
    name: 'Embroidered Silk Saree',
    slug: 'embroidered-silk-saree',
    category: 'ethnic',
    price: 4999,
    mrp: 7999,
    discount: 38,
    image: '🥻',
    colors: ['Red', 'Blue', 'Green'],
    sizes: ['Free Size'],
    rating: 4.8,
    reviews: 124,
    inStock: true,
    isFeatured: true,
    isNew: true,
  },
  {
    id: '2',
    name: 'Designer Anarkali Suit',
    slug: 'designer-anarkali-suit',
    category: 'ethnic',
    price: 3499,
    mrp: 5999,
    discount: 42,
    image: '👘',
    colors: ['Pink', 'Peach', 'Yellow'],
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.6,
    reviews: 89,
    inStock: true,
    isFeatured: true,
    isNew: false,
  },
  {
    id: '3',
    name: 'Floral Maxi Dress',
    slug: 'floral-maxi-dress',
    category: 'western',
    price: 2299,
    mrp: 3999,
    discount: 43,
    image: '👗',
    colors: ['Multicolor', 'Black', 'White'],
    sizes: ['XS', 'S', 'M', 'L'],
    rating: 4.7,
    reviews: 156,
    inStock: true,
    isFeatured: true,
    isNew: true,
  },
  {
    id: '4',
    name: 'Casual Denim Jacket',
    slug: 'casual-denim-jacket',
    category: 'western',
    price: 1999,
    mrp: 3499,
    discount: 43,
    image: '🧥',
    colors: ['Blue', 'Black', 'Light Blue'],
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.5,
    reviews: 203,
    inStock: true,
    isFeatured: true,
    isNew: false,
  },
  {
    id: '5',
    name: 'Indo-Western Kurti',
    slug: 'indo-western-kurti',
    category: 'fusion',
    price: 1799,
    mrp: 2999,
    discount: 40,
    image: '👚',
    colors: ['Purple', 'Teal', 'Maroon'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    rating: 4.9,
    reviews: 267,
    inStock: true,
    isFeatured: true,
    isNew: true,
  },
  {
    id: '6',
    name: 'Embellished Palazzo Set',
    slug: 'embellished-palazzo-set',
    category: 'fusion',
    price: 2499,
    mrp: 4499,
    discount: 44,
    image: '🩱',
    colors: ['Beige', 'Mint', 'Coral'],
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.6,
    reviews: 142,
    inStock: true,
    isFeatured: true,
    isNew: false,
  },
  {
    id: '7',
    name: 'Party Wear Lehenga',
    slug: 'party-wear-lehenga',
    category: 'ethnic',
    price: 6999,
    mrp: 12999,
    discount: 46,
    image: '👑',
    colors: ['Gold', 'Silver', 'Rose Gold'],
    sizes: ['Free Size'],
    rating: 4.9,
    reviews: 98,
    inStock: true,
    isFeatured: true,
    isNew: true,
  },
  {
    id: '8',
    name: 'Chic Jumpsuit',
    slug: 'chic-jumpsuit',
    category: 'western',
    price: 2799,
    mrp: 4999,
    discount: 44,
    image: '🎽',
    colors: ['Black', 'Navy', 'Olive'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    rating: 4.7,
    reviews: 178,
    inStock: true,
    isFeatured: true,
    isNew: false,
  },
]

export const getFeaturedProducts = () => mockProducts.filter(p => p.isFeatured)
export const getNewProducts = () => mockProducts.filter(p => p.isNew)
export const getProductsByCategory = (category: string) =>
  mockProducts.filter(p => p.category === category)

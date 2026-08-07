import { Product, Category, Review, RestaurantSettings } from '../types/restaurant';

export const INITIAL_SETTINGS: RestaurantSettings = {
  name: "مطعم العائلات",
  description: "أكلات مصرية وشاورما وفلافل بطعم تحبه العائلة. الطعم المصري الأصيل... على أصوله.",
  category: "مطعم فلافل ومأكولات مصرية",
  phone: "02 25327037",
  whatsapp: "20225327037", // Default Egyptian country code + phone
  address: "14 سمير سيد أحمد، المنيل الغربي، قسم مصر القديمة، محافظة القاهرة",
  rating: 4.0,
  reviewsCount: 1914,
  openHours: "مفتوح على مدار الساعة (24/7)",
  plusCode: "26CG+93 قسم مصر القديمة",
  facebookUrl: "https://facebook.com",
  instagramUrl: "https://instagram.com",
  twitterUrl: "https://twitter.com",
  heroImageUrl: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=1200&q=80", // Premium Egyptian / Eastern table food
  logoUrl: ""
};

export const INITIAL_CATEGORIES: Category[] = [
  { id: "cat-1", name: "الإفطار المصري", displayOrder: 1, isActive: true },
  { id: "cat-2", name: "فول وفلافل", displayOrder: 2, isActive: true },
  { id: "cat-3", name: "شاورما", displayOrder: 3, isActive: true },
  { id: "cat-4", name: "ساندوتشات", displayOrder: 4, isActive: true },
  { id: "cat-5", name: "كريب", displayOrder: 5, isActive: true },
  { id: "cat-6", name: "وجبات", displayOrder: 6, isActive: true },
  { id: "cat-7", name: "مشروبات", displayOrder: 7, isActive: true }
];

export const INITIAL_PRODUCTS: Product[] = [
  // Egyptian Breakfast
  {
    id: "prod-breakfast-1",
    name: "Egyptian Breakfast (الإفطار المصري)",
    description: "وجبة إفطار متكاملة تحتوي على فول بالزيت والليمون، فلافل ساخنة، جبنة بالطماطم، بيض مسلوق، وخبز بلدي طازج.",
    price: 45,
    prices: { default: 45 },
    image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=800&q=80",
    categoryId: "cat-1",
    isFeatured: true,
    isHidden: false
  },
  {
    id: "prod-foul-1",
    name: "Foul (طبق فول بالزيت الحار)",
    description: "فول مدمس على أصوله بالخلطة السرية مع الزيت الحار، الليمون، والكمون.",
    price: 15,
    prices: { default: 15 },
    image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=800&q=80",
    categoryId: "cat-2",
    isFeatured: true,
    isHidden: false
  },
  {
    id: "prod-falafel-1",
    name: "Falafel (فلافل مصرية)",
    description: "حبات الفلافل المصرية المقرمشة المصنوعة من الفول والجرجير والكزبرة والسمسم.",
    price: 5,
    prices: { default: 5 },
    image: "https://images.unsplash.com/photo-1547058881-aa0edd92aab3?auto=format&fit=crop&w=800&q=80",
    categoryId: "cat-2",
    isFeatured: true,
    isHidden: false
  },

  // Shawarma
  {
    id: "prod-shawarma-1",
    name: "Shwarma Sandwich (ساندوتش شاورما)",
    description: "ساندوتش شاورما لحم أو دجاج بالتتبيلة المصرية التقليدية مع الطحينة أو الثومية والمخلل.",
    price: 45,
    prices: { default: 45 },
    image: "https://images.unsplash.com/photo-1561651823-34fed022540e?auto=format&fit=crop&w=800&q=80",
    categoryId: "cat-3",
    isFeatured: true,
    isHidden: false
  },
  {
    id: "prod-shawarma-2",
    name: "Shawarma Roll (رول شاورما العائلات)",
    description: "رول شاورما بخبز الصاج المميز مع البطاطس المحمرة والثومية.",
    price: 65,
    prices: { default: 65 },
    image: "https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?auto=format&fit=crop&w=800&q=80",
    categoryId: "cat-3",
    isFeatured: true,
    isHidden: false
  },

  // Sandwiches, Crepes & Meals from USER menu image
  {
    id: "prod-menu-1",
    name: "كبدة جريل",
    description: "ساندوتش كبدة مشوية على الجريل متبلة بالثوم، الليمون، والبهارات المصرية.",
    price: 10, // Base M price
    prices: { M: 10, L: 15, S: 20, crepe: 45, kaiser: 35 },
    image: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=800&q=80",
    categoryId: "cat-4",
    isFeatured: true,
    isHidden: false
  },
  {
    id: "prod-menu-2",
    name: "كبدة بانية",
    description: "كبدة متبلة ومغطاة بالردة ومقلية بعناية لتقدم مقرمشة ولذيذة.",
    price: 10,
    prices: { M: 10, L: 15, S: 20, crepe: 45, kaiser: 35 },
    image: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=800&q=80",
    categoryId: "cat-4",
    isFeatured: false,
    isHidden: false
  },
  {
    id: "prod-menu-3",
    name: "سجق مكسيكان",
    description: "سجق بلدي محضر مع الطماطم، الفلفل الألوان، البصل، والتتبيلة المكسيكية الحارة.",
    price: 10,
    prices: { M: 10, L: 15, S: 20, crepe: 45, kaiser: 35 },
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    categoryId: "cat-4",
    isFeatured: false,
    isHidden: false
  },
  {
    id: "prod-menu-4",
    name: "سجق مدخن",
    description: "سجق مدخن فخم مع مزيج من الصوصات اللذيذة والبهارات الخاصة.",
    price: 10,
    prices: { M: 10, L: 15, S: 20, crepe: 45, kaiser: 35 },
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    categoryId: "cat-4",
    isFeatured: false,
    isHidden: false
  },
  {
    id: "prod-menu-5",
    name: "سجق جريل",
    description: "سجق بلدي مشوي على الجريل مع البصل المكرمل والفلفل الأخضر.",
    price: 15,
    prices: { M: 15, L: 20, S: 25, crepe: 50, kaiser: 40 },
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    categoryId: "cat-4",
    isFeatured: false,
    isHidden: false
  },
  {
    id: "prod-menu-6",
    name: "كريب نوتيلا",
    description: "كريب فرنسي رقيق محشو بشوكولاتة نوتيلا الغنية مع إمكانية إضافة الموز أو المكسرات.",
    price: 15,
    prices: { M: 15, L: 20, S: 25, crepe: 50, kaiser: 40 },
    image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=800&q=80",
    categoryId: "cat-5",
    isFeatured: true,
    isHidden: false
  },
  {
    id: "prod-menu-7",
    name: "حواوشي ع الفحم",
    description: "رغيف حواوشي بلدي محشو باللحم المفروم المتبل ومسوى بالكامل على الفحم الأصلي.",
    price: 25,
    prices: { default: 25 },
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=800&q=80",
    categoryId: "cat-4",
    isFeatured: true,
    isHidden: false
  },
  {
    id: "prod-menu-8",
    name: "كفتة ع الفحم",
    description: "كفتة بلدي مشوية على الفحم برائحة وطعم لا يقاوم، تقدم مع الطحينة والخبز.",
    price: 20,
    prices: { M: 20, L: 30, S: 35, crepe: 55, kaiser: 55 },
    image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=800&q=80",
    categoryId: "cat-4",
    isFeatured: true,
    isHidden: false
  },
  {
    id: "prod-menu-9",
    name: "شيش طاووق",
    description: "قطع صدور دجاج مخلية متبلة بخلطة الزبادي والبهارات ومشوية على السيخ مع الخضروات.",
    price: 20,
    prices: { M: 20, L: 30, S: 35, crepe: 65, kaiser: 55 },
    image: "https://images.unsplash.com/photo-1598515214211-89d3e73ae83b?auto=format&fit=crop&w=800&q=80",
    categoryId: "cat-4",
    isFeatured: false,
    isHidden: false
  },
  {
    id: "prod-menu-10",
    name: "فاهيتا فراخ",
    description: "شرائح دجاج مشوية مع الفلفل الرومي، البصل، التوابل المكسيكية، وصوص الفاهيتا الخاص.",
    price: 20,
    prices: { M: 20, L: 30, S: 35, crepe: 65, kaiser: 55 },
    image: "https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?auto=format&fit=crop&w=800&q=80",
    categoryId: "cat-4",
    isFeatured: false,
    isHidden: false
  },
  {
    id: "prod-menu-11",
    name: "تشيكن بانية",
    description: "صدور دجاج متبلة، مغطاة بالبقسماط ومقلية حتى تصبح ذهبية ومقرمشة.",
    price: 20,
    prices: { M: 20, L: 30, S: 35, crepe: 55, kaiser: 55 },
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80",
    categoryId: "cat-4",
    isFeatured: false,
    isHidden: false
  },
  {
    id: "prod-menu-12",
    name: "تشيكن كرسبي",
    description: "أصابع دجاج مقرمشة حارة أو عادية مع الخس، المايونيز، والجبنة الشيدر السائحة.",
    price: 25,
    prices: { M: 25, L: 35, S: 40, crepe: 65, kaiser: 60 },
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80",
    categoryId: "cat-4",
    isFeatured: false,
    isHidden: false
  },
  {
    id: "prod-menu-13",
    name: "تشيكن زنجر",
    description: "قطع الدجاج الزنجر فائقة القرمشة والحارة مع صوص الزنجر المميز.",
    price: 25,
    prices: { M: 25, L: 35, S: 40, crepe: 65, kaiser: 60 },
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80",
    categoryId: "cat-4",
    isFeatured: false,
    isHidden: false
  },
  {
    id: "prod-menu-14",
    name: "بطاطس بوم فريت",
    description: "بطاطس محمرة مقرمشة ومملحة تقدم ساخنة مع الكاتشب والمايونيز.",
    price: 10,
    prices: { M: 10, L: 15, S: 20, crepe: 25, kaiser: 30 },
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80",
    categoryId: "cat-4",
    isFeatured: false,
    isHidden: false
  },

  // Meals
  {
    id: "prod-meal-1",
    name: "وجبة ميكس جريل على اد الايد",
    description: "وجبة توفيرية مميزة تحتوي على شيش طاووق، كفتة، كبدة جريل، تقدم مع الأرز البسمتي، السلطة، والطحينة.",
    price: 79,
    prices: { default: 79 },
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    categoryId: "cat-6",
    isFeatured: true,
    isHidden: false
  },
  {
    id: "prod-meal-2",
    name: "وجبة ميكس جريل فك الكيس",
    description: "الوجبة الملوكية الكاملة: كفتة على الفحم، شيش طاووق، سجق جريل، كبدة، تقدم مع المكرونة والبطاطس المقرمشة والسلطات والخبز البلدي.",
    price: 99,
    prices: { default: 99 },
    image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=800&q=80",
    categoryId: "cat-6",
    isFeatured: true,
    isHidden: false
  },

  // Drinks
  {
    id: "prod-drink-1",
    name: "كوكا كولا",
    description: "عبوة كوكا كولا باردة ومنعشة.",
    price: 15,
    prices: { default: 15 },
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80",
    categoryId: "cat-7",
    isFeatured: false,
    isHidden: false
  },
  {
    id: "prod-drink-2",
    name: "مياه معدنية",
    description: "زجاجة مياه معدنية باردة.",
    price: 8,
    prices: { default: 8 },
    image: "https://images.unsplash.com/photo-1608885898957-a599fb1b1a44?auto=format&fit=crop&w=800&q=80",
    categoryId: "cat-7",
    isFeatured: false,
    isHidden: false
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: "rev-1",
    customerName: "أحمد محمود",
    rating: 5,
    comment: "الأكل طعمه مصري أصيل وتتبيلة الكبدة والسجق تحفة بجد! والخدمة سريعة جداً.",
    date: "2026-08-01",
    isApproved: true
  },
  {
    id: "rev-2",
    customerName: "سارة الجيار",
    rating: 4,
    comment: "الحواوشي ع الفحم عظيم جداً، والفلافل سخنة ومقرمشة. المنيو متنوع ومناسب لكل العائلة.",
    date: "2026-08-04",
    isApproved: true
  },
  {
    id: "rev-3",
    customerName: "مصطفى كامل",
    rating: 5,
    comment: "وجبة ميكس جريل فك الكيس ممتازة وتكفي وتزيد والقيمة مقابل السعر رهيبة.",
    date: "2026-08-07",
    isApproved: true
  }
];

export const MOCK_GALLERY = [
  { id: "gal-1", url: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=800&q=80", title: "إفطار مصري أصيل", category: "إفطار" },
  { id: "gal-2", url: "https://images.unsplash.com/photo-1561651823-34fed022540e?auto=format&fit=crop&w=800&q=80", title: "شاورما دجاج مميزة", category: "شاورما" },
  { id: "gal-3", url: "https://images.unsplash.com/photo-1547058881-aa0edd92aab3?auto=format&fit=crop&w=800&q=80", title: "فلافل مقرمشة", category: "فلافل" },
  { id: "gal-4", url: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=800&q=80", title: "كفتة مشوية ع الفحم", category: "وجبات" },
  { id: "gal-5", url: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=800&q=80", title: "ساندوتش كبدة جريل", category: "ساندوتشات" },
  { id: "gal-6", url: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=800&q=80", title: "أجواء المطعم الدافئة", category: "أجواء" }
];

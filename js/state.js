const DEFAULT_STORE = {
  users: [
    {id: 1, name: 'المدير العام', email: 'admin@restaurant.com', password: '123456', role: 'admin'},
    {id: 2, name: 'الشيف الرئيسي', email: 'kitchen@restaurant.com', password: '123456', role: 'kitchen'},
    {id: 3, name: 'العميل المميز', email: 'customer@restaurant.com', password: '123456', role: 'customer'}
  ],
  branches: [
    {id: 1, name: 'فرع الغردقة (الممشى السياحي)', tables: 20, busy: 4},
    {id: 2, name: 'فرع القاهرة (الزمالك)', tables: 30, busy: 12}
  ],
  menu: [
    {
      id: 1,
      name: 'برجر لحم فاخر',
      price: 250,
      category: 'main',
      rating: 4.8,
      veg: false,
      best: true,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop',
      description: 'قطعة لحم بقري مشوي 150 جرام، جبنة شيدر هولندية، خس، طماطم، صوص البرجر الخاص وخبز البريوش.'
    },
    {
      id: 2,
      name: 'بيتزا سوبريم عائلية',
      price: 420,
      category: 'family',
      rating: 4.9,
      veg: false,
      best: true,
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200&auto=format&fit=crop',
      description: 'صلصة طماطم إيطالية، جبنة موزاريلا طبيعية، شرائح بيبيروني بقرى، فلفل ملون، زيتون أسود وفطر طازج.'
    },
    {
      id: 3,
      name: 'كعكة الشوكولاتة البلجيكية',
      price: 120,
      category: 'dessert',
      rating: 4.6,
      veg: true,
      best: false,
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1200&auto=format&fit=crop',
      description: 'كعكة شوكولاتة غنية بالكاكاو الفاخر، محشوة ومغطاة بصوص جناش الشوكولاتة البلجيكية الدافئة.'
    },
    {
      id: 4,
      name: 'عصير برتقال طازج',
      price: 70,
      category: 'drinks',
      rating: 4.5,
      veg: true,
      best: false,
      image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?q=80&w=1200&auto=format&fit=crop',
      description: 'عصير برتقال طبيعي 100% بدون سكر مضاف، معصور طازجاً عند الطلب.'
    },
    {
      id: 5,
      name: 'بطاطس مقرمشة بالجبن',
      price: 90,
      category: 'appetizer',
      rating: 4.7,
      veg: true,
      best: false,
      image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=1200&auto=format&fit=crop',
      description: 'أصابع بطاطس ذهبية ومقرمشة مغطاة بصوص الجبن الذائب الدافئ وقطع الفلفل الهالبينو.'
    }
  ],
  orders: [
    {
      id: 1001,
      status: 'pending',
      customer: 'أحمد علي',
      type: 'Delivery',
      branch: 'فرع الغردقة (الممشى السياحي)',
      total: 320,
      items: ['برجر لحم فاخر', 'عصير برتقال طازج'],
      details: [
        {name: 'برجر لحم فاخر', price: 250, size: 'Medium', extras: ['جبنة إضافية'], count: 1},
        {name: 'عصير برتقال طازج', price: 70, size: 'Medium', extras: [], count: 1}
      ],
      time: Date.now() - 300000
    },
    {
      id: 1002,
      status: 'preparing',
      customer: 'سارة أحمد',
      type: 'Hall',
      tableNo: '5',
      branch: 'فرع القاهرة (الزمالك)',
      total: 420,
      items: ['بيتزا سوبريم عائلية'],
      details: [
        {name: 'بيتزا سوبريم عائلية', price: 420, size: 'Large', extras: [], count: 1}
      ],
      time: Date.now() - 600000
    }
  ],
  cart: [],
  coupons: [
    {code: 'SAVE10', discount: 10, description: 'خصم 10% على جميع الوجبات'},
    {code: 'WELCOME20', discount: 20, description: 'خصم 20% للعملاء الجدد'},
    {code: 'EATFREE', discount: 100, description: 'خصم كامل (لتجربة النظام)'}
  ],
  feedbacks: [
    {id: 1, customer: 'أحمد علي', rating: 5, comment: 'الأكل طازج وسخن والتوصيل سريع جداً!', time: Date.now() - 86400000},
    {id: 2, customer: 'سارة أحمد', rating: 4, comment: 'البيتزا ممتازة ولذيذة جداً، أنصح بها.', time: Date.now() - 43200000}
  ]
};

// Global Store object loaded from localStorage or falling back to defaults
const Store = JSON.parse(localStorage.getItem('restaurant-store')) || DEFAULT_STORE;

// Ensure all keys exist in the loaded store
if (!Store.users) Store.users = DEFAULT_STORE.users;
if (!Store.branches) Store.branches = DEFAULT_STORE.branches;
if (!Store.menu) Store.menu = DEFAULT_STORE.menu;
if (!Store.orders) Store.orders = DEFAULT_STORE.orders;
if (!Store.cart) Store.cart = DEFAULT_STORE.cart;
if (!Store.coupons) Store.coupons = DEFAULT_STORE.coupons;
if (!Store.feedbacks) Store.feedbacks = DEFAULT_STORE.feedbacks;

function saveState() {
  localStorage.setItem('restaurant-store', JSON.stringify(Store));
}

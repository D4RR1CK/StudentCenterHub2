// MOCK API — returns fake data so the frontend works without Django.
// When backend is ready, replace this whole file with the real version
// that uses axios and points to http://127.0.0.1:8000/api

const delay = (ms = 600) => new Promise(res => setTimeout(res, ms));

// ── AUTH ──────────────────────────────────────────────────────────────────────
export const authAPI = {
  login:    async () => ({ data: { access: 'mock', refresh: 'mock', user: {} } }),
  register: async () => ({ data: { access: 'mock', refresh: 'mock', user: {} } }),
  logout:   async () => {},
  profile:  async () => ({ data: {} }),
};

// ── VENDORS ───────────────────────────────────────────────────────────────────
export const vendorAPI = {
  list:     async () => { await delay(); return { data: [] }; },
  detail:   async () => { await delay(); return { data: {} }; },
  products: async () => { await delay(); return { data: [] }; },
  slots:    async () => { await delay(); return { data: [] }; },
};

// ── ORDERS ────────────────────────────────────────────────────────────────────
let orderCounter = 1000;

export const orderAPI = {
  create: async (payload) => {
    await delay();
    orderCounter++;
    return {
      data: {
        id:            orderCounter,
        order_ref:     `SCH-${orderCounter}`,
        order_status:  'PLACED',
        payment_status:'PENDING',
        total_amount:  payload.total_amount,
        created_at:    new Date().toISOString(),
      },
    };
  },
  list: async () => {
    await delay();
    return {
      data: [
        {
          id:            1001,
          order_ref:     'SCH-1001',
          order_status:  'COMPLETED',
          payment_status:'SUCCESS',
          total_amount:  '185.00',
          vendor_names:  "Tony's Fast Food",
          created_at:    new Date(Date.now() - 86400000).toISOString(),
        },
        {
          id:            1002,
          order_ref:     'SCH-1002',
          order_status:  'PROCESSING',
          payment_status:'SUCCESS',
          total_amount:  '65.00',
          vendor_names:  "Shell's Butchery",
          created_at:    new Date(Date.now() - 3600000).toISOString(),
        },
        {
          id:            1003,
          order_ref:     'SCH-1003',
          order_status:  'PLACED',
          payment_status:'PENDING',
          total_amount:  '280.00',
          vendor_names:  'Hamted Investments',
          created_at:    new Date().toISOString(),
        },
      ],
    };
  },
  detail: async (id) => {
    await delay();
    return {
      data: {
        id,
        order_ref:     `SCH-${id}`,
        order_status:  'PROCESSING',
        payment_status:'SUCCESS',
        payment_method:'momo',
        total_amount:  '185.00',
        created_at:    new Date().toISOString(),
        items: [
          { product_name: 'Shawarma (Chicken)', quantity: 2, unit_price: 55.00 },
          { product_name: 'Chips (Large)',       quantity: 1, unit_price: 38.00 },
          { product_name: 'Coca-Cola 2L',        quantity: 1, unit_price: 32.00 },
        ],
      },
    };
  },
  cancel: async () => { await delay(); return { data: {} }; },
};

// ── BOOKINGS ──────────────────────────────────────────────────────────────────
export const bookingAPI = {
  create: async () => { await delay(); return { data: { id: 1, status: 'CONFIRMED' } }; },
  list:   async () => { await delay(); return { data: [] }; },
  cancel: async () => { await delay(); return { data: {} }; },
};

// ── PAYMENTS ──────────────────────────────────────────────────────────────────
export const paymentAPI = {
  initiate:       async () => { await delay(); return { data: { payment_link: '#' } }; },
  verify:         async () => { await delay(); return { data: { status: 'SUCCESS' } }; },
  cashOnDelivery: async () => { await delay(); return { data: { status: 'PENDING' } }; },
};

// ── PROMOTIONS ────────────────────────────────────────────────────────────────
export const promoAPI = {
  list: async () => { await delay(); return { data: [] }; },
};

export default { authAPI, vendorAPI, orderAPI, bookingAPI, paymentAPI, promoAPI };
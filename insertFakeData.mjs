import { MongoClient } from 'mongodb';
const uri = process.env.MONGO_URI;
const dbName = 'liquidation';

const PROVINCES = [
  {
    code: '89', name: 'An Giang', districts: [
      { code: '883', name: 'Thành phố Long Xuyên' },
      { code: '884', name: 'Thành phố Châu Đốc' },
      { code: '885', name: 'Thị xã Tân Châu' },
      { code: '886', name: 'Huyện An Phú' },
      { code: '888', name: 'Huyện Phú Tân' },
      { code: '889', name: 'Huyện Châu Phú' },
      { code: '890', name: 'Huyện Tịnh Biên' },
      { code: '891', name: 'Huyện Tri Tôn' },
      { code: '892', name: 'Huyện Châu Thành' },
      { code: '893', name: 'Huyện Chợ Mới' },
      { code: '894', name: 'Huyện Thoại Sơn' }
    ]
  },
  {
    code: '92', name: 'Cần Thơ', districts: [
      { code: '916', name: 'Quận Ninh Kiều' },
      { code: '917', name: 'Quận Ô Môn' },
      { code: '918', name: 'Quận Bình Thủy' },
      { code: '919', name: 'Quận Cái Răng' },
      { code: '923', name: 'Quận Thốt Nốt' },
      { code: '924', name: 'Huyện Vĩnh Thạnh' },
      { code: '925', name: 'Huyện Cờ Đỏ' },
      { code: '926', name: 'Huyện Phong Điền' },
      { code: '927', name: 'Huyện Thới Lai' }
    ]
  },
  {
    code: '91', name: 'Kiên Giang', districts: [
      { code: '899', name: 'Thành phố Rạch Giá' },
      { code: '900', name: 'Thành phố Hà Tiên' },
      { code: '902', name: 'Huyện Kiên Lương' },
      { code: '903', name: 'Huyện Hòn Đất' },
      { code: '904', name: 'Huyện Tân Hiệp' },
      { code: '905', name: 'Huyện Châu Thành' },
      { code: '906', name: 'Huyện Giồng Riềng' },
      { code: '907', name: 'Huyện Gò Quao' },
      { code: '908', name: 'Huyện An Biên' },
      { code: '909', name: 'Huyện An Minh' },
      { code: '912', name: 'Huyện Kiên Hải' },
      { code: '913', name: 'Thành phố Phú Quốc' },
      { code: '914', name: 'Huyện Vĩnh Thuận' },
      { code: '915', name: 'Huyện U Minh Thượng' },
      { code: '916', name: 'Huyện Giang Thành' }
    ]
  },
  {
    code: '87', name: 'Đồng Tháp', districts: [
      { code: '855', name: 'Thành phố Cao Lãnh' },
      { code: '856', name: 'Thành phố Sa Đéc' },
      { code: '857', name: 'Thành phố Hồng Ngự' },
      { code: '858', name: 'Huyện Tân Hồng' },
      { code: '859', name: 'Huyện Hồng Ngự' },
      { code: '860', name: 'Huyện Tam Nông' },
      { code: '861', name: 'Huyện Tháp Mười' },
      { code: '862', name: 'Huyện Cao Lãnh' },
      { code: '863', name: 'Huyện Thanh Bình' },
      { code: '864', name: 'Huyện Lấp Vò' },
      { code: '865', name: 'Huyện Lai Vung' },
      { code: '866', name: 'Huyện Châu Thành' }
    ]
  }
];

const randomDate = (start, end) => new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));

const getRandomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

const products = [
  "67dd0a5203a946282412e85b",
  "67dd0a6603a946282412e85f",
  "67dd0a7b03a946282412e863",
]

const generateOrders = (count) => {
  const orders = [];
  for (let i = 0; i < count; i++) {
    let province = getRandomItem(PROVINCES);
    let date = randomDate(new Date(2024, 10, 1), new Date(2025, 1, 20));
    const order = {
      orderId: `ORD${i + 1}`,
      name: `Customer ${i + 1}`,
      phone: `123456789${i % 10}`,
      email: `customer${i + 1}@example.com`,
      province: province.name,
      district: getRandomItem(province.districts).name,
      address: `Street ${i + 1}, City ${i + 1}`,
      items: [
        {
          _id: getRandomItem(products),
          name: "nkdwn dknw",
          slug: "dkwen-kn",
          price: 2000,
          quantity: 3,
          image: "",
        },
        {
          _id: getRandomItem(products),
          name: "nkdwn dknw",
          slug: "dkwen-kn",
          price: 4000,
          quantity: 2,
          image: "",
        }
      ],
      totalPrice: 2000*3 + 4000*2,
      status: "completed",
      referralCode: `REF${i + 1}`,
      note: `Note for order ${i + 1}`,
      createdAt: date,
      updatedAt: date
    };
    orders.push(order);
  }
  return orders;
};

const insertOrders = async () => {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const db = client.db(dbName);
    const ordersCollection = db.collection('orders');

    const orders = generateOrders(100);
    const result = await ordersCollection.insertMany(orders);

    console.log(`${result.insertedCount} orders inserted successfully.`);
  } catch (error) {
    console.error('Error inserting orders:', error);
  } finally {
    await client.close();
  }
};

insertOrders();

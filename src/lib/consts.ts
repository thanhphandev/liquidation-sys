import type { Province, District, ISetting } from '@/types'

export const PROVINCES: Province[] = [
    { code: '89', name: 'An Giang' },
    { code: '92', name: 'Cần Thơ' },
    { code: '91', name: 'Kiên Giang' },
    { code: '87', name: 'Đồng Tháp' }
]

export const DISTRICTS: District[] = [
    // An Giang (89)
    { code: '883', name: 'Thành phố Long Xuyên', province_code: '89' },
    { code: '884', name: 'Thành phố Châu Đốc', province_code: '89' },
    { code: '885', name: 'Thị xã Tân Châu', province_code: '89' },
    { code: '886', name: 'Huyện An Phú', province_code: '89' },
    { code: '888', name: 'Huyện Phú Tân', province_code: '89' },
    { code: '889', name: 'Huyện Châu Phú', province_code: '89' },
    { code: '890', name: 'Huyện Tịnh Biên', province_code: '89' },
    { code: '891', name: 'Huyện Tri Tôn', province_code: '89' },
    { code: '892', name: 'Huyện Châu Thành', province_code: '89' },
    { code: '893', name: 'Huyện Chợ Mới', province_code: '89' },
    { code: '894', name: 'Huyện Thoại Sơn', province_code: '89' },


    // Cần Thơ (92)
    { code: '916', name: 'Quận Ninh Kiều', province_code: '92' },
    { code: '917', name: 'Quận Ô Môn', province_code: '92' },
    { code: '918', name: 'Quận Bình Thủy', province_code: '92' },
    { code: '919', name: 'Quận Cái Răng', province_code: '92' },
    { code: '923', name: 'Quận Thốt Nốt', province_code: '92' },
    { code: '924', name: 'Huyện Vĩnh Thạnh', province_code: '92' },
    { code: '925', name: 'Huyện Cờ Đỏ', province_code: '92' },
    { code: '926', name: 'Huyện Phong Điền', province_code: '92' },
    { code: '927', name: 'Huyện Thới Lai', province_code: '92' },

    // Kiên Giang (91)
    { code: '899', name: 'Thành phố Rạch Giá', province_code: '91' },
    { code: '900', name: 'Thành phố Hà Tiên', province_code: '91' },
    { code: '902', name: 'Huyện Kiên Lương', province_code: '91' },
    { code: '903', name: 'Huyện Hòn Đất', province_code: '91' },
    { code: '904', name: 'Huyện Tân Hiệp', province_code: '91' },
    { code: '905', name: 'Huyện Châu Thành', province_code: '91' },
    { code: '906', name: 'Huyện Giồng Riềng', province_code: '91' },
    { code: '907', name: 'Huyện Gò Quao', province_code: '91' },
    { code: '908', name: 'Huyện An Biên', province_code: '91' },
    { code: '909', name: 'Huyện An Minh', province_code: '91' },
    { code: '912', name: 'Huyện Kiên Hải', province_code: '91' },
    { code: '913', name: 'Thành phố Phú Quốc', province_code: '91' },
    { code: '914', name: 'Huyện Vĩnh Thuận', province_code: '91' },
    { code: '915', name: 'Huyện U Minh Thượng', province_code: '91' },
    { code: '916', name: 'Huyện Giang Thành', province_code: '91' },


    // Đồng Tháp (87)
    { code: '855', name: 'Thành phố Cao Lãnh', province_code: '87' },
    { code: '856', name: 'Thành phố Sa Đéc', province_code: '87' },
    { code: '857', name: 'Thành phố Hồng Ngự', province_code: '87' },
    { code: '858', name: 'Huyện Tân Hồng', province_code: '87' },
    { code: '859', name: 'Huyện Hồng Ngự', province_code: '87' },
    { code: '860', name: 'Huyện Tam Nông', province_code: '87' },
    { code: '861', name: 'Huyện Tháp Mười', province_code: '87' },
    { code: '862', name: 'Huyện Cao Lãnh', province_code: '87' },
    { code: '863', name: 'Huyện Thanh Bình', province_code: '87' },
    { code: '864', name: 'Huyện Lấp Vò', province_code: '87' },
    { code: '865', name: 'Huyện Lai Vung', province_code: '87' },
    { code: '866', name: 'Huyện Châu Thành', province_code: '87' }

]


export const DEFAULT_IMAGE_URL = "/next.svg";

export const INITIAL_SETTING: ISetting = {
    siteName: "Site name",
    siteLogo: "http://localhost:3000/next.svg",
    metaTitle: "Meta title",
    metaDescription: "Meta description",
    contactPhone: "0374533072",
    contactEmail: "admin@gmail.com",
    maintenanceMode: false,
    minPaymentAmount: 1000,
    affiliateCommissionRate: 0.2
}

export const PROVINCES_DISTRICT = [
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

const nckd = {
    'Thành phố Long Xuyên': 'An Giang',
    'Thành phố Châu Đốc': 'An Giang',
    'Thị xã Tân Châu': 'An Giang',
    'Huyện An Phú': 'An Giang',
    'Huyện Phú Tân': 'An Giang',
    'Huyện Châu Phú': 'An Giang',
    'Huyện Tịnh Biên': 'An Giang',
    'Huyện Tri Tôn': 'An Giang',
    'Huyện Châu Thành': 'An Giang',
    'Huyện Chợ Mới': 'An Giang',
    'Huyện Thoại Sơn': 'An Giang',

    'Quận Ninh Kiều': 'Cần Thơ',
    'Quận Ô Môn': 'Cần Thơ',
    'Quận Bình Thủy': 'Cần Thơ',
    'Quận Cái Răng': 'Cần Thơ',
    'Quận Thốt Nốt': 'Cần Thơ',
    'Huyện Vĩnh Thạnh': 'Cần Thơ',
    'Huyện Cờ Đỏ': 'Cần Thơ',
    'Huyện Phong Điền': 'Cần Thơ',
    'Huyện Thới Lai': 'Cần Thơ',
    'Thành phố Rạch Giá': 'Kiên Giang',
    'Thành phố Hà Tiên': 'Kiên Giang',
    'Huyện Kiên Lương': 'Kiên Giang',
    'Huyện Hòn Đất': 'Kiên Giang',
    'Huyện Tân Hiệp': 'Kiên Giang',
    'Huyện Châu Thành': 'Kiên Giang',
    'Huyện Giồng Riềng': 'Kiên Giang',
    'Huyện Gò Quao': 'Kiên Giang',
    'Huyện An Biên': 'Kiên Giang',
    'Huyện An Minh': 'Kiên Giang',
    'Huyện Kiên Hải': 'Kiên Giang',
    'Thành phố Phú Quốc': 'Kiên Giang',
    'Huyện Vĩnh Thuận': 'Kiên Giang',
    'Huyện U Minh Thượng': 'Kiên Giang',
    'Huyện Giang Thành': 'Kiên Giang',
}

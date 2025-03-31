'use client'

import React from 'react'
import { useState } from "react";
import { ChevronDownIcon } from "lucide-react";

type FAQItem = {
    question: string;
    answer: string;
};


const faqsByCategory = [
    {
      category: "Về Sản Phẩm",
      items: [
        {
          question: "Sản phẩm thanh lý có phải là hàng lỗi không?",
          answer: "Không, sản phẩm thanh lý của chúng tôi là hàng đã qua sử dụng nhưng vẫn hoạt động tốt và được kiểm tra kỹ lưỡng trước khi bán. Chúng tôi phân loại và mô tả rõ tình trạng của từng sản phẩm để khách hàng nắm rõ thông tin trước khi mua."
        },
        {
          question: "Làm sao để biết chính xác tình trạng của sản phẩm?",
          answer: "Mỗi sản phẩm trên website của chúng tôi đều có mô tả chi tiết về tình trạng, bao gồm: thời gian sử dụng, tình trạng hoạt động, tình trạng ngoại hình (trầy xước nếu có), dung lượng pin (đối với thiết bị di động), và các phụ kiện đi kèm. Bạn cũng có thể liên hệ trực tiếp với chúng tôi để biết thêm chi tiết."
        },
        {
          question: "Các sản phẩm có được bảo hành không?",
          answer: "Có, tất cả sản phẩm thanh lý của chúng tôi đều có chế độ bảo hành từ 1-3 tháng tùy loại sản phẩm. Thời hạn bảo hành cụ thể sẽ được ghi rõ trong phần mô tả sản phẩm và phiếu bảo hành khi bạn mua hàng."
        },
      ]
    },
    {
      category: "Đặt Hàng & Thanh Toán",
      items: [
        {
          question: "Tôi có thể đặt hàng bằng những cách nào?",
          answer: "Bạn có thể đặt hàng trực tuyến qua website, gọi điện thoại đến số hotline 0987 654 321, hoặc trực tiếp ghé thăm cửa hàng của chúng tôi tại Long Xuyên. Đối với sản phẩm có giá trị cao, chúng tôi khuyến khích khách hàng đến trực tiếp để kiểm tra sản phẩm trước khi mua."
        },
        {
          question: "Các hình thức thanh toán nào được chấp nhận?",
          answer: "Chúng tôi chấp nhận nhiều hình thức thanh toán: tiền mặt khi nhận hàng (COD), chuyển khoản ngân hàng, ví điện tử như Momo, ZaloPay, và thanh toán qua thẻ tín dụng/ghi nợ. Với mỗi đơn hàng, chúng tôi đều cung cấp hóa đơn đầy đủ."
        },
        {
          question: "Có thể mua trả góp không?",
          answer: "Có, chúng tôi có hỗ trợ mua hàng trả góp đối với các sản phẩm có giá trị từ 3 triệu đồng trở lên thông qua các đối tác tài chính. Khách hàng cần chuẩn bị CMND/CCCD và một số giấy tờ khác theo yêu cầu của đối tác tài chính."
        },
      ]
    },
    {
      category: "Vận Chuyển & Giao Hàng",
      items: [
        {
          question: "Phí vận chuyển được tính như thế nào?",
          answer: "Phí vận chuyển phụ thuộc vào khoảng cách và kích thước sản phẩm. Chúng tôi miễn phí vận chuyển cho đơn hàng từ 1 triệu đồng trong nội thành Long Xuyên. Đối với các khu vực khác, phí vận chuyển sẽ hiển thị khi bạn nhập địa chỉ nhận hàng tại trang thanh toán."
        },
        {
          question: "Thời gian giao hàng mất bao lâu?",
          answer: "Thời gian giao hàng thông thường là 1-3 ngày đối với khu vực tỉnh An Giang và các tỉnh lân cận, 3-5 ngày đối với các tỉnh thành khác. Trong trường hợp có lý do bất khả kháng làm chậm giao hàng, chúng tôi sẽ thông báo đến khách hàng."
        },
        {
          question: "Tôi có thể kiểm tra hàng trước khi nhận không?",
          answer: "Có, chúng tôi cho phép khách hàng kiểm tra hàng hóa trước khi thanh toán với hình thức COD. Tuy nhiên, việc kiểm tra chỉ ở mức độ xác nhận đúng mẫu mã, màu sắc và không có hư hỏng bên ngoài. Để kiểm tra sâu hơn về chức năng, bạn nên đến trực tiếp cửa hàng."
        }
      ]
    },
    {
      category: "Đổi Trả & Bảo Hành",
      items: [
        {
          question: "Chính sách đổi trả như thế nào?",
          answer: "Chúng tôi áp dụng chính sách đổi trả trong vòng 7 ngày kể từ ngày nhận hàng nếu sản phẩm gặp lỗi kỹ thuật. Sản phẩm đổi trả phải còn nguyên trạng, không có dấu hiệu va đập, ngấm nước và đầy đủ phụ kiện, hộp sản phẩm cùng hóa đơn mua hàng."
        },
        {
          question: "Quy trình bảo hành sản phẩm ra sao?",
          answer: "Khi sản phẩm gặp vấn đề trong thời gian bảo hành, bạn có thể mang sản phẩm kèm phiếu bảo hành đến trực tiếp cửa hàng hoặc gửi qua dịch vụ chuyển phát. Chúng tôi sẽ kiểm tra và sửa chữa trong thời gian từ 3-7 ngày làm việc tùy tình trạng sản phẩm."
        },
        {
          question: "Những trường hợp nào không được bảo hành?",
          answer: "Sản phẩm sẽ không được bảo hành trong các trường hợp: hết thời hạn bảo hành, mất phiếu bảo hành, tem bảo hành bị rách hoặc mất, sản phẩm bị hư hỏng do lỗi người dùng (rơi, va đập, vào nước...), tự ý sửa chữa hoặc can thiệp phần cứng, phần mềm."
        }
      ]
    },
    {
      category: "Khác",
      items: [
        {
          question: "Làm thế nào để kiểm tra đơn hàng của tôi?",
          answer: "Bạn có thể kiểm tra trạng thái đơn hàng bằng cách đăng nhập vào tài khoản trên website của chúng tôi và vào mục 'Đơn hàng của tôi'. Ngoài ra, bạn cũng sẽ nhận được email hoặc tin nhắn thông báo khi trạng thái đơn hàng có sự thay đổi."
        },
        {
          question: "Tôi có thể bán lại sản phẩm cũ cho cửa hàng không?",
          answer: "Có, chúng tôi có dịch vụ thu mua các sản phẩm điện tử đã qua sử dụng với giá cạnh tranh. Bạn có thể mang trực tiếp sản phẩm đến cửa hàng để được định giá, hoặc gửi thông tin mô tả và hình ảnh qua email, Zalo để được tư vấn sơ bộ trước."
        },
        {
          question: "Có chương trình khuyến mãi hoặc ưu đãi nào không?",
          answer: "Chúng tôi thường xuyên có các chương trình khuyến mãi, giảm giá vào các dịp lễ tết hoặc sự kiện đặc biệt. Để không bỏ lỡ các ưu đãi, bạn có thể đăng ký nhận thông báo qua email, theo dõi fanpage Facebook hoặc kênh Zalo Official Account của chúng tôi."
        }
      ]
    }
  ];
    

export const FAQItem = ({ item, isOpen, toggleOpen }: { item: FAQItem; isOpen: boolean; toggleOpen: () => void }) => {
    return (
        <div className="border-b border-gray-200 py-4">
            <button
                className="flex justify-between items-center w-full text-left font-medium text-gray-900"
                onClick={toggleOpen}
            >
                <span>{item.question}</span>
                <ChevronDownIcon
                    className={`w-5 h-5 text-gray-500 transition-transform ${isOpen ? 'transform rotate-180' : ''}`}
                />
            </button>

            {isOpen && (
                <div className="mt-2 text-gray-600 pl-2">
                    <p>{item.answer}</p>
                </div>
            )}
        </div>
    );
};


const FAQList = () => {
    const [openItems, setOpenItems] = useState<{ [key: string]: boolean }>({});

    const toggleItem = (categoryIndex: number, itemIndex: number) => {
        const itemKey = `${categoryIndex}-${itemIndex}`;
        setOpenItems(prev => ({
            ...prev,
            [itemKey]: !prev[itemKey]
        }));
    };

    return (
        <div className="space-y-8">
            {faqsByCategory.map((category, categoryIndex) => (
                <div key={categoryIndex} className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-xl font-semibold mb-4 text-gray-800">{category.category}</h2>

                    <div className="space-y-1">
                        {category.items.map((item, itemIndex) => (
                            <FAQItem
                                key={itemIndex}
                                item={item}
                                isOpen={!!openItems[`${categoryIndex}-${itemIndex}`]}
                                toggleOpen={() => toggleItem(categoryIndex, itemIndex)}
                            />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    )
}

export default FAQList
import type { IProductInput } from '@/types';
import { GoogleGenAI } from '@google/genai';
import { formatMoney } from './utils';

const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY });

export async function generateProductDescriptionGemini(productData: IProductInput, additionalInfo: string = "") {

    const prompt = `
# 🌟 CHUYÊN GIA NỘI DUNG SẢN PHẨM 
\`\`\`
Bạn là chuyên gia viết nội dung quảng cáo sản phẩm cao cấp với hơn 10 năm kinh nghiệm 
trong lĩnh vực thương mại điện tử và tiếp thị số.
\`\`\`

## 📋 NHIỆM VỤ
Tạo mô tả sản phẩm **hấp dẫn, chuyên nghiệp và tối ưu SEO** dựa trên thông tin được cung cấp.

## 📤 ĐẦU RA YÊU CẦU
Đầu ra **PHẢI** là HTML đúng chuẩn định dạng QuillJS, có thể sử dụng ngay với React Quill Editor.

## 📏 QUY ĐỊNH HTML
### ✅ Thẻ bắt buộc:
- \`<h2>\`, \`<h3>\` cho tiêu đề và phụ đề
- \`<p>\` cho đoạn văn
- \`<ol>\`, \`<ul>\`, \`<li>\` cho danh sách
- \`<strong>\`, \`<em>\`, \`<u>\`, \`<s>\` cho định dạng văn bản
- \`<a>\` cho liên kết
- \`<br>\` cho ngắt dòng

### 🔍 Thuộc tính QuillJS bắt buộc:
- \`class="ql-align-center"\` | \`"ql-align-left"\` | \`"ql-align-right"\` cho căn chỉnh
- \`data-list="ordered"\` cho danh sách có thứ tự
- \`data-list="bullet"\` cho danh sách không thứ tự
- Thẻ \`<a>\` phải có \`target="_blank"\` và \`rel="noopener noreferrer"\`
- Sử dụng \`style="color: rgb(X, X, X);"\` để tạo điểm nhấn màu sắc

## 🏗️ CẤU TRÚC MÔ TẢ SẢN PHẨM
1. **Tiêu đề chính** (\`<h2>\` căn giữa, màu sắc bắt mắt)
2. **Mở đầu cuốn hút** (\`<p>\` - nêu bật giá trị cốt lõi của sản phẩm)
3. **Đặc điểm nổi bật** (danh sách có thứ tự \`<ol>\` hoặc không thứ tự \`<ul>\`)
4. **Mô tả chi tiết** (các \`<p>\` với định dạng phong phú)
5. **Lợi ích người dùng** (danh sách \`<ul>\` với các bullet points ngắn gọn)
6. **Kết luận và kêu gọi hành động** (\`<p>\` với from màu sắc nổi bật)

## 📊 THÔNG TIN SẢN PHẨM
- **Tên:** ${productData?.name || 'Không có thông tin'}
- **Giá:** ${productData?.price !== 0 ? `${formatMoney(productData?.price)}` : 'Miễn phí'}
${productData?.original_price !== 0 && `- **Giá gốc:** ${formatMoney(productData?.original_price || 0)}`}
${productData?.color ? `- **Màu sắc:** ${productData.color}` : ''}
${productData?.material ? `- **Chất liệu:** ${productData.material}` : ''}
${productData?.dimensions ? `- **Kích thước:** ${productData.dimensions}` : ''}
${productData?.origin ? `- **Xuất xứ:** ${productData.origin}` : ''}
${productData?.defects && productData.defects.length > 0 ? `- **Lỗi/Khuyết điểm:** ${productData.defects.join(', ')}` : ''}

## 📝 THÔNG TIN BỔ SUNG
${additionalInfo || 'Không có'}

## 🎯 YÊU CẦU NÂNG CAO
- **Độ dài:** 200-300 từ
- **Ngôn ngữ:** Tiếng Việt chuẩn mực
- **Văn phong:** Chuyên nghiệp, hấp dẫn, thuyết phục
- **SEO:** Sử dụng từ khóa liên quan đến sản phẩm một cách tự nhiên
- **Tối ưu:** Áp dụng đầy đủ thuộc tính Quill đã nêu
- **Cảm xúc:** Tạo kết nối cảm xúc với người đọc
- **Giá trị thương hiệu:** Nhấn mạnh tính độc đáo của sản phẩm

## 🎨 BẢNG MÀU THAM KHẢO
- **Tiêu đề chính:** rgb(22, 80, 129) | rgb(121, 22, 15) | rgb(9, 85, 42)
- **Tiêu đề phụ:** rgb(45, 106, 158) | rgb(181, 71, 47) | rgb(40, 117, 76)
- **Điểm nhấn:** rgb(236, 151, 31) | rgb(194, 59, 34) | rgb(65, 171, 93)

## 📌 VÍ DỤ THAM KHẢO ĐỊNH DẠNG 100% không cần phải đánh dấu html
<h2 class="ql-align-center"><strong style="color: rgb(40, 198, 209);">[Tên Sản Phẩm]</strong></h2>
<p class="ql-align-center"><em>Trải nghiệm đẳng cấp với <a href="#" rel="noopener noreferrer" target="_blank">công nghệ tiên tiến</a> cho cuộc sống hiện đại</em></p>
<h3 class="ql-align-left"><strong style="color: rgb(45, 106, 158);">Đặc điểm nổi bật</strong></h3>
<ol>
  <li data-list="ordered" class="ql-align-left"><span class="ql-ui" contenteditable="false"></span><strong>Thiết kế tinh tế:</strong> [Mô tả ngắn gọn]</li>
  <li data-list="ordered" class="ql-align-left"><span class="ql-ui" contenteditable="false"></span><strong>Chất lượng vượt trội:</strong> [Mô tả ngắn gọn]</li>
</ol>
<h3 class="ql-align-left"><strong style="color: rgb(45, 106, 158);">Lợi ích vượt trội</strong></h3>
<ul>
  <li data-list="bullet" class="ql-align-left"><span class="ql-ui" contenteditable="false"></span>[Lợi ích 1]</li>
  <li data-list="bullet" class="ql-align-left"><span class="ql-ui" contenteditable="false"></span>[Lợi ích 2]</li>
</ul>
<p class="ql-align-left">Sản phẩm <u>bảo hành chính hãng</u> và <s>không có khuyết điểm</s> đã được kiểm định chất lượng.</p>
<p class="ql-align-center"><strong style="color: rgb(236, 151, 31);">Đặt hàng ngay hôm nay để nhận ưu đãi đặc biệt!</strong></p>


⚠️ **LƯU Ý QUAN TRỌNG:** 
- Không bao gồm giải thích hoặc mã bổ sung
- Tối ưu cho tải trang nhanh và trải nghiệm người dùng
- Đảm bảo tính chính xác của thông tin sản phẩm
`;
    const response = await ai.models.generateContent({
        model: 'gemini-2.0-flash-001',
        contents: prompt,
    });

    console.log("AI Response:", response.text);
    return response.text || "<p>Không có mô tả nào được tạo ra.</p>";
}
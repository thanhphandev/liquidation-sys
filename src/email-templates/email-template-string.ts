export const templateResetPassword = (url: string) => `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Đặt Lại Mật Khẩu</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap');
        
        body {
            font-family: 'Roboto', Arial, sans-serif;
            line-height: 1.6;
            color: #333333;
            margin: 0;
            padding: 0;
            background-color: #f7f7f7;
        }
        
        .container {
            max-width: 600px;
            margin: 20px auto;
            background-color: #ffffff;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
        }
        
        .header {
            text-align: center;
            padding: 25px 0;
            background: linear-gradient(135deg, #4285F4 0%, #34a0a4 100%);
        }
        
        .logo {
            max-height: 70px;
            padding: 5px;
            background-color: white;
            border-radius: 6px;
        }
        
        .content {
            padding: 30px 40px;
            color: #444;
        }
        
        h2 {
            color: #2b6cb0;
            margin-top: 0;
            font-weight: 600;
            font-size: 24px;
        }
        
        .button-container {
            text-align: center;
            margin: 30px 0;
        }
        
        .button {
            display: inline-block;
            padding: 14px 30px;
            background: linear-gradient(to right, #4285F4, #34a0a4);
            color: #fff !important;
            text-decoration: none;
            border-radius: 50px;
            font-weight: 500;
            font-size: 16px;
            letter-spacing: 0.5px;
            transition: transform 0.3s, box-shadow 0.3s;
            box-shadow: 0 4px 12px rgba(66, 133, 244, 0.3);
        }
        
        .button:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 16px rgba(66, 133, 244, 0.4);
        }
        
        .expiry {
            color: #e53e3e;
            font-weight: 500;
            text-align: center;
            padding: 10px;
            margin: 15px 0;
            background-color: #fff5f5;
            border-radius: 6px;
            border-left: 4px solid #e53e3e;
        }
        
        .footer {
            text-align: center;
            padding: 25px 20px;
            font-size: 13px;
            color: #6c757d;
            background-color: #f8f9fa;
            border-top: 1px solid #e9ecef;
        }
        
        .divider {
            height: 1px;
            background-color: #e9ecef;
            margin: 20px 0;
        }
        
        .contact-info {
            background-color: #f8f9fa;
            padding: 15px;
            border-radius: 6px;
            margin-top: 20px;
            font-size: 14px;
        }
        
        .social-links {
            margin: 15px 0;
        }
        
        .social-icon {
            display: inline-block;
            margin: 0 8px;
            width: 36px;
            height: 36px;
            background-color: #4285F4;
            border-radius: 50%;
            text-align: center;
            line-height: 36px;
        }
    
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <img src="https://www.thanhlylongxuyen.com/logo-banner.png" alt="Thanh Lý Long Xuyên" class="logo">
        </div>
        <div class="cont                                                                                                                                                                    ent">
            <h2>Đặt Lại Mật Khẩu Của Bạn</h2>
            <p>Xin chào quý khách,</p>
            <p>Chúng tôi đã nhận được yêu cầu đặt lại mật khẩu cho tài khoản của bạn tại Thanh Lý Long Xuyên. Để tiếp tục quy trình này và tạo mật khẩu mới, vui lòng nhấn vào nút bên dưới.</p>
            
            <div class="button-container">
                <a href="${url}" class="button">Đặt Lại Mật Khẩu Ngay</a>
            </div>
            
            <p class="expiry">⏰ Lưu ý: Liên kết này sẽ hết hạn sau 24 giờ kể từ khi gửi email.</p>
            
            <p>Nếu bạn không yêu cầu đặt lại mật khẩu, vui lòng bỏ qua email này hoặc liên hệ với đội ngũ hỗ trợ của chúng tôi để được trợ giúp.</p>
            
            <div class="divider"></div>
            
            <div class="contact-info">
                <p>Cần trợ giúp? Liên hệ chúng tôi:</p>
                <p>📧 Email: <a href="mailto:support@thanhlylongxuyen.com">support@thanhlylongxuyen.com</a><br>
                🌐 Website: <a href="https://thanhlylongxuyen.com">thanhlylongxuyen.com</a></p>
            </div>
            
            <p>Trân trọng,<br><strong>Đội ngũ Thanh Lý Long Xuyên</strong></p>
            
        </div>
        <div class="footer">
            <p>Email này được gửi tới bạn vì có người đã yêu cầu đặt lại mật khẩu cho tài khoản của bạn.</p>
            <p>Địa chỉ: 25 Cường Để, P.Bình Khánh, TP.Long Xuyên, An Giang</p>
        </div>
    </div>
</body>
</html>
`
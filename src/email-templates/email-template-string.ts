
export const templateResetPassword = (url: string) => `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reset Your Password</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333333;
            margin: 0;
            padding: 0;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }
        .header {
            text-align: center;
            padding: 20px 0;
            background-color: #f8f9fa;
        }
        .logo {
            max-height: 60px;
        }
        .content {
            padding: 20px;
        }
        .button {
            display: inline-block;
            padding: 12px 24px;
            background-color: #4285F4;
            color: #fff;
            text-decoration: none;
            border-radius: 4px;
            font-weight: bold;
            margin: 20px 0;
        }
        .footer {
            text-align: center;
            padding: 20px;
            font-size: 12px;
            color: #6c757d;
            border-top: 1px solid #e9ecef;
        }
        .expiry {
            color: #dc3545;
            font-weight: bold;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <img src="https://www.thanhlylongxuyen.com/logo.png" alt="Company Logo" class="logo">
        </div>
        <div class="content">
            <h2>Đặt lại mật khẩu</h2>
            <p>Xin chào,</p>
            <p>Chúng tôi nhận được yêu cầu đặt lại mật khẩu cho tài khoản của bạn. Nếu bạn không phải là người đưa ra yêu cầu, xin vui lòng bỏ qua email này</p>
            <p>Để đặt lại mật khẩu, nhấn vào nút bên dưới: </p>
            <div style="text-align: center;">
                <a href="${url}" class="button" style="color: white;">Đặt lại mật khẩu</a>
            </div>
            <p class="expiry">Liên kết này sẽ hết hạn trong 24 giờ<p>
            <p>Nếu có bất kì câu hỏi nào, xin liên hệ support@thanhlylongxuyen.com.</p>
            <p>Xin chân thành cảm ơn,<br>The Team at <a href="https://thanhlylongxuyen.com">thanhlylongxuyen</a></p>
        </div>
        <div class="footer">
            <p>This email was sent to you because someone requested a password reset for your account.</p>
            <p>© 2025 thanhlylongxuyen.com . All rights reserved.</p>
        </div>
    </div>
</body>
</html>
`

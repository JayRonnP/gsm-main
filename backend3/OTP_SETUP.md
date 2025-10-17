# OTP Authentication Setup Guide

## Overview
This system implements One-Time Password (OTP) authentication for Google login, providing an additional security layer.

## Features
- ✅ 6-digit OTP generation
- ✅ Email delivery of OTP codes
- ✅ 5-minute OTP expiration
- ✅ Resend OTP functionality with 60-second cooldown
- ✅ Session management after verification
- ✅ Beautiful modal UI for OTP entry

## How It Works

### User Flow
1. User enters their email address on the login page
2. User clicks "Continue with Google" button
3. System sends a 6-digit OTP to the user's email
4. User enters the OTP in the modal
5. System verifies OTP and logs user in

### Backend Components

#### `otp_handler.php`
Main OTP handler with two endpoints:

**1. Send OTP** (`action: 'send_otp'`)
- Validates email exists in database
- Generates random 6-digit code
- Stores OTP in database with 5-minute expiration
- Sends email to user

**2. Verify OTP** (`action: 'verify_otp'`)
- Validates OTP code
- Checks expiration time
- Creates user session
- Marks OTP as used

#### Database Table
```sql
CREATE TABLE otp_codes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    otp VARCHAR(6) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NOT NULL,
    verified BOOLEAN DEFAULT FALSE,
    INDEX idx_email (email),
    INDEX idx_expires (expires_at)
);
```

### Frontend Components

#### Login.jsx Updates
- Added OTP modal with modern UI
- Email validation before sending OTP
- 60-second resend cooldown timer
- Real-time OTP input validation
- Success/error message handling

## Development Mode

For development/testing, OTP codes are logged to the PHP error log and returned in the API response:

```javascript
// Check browser console for OTP
console.log('Development OTP:', response.data.data.otp_for_dev);
```

## Email Configuration

### Default (PHP mail())
The system uses PHP's built-in `mail()` function. For production, configure your server's mail settings.

### SMTP Configuration (Recommended for Production)
To use SMTP, update the `sendOTPEmail()` function in `otp_handler.php`:

```php
// Install PHPMailer: composer require phpmailer/phpmailer
use PHPMailer\PHPMailer\PHPMailer;

function sendOTPEmail($email, $otp, $userName = 'User') {
    $mail = new PHPMailer(true);
    
    // SMTP Configuration
    $mail->isSMTP();
    $mail->Host = 'smtp.gmail.com';
    $mail->SMTPAuth = true;
    $mail->Username = 'your-email@gmail.com';
    $mail->Password = 'your-app-password';
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port = 587;
    
    // Email content
    $mail->setFrom('noreply@goserve.ph', 'GoServePH');
    $mail->addAddress($email);
    $mail->Subject = 'Your GoServePH Login OTP';
    $mail->isHTML(true);
    $mail->Body = $htmlMessage;
    
    return $mail->send();
}
```

## Security Features

1. **Time-based Expiration**: OTPs expire after 5 minutes
2. **Single Use**: OTPs are marked as verified after use
3. **Email Validation**: Only registered emails can request OTPs
4. **Rate Limiting**: 60-second cooldown between resend requests
5. **Session Management**: Proper PHP session handling
6. **SQL Injection Protection**: Prepared statements used throughout

## Testing

### Test the OTP Flow
1. Start your PHP server (XAMPP/WAMP)
2. Navigate to the login page
3. Enter a registered email address
4. Click "Continue with Google"
5. Check browser console for OTP (development mode)
6. Enter OTP in the modal
7. Verify successful login

### Test Cases
- ✅ Valid OTP verification
- ✅ Expired OTP rejection
- ✅ Invalid OTP rejection
- ✅ Resend OTP functionality
- ✅ Email not found handling
- ✅ Session persistence after login

## Troubleshooting

### OTP Not Received
1. Check PHP error logs for OTP code (development mode)
2. Verify email exists in users table
3. Check server mail configuration
4. Verify SMTP credentials (if using SMTP)

### Database Errors
1. Ensure `otp_codes` table exists
2. Check MySQL connection in `config.php`
3. Verify database permissions

### Session Issues
1. Check `session_start()` is called
2. Verify CORS headers allow credentials
3. Ensure `withCredentials: true` in axios calls

## API Endpoints

### Send OTP
```javascript
POST /backend3/otp_handler.php
{
    "action": "send_otp",
    "email": "user@example.com"
}
```

### Verify OTP
```javascript
POST /backend3/otp_handler.php
{
    "action": "verify_otp",
    "email": "user@example.com",
    "otp": "123456"
}
```

## Future Enhancements
- SMS OTP delivery option
- Biometric authentication
- Multi-factor authentication (MFA)
- OTP attempt rate limiting
- Admin dashboard for OTP monitoring
- Custom OTP expiration times
- Internationalization for email templates

## Support
For issues or questions, contact the development team or check the system logs.

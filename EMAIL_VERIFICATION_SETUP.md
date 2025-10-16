# Email Verification Setup Guide

## ✅ **Issues Fixed:**

### 1. **Database Triggers Added**
- **`handle_new_user()`** - Creates profile when user registers (if email already confirmed)
- **`handle_email_confirmation()`** - Creates profile when user verifies email
- **Automatic triggers** on `auth.users` table for both INSERT and UPDATE events

### 2. **Frontend Improvements**
- **Registration flow** now properly handles email verification
- **Auth callback component** for handling verification redirects
- **Better error handling** and user feedback
- **Loading states** during authentication

### 3. **Email Verification Flow**
1. User registers → Gets verification email
2. User clicks link → Redirected to `/auth/callback`
3. Database trigger creates profile automatically
4. User is logged in and redirected to dashboard

## 🚀 **Setup Instructions:**

### Step 1: Run the Updated SQL
Execute the updated `supabase_setup.sql` in your Supabase dashboard.

### Step 2: Configure Supabase Auth Settings
In your Supabase dashboard:

1. Go to **Authentication > Settings**
2. Set **Site URL** to: `http://localhost:5173` (for development)
3. Add **Redirect URLs**:
   - `http://localhost:5173/auth/callback`
   - `https://yourdomain.com/auth/callback` (for production)

### Step 3: Configure Email Templates
In **Authentication > Email Templates**:

1. **Confirm signup** template should redirect to: `{{ .SiteURL }}/auth/callback?token_hash={{ .TokenHash }}&type=email`
2. **Reset password** template should redirect to: `{{ .SiteURL }}/auth/callback?token_hash={{ .TokenHash }}&type=recovery`

### Step 4: Test the Flow
1. Register a new user
2. Check email for verification link
3. Click the link
4. User should be automatically logged in and redirected to dashboard

## 🔧 **How It Works:**

### Database Triggers:
```sql
-- When user registers
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- When user verifies email
CREATE TRIGGER on_auth_user_updated
    AFTER UPDATE ON auth.users
    FOR EACH ROW EXECUTE FUNCTION handle_email_confirmation();
```

### Frontend Flow:
1. **Register.tsx** - Sends verification email
2. **AuthCallback.tsx** - Handles verification redirect
3. **App.tsx** - Manages auth state and profile loading
4. **Database triggers** - Automatically create profiles

## 🐛 **Troubleshooting:**

### Issue: Profile not created after verification
**Solution:** Check if triggers are properly created in database

### Issue: User not redirected after verification
**Solution:** Verify redirect URLs in Supabase auth settings

### Issue: Email not received
**Solution:** Check spam folder and email provider settings

## 📧 **Email Template Variables:**
- `{{ .SiteURL }}` - Your app URL
- `{{ .TokenHash }}` - Verification token
- `{{ .Email }}` - User's email
- `{{ .ConfirmationURL }}` - Full confirmation URL

## 🎯 **Next Steps:**
1. Test the complete flow
2. Customize email templates
3. Set up production redirect URLs
4. Configure email provider (if using custom SMTP)

Your HR system now has proper email verification! 🎉



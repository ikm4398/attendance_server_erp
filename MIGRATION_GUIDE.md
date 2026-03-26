# Migration to Token-Based Authentication

## Overview
This project has been updated to use Frappe's **Token-Based API Authentication** instead of password-based login. This is more secure and eliminates session management complexity.

## Changes Made

### 1. Authentication Method
- **Before**: Password-based login with cookie sessions (`/api/method/login`)
- **After**: Token-based authentication with Authorization header

### 2. Files Updated
- `ERP/login.js` - Core authentication logic
- `ERP/erpStatus.js` - ERP health check
- `ERP/fetchEmployee.js` - Employee data fetching
- `ERP/postData.js` - Attendance data posting
- `package.json` - Removed unnecessary dependencies
- `readme.md` - Updated environment variable documentation

### 3. Dependencies Removed
- `axios-cookiejar-support` - No longer needed
- `tough-cookie` - No longer needed

## Setup Instructions

### 1. Update Environment Variables
Replace your `.env` file with:

```env
# Server Configuration
IP_ADDRESS=0.0.0.0
PORT=5001

# Database Configuration
MONGO_URI=mongodb://127.0.0.1:27017/attendance_db

# ERP Configuration (NEW - Token-based)
API_KEY=your_frappe_api_key
API_SECRET=your_frappe_api_secret
API_URL=https://your-erp-instance.com
```

### 2. Generate Frappe API Credentials

1. Log in to your Frappe/ERPNext instance
2. Navigate to **User List** (Customize > User)
3. Click on your user
4. Go to the **Settings** tab (if available)
5. Expand **API Access** section
6. Click **Generate Keys**
7. Copy the **API Key** and **API Secret** to your `.env` file

### 3. Update Dependencies

```bash
npm install
```

This will clean up the old dependencies and use the updated `package.json`.

### 4. Test Connection

Run the server and check logs to confirm successful authentication:

```bash
npm run dev
```

You should see logs indicating successful ERP status checks and employee data fetching.

## Benefits of Token-Based Authentication

✅ **More Secure** - Credentials are not transmitted in every request  
✅ **No Session Expiry** - Tokens don't expire (except when revoked)  
✅ **Simpler Code** - No cookie jar management needed  
✅ **Better Audit Trail** - Can track which API key made changes  
✅ **Reduced Dependencies** - Fewer npm packages to maintain  

## Troubleshooting

### Error: "API_KEY and API_SECRET environment variables are required"
- Make sure your `.env` file has `API_KEY` and `API_SECRET` set
- Restart the server after updating `.env`

### 401 Unauthorized Errors
- Verify API Key and Secret are correct
- Ensure the user who generated the API credentials has appropriate permissions
- Check that `API_URL` doesn't have trailing slashes

### Import Errors
If you see errors about missing modules:
```bash
rm -rf node_modules package-lock.json
npm install
```

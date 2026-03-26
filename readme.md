## Environment Variables

Configure the following environment variables in a `.env` file:

```
# Server Configuration
IP_ADDRESS=0.0.0.0
PORT=5001

# Database Configuration
MONGO_URI=mongodb://username:password@127.0.0.1:27017/attendance_db?authSource=admin  or mongodb://127.0.0.1:27017/attendance_db

# ERP Configuration (Token-based API Authentication)
API_KEY=your_frappe_api_key
API_SECRET=your_frappe_api_secret
API_URL=erp_url
```

## Getting Frappe API Credentials

1. Go to the User list in your Frappe/ERPNext instance
2. Open your user
3. Navigate to the "Settings" tab
4. Expand the "API Access" section and click "Generate Keys"
5. Copy the generated `API Key` and `API Secret` to your `.env` file

# Mongodb Setup from mongodb install documentation

```
# Auto run Mongodb when boot
sudo systemctl enable mongod

```

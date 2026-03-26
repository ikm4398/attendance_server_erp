const axios = require("axios");
require("dotenv").config();

const API_KEY = process.env.API_KEY;
const API_SECRET = process.env.API_SECRET;
const API_URL = process.env.API_URL;

// Token-based authentication header generator
function getAuthHeader() {
  if (!API_KEY || !API_SECRET) {
    throw new Error("API_KEY and API_SECRET environment variables are required");
  }
  
  const token = `${API_KEY}:${API_SECRET}`;
  return `token ${token}`;
}

async function login() {
  // Token-based authentication doesn't require a login call
  // Just return the auth header that can be used in requests
  return {
    authHeader: getAuthHeader()
  };
}

module.exports = { login, getAuthHeader };

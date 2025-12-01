require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db"); 
const userRoutes = require("./routes")
const express = require("express");
const cors = require("cors");
require("dotenv").config(); 

const connectDB = require("./config/db"); 

const app = express();

// الاتصال بقاعدة البيانات
connectDB();

// 🌟 إعدادات CORS احترافية ومفتوحة لجميع روابط مشروعكِ لمنع أي حظر
const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:3005",
  "https://to-do-list-green-chi-38.vercel.app",
  "https://to-do-list-green-chi-38.vercel.app/"
];

app.use(cors({
  origin: function (origin, callback) {
    // السماح بالروابط المحددة أو أي طلب بدون origin (كطلبات الموبايل أو السيرفر نفسه)
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error("Bloqué par CORS - URL non autorisée"));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "x-auth-token", "token"],
  credentials: true
}));

// التعامل مع طلبات OPTIONS (Preflight Requests) التي يرسلها المتصفح تلقائياً
app.options("*", cors());

app.use(express.json()); 

// المسارات (Routes)
app.use("/api/auth", require("./routes/auth")); 
app.use("/api/tasks", require("./routes/task")); 

app.get("/", (req, res) => {
  res.send("السيرفر يعمل بكفاءة قصوى وقاعدة البيانات متصلة! 🚀");
});

// تشغيل السيرفر محلياً فقط
if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
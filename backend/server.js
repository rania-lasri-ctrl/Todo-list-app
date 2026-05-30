const express = require("express");
const cors = require("cors");
require("dotenv").config(); // حاسم لقراءة الـ MONGO_URI والـ JWT_SECRET

// 1. استيراد دالة الاتصال بقاعدة البيانات التي شاركتِها
const connectDB = require("./config/db"); // تأكدي من صحة المسار إلى ملف الاتصال

const app = express();

// 2. الاتصال بقاعدة البيانات قبل أي شيء
connectDB();

// 3. إعدادات الـ CORS والـ Middlewares (حاسمة جداً لمنع تعليق المتصفح)
app.use(cors({
  origin: ["http://localhost:3000", "https://to-do-list-green-chi-38.vercel.app/"], // الـ Frontend المسموح له بالاتصال
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization", "x-auth-token", "token"]
}));

app.use(express.json()); // لقراءة الـ req.body القادم من الـ Frontend

// 4. المسارات (Routes)
app.use("/api/auth", require("./routes/auth")); // ملف تسجيل الدخول والـ Register
app.use("/api/tasks", require("./routes/task")); // ملف المهام الذي أصلحناه سابقاً

// 5. مسار اختبار سريع للتأكد من عمل السيرفر على Vercel
app.get("/", (req, res) => {
  res.send("السيرفر يعمل بنجاح وقاعدة البيانات مستقرة! 🚀");
});

// 6. تشغيل السيرفر (متوافق مع البيئة المحلية و Vercel)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app; // مهم جداً لـ Vercel ليعامل السيرفر كـ Serverless Function
const express = require("express");
const cors = require("cors");
require("dotenv").config(); 

// 1. استيراد دالة الاتصال بقاعدة البيانات
const connectDB = require("./config/db"); 

const app = express();

// 2. الاتصال بقاعدة البيانات 
connectDB();

// 3. إعدادات الـ CORS والـ Middlewares (تم حذف السلاش الزائدة وتصحيحها)
app.use(cors({
  origin: [
    "http://localhost:3000", 
    "https://to-do-list-green-chi-38.vercel.app" // 🌟 تم تعديلها وحذف الـ / من الآخر
  ], 
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization", "x-auth-token", "token"]
}));

app.use(express.json()); 

// 4. المسارات (Routes)
app.use("/api/auth", require("./routes/auth")); 
app.use("/api/tasks", require("./routes/task")); 

// 5. مسار اختبار سريع
app.get("/", (req, res) => {
  res.send("السيرفر يعمل بنجاح وقاعدة البيانات مستقرة! 🚀");
});

// 6. تشغيل السيرفر (تعديل حاسم لـ Vercel)
// نجعله يستمع للمنفذ فقط إذا كنا نعمل محلياً، أما على Vercel فيتولى النظام تشغيله كسيرفر سحابي
if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

// تصدير الـ app لـ Vercel
module.exports = app;
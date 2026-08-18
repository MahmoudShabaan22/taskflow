# # ============================================
# # المرحلة 1: بناء تطبيق React (Build Stage)
# # ============================================
# FROM node:18-alpine AS build

# # الشرح:
# # AS build = بنسمي المرحلة دي "build" عشان نستخدمها بعدين
# # ده اسمه Multi-stage build (بناء متعدد المراحل)
# # الفكرة: نبني التطبيق في مرحلة، وننسخ النتيجة النهائية لمرحلة تانية أصغر

# WORKDIR /app
# COPY package*.json ./
# RUN npm install
# COPY . .

# # بناء التطبيق (React بيتحول لملفات HTML/CSS/JS عادية)
# RUN npm run build

# # الشرح:
# # npm run build = بيشغل سكربت "build" اللي في package.json
# # النتيجة: مجلد اسمه "build" فيه ملفات الـ production جاهزة

# # ============================================
# # المرحلة 2: تشغيل التطبيق (Production Stage)
# # ============================================
# FROM nginx:alpine

# # الشرح:
# # nginx:alpine = صورة Nginx خفيفة
# # مش محتاجين Node.js هنا لأن React خلاص اتبنى!
# # ده بيخلي حجم الحاوية النهائي صغير جداً (حوالي 25MB بدل 500MB!)

# # نسخ الملفات المبنيّة من مرحلة الـ build
# COPY --from=build /app/build /usr/share/nginx/html

# # الشرح:
# # --from=build = جيب الملفات من المرحلة اللي اسمها "build"
# # /app/build = مسار الملفات المبنيّة في مرحلة البناء
# # /usr/share/nginx/html = المسار الافتراضي اللي Nginx بيقرأ منه الملفات

# EXPOSE 80

# CMD ["nginx", "-g", "daemon off;"]

# # الشرح:
# # nginx = شغل سيرفر Nginx
# # -g "daemon off;" = قول لـ Nginx ما يشتغلش في الخلفية
# # ليه؟ عشان Docker يقدر يتابع العملية ومايوقفش الحاوية
# # لو Nginx اشتغل في الخلفية (daemon on)، Docker هيفكر إن العملية خلصت ويوقف الحاوية!





# FROM nginx:alpine

# RUN rm -rf /usr/share/nginx/html/*

# COPY public/ /usr/share/nginx/html/

# EXPOSE 80

# CMD ["nginx", "-g", "daemon off;"]



FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
# # ============================================
FROM nginx:alpine
RUN rm -rf /usr/share/nginx/html/*
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
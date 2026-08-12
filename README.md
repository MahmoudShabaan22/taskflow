# TaskFlow - نظام إدارة المهام

## التشغيل
docker-compose up --build

## الإيقاف
docker-compose down





# 🚀 TaskFlow - نظام إدارة المهام

تطبيق ويب متكامل لإدارة المهام اليومية مبني بـ React و Node.js و PostgreSQL.

## 🛠️ التقنيات المستخدمة
- **Frontend:** React
- **Backend:** Node.js + Express
- **Database:** PostgreSQL
- **Web Server:** Nginx
- **Containerization:** Docker + Docker Compose

## 📦 التشغيل

### المتطلبات
- Docker
- Docker Compose
- Git

### خطوات التشغيل

1. **Clone المشروع:**
\`\`\`bash
git clone https://github.com/yourusername/taskflow.git
cd taskflow
\`\`\`

2. **بناء الـ Frontend:**
\`\`\`bash
cd frontend
npm install
npm run build
cd ..
\`\`\`

3. **تشغيل المشروع:**
\`\`\`bash
docker-compose up -d
\`\`\`

4. **افتح المتصفح:**
- الموقع: http://localhost
- API: http://localhost:5000

## 📝 أوامر مفيدة

\`\`\`bash
# شغل كل الخدمات
docker-compose up -d

# وقف كل الخدمات
docker-compose down

# شوف اللوجز
docker-compose logs -f backend

# ادخل جوه حاوية
docker-compose exec backend sh

# ابني من جديد
docker-compose up -d --build
\`\`\`

## 🔄 سير العمل مع Git

\`\`\`bash
# أنشئ branch جديد
git checkout -b feature/new-feature

# اعمل commit
git add .
git commit -m "Added new feature"

# ارفع على GitHub
git push origin feature/new-feature

# ارجع للـ main branch
git checkout main
git merge feature/new-feature
\`\`\`
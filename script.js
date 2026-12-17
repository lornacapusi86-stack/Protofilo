// قائمة المشاريع (تقدر تعدل عليها أو تضيف مشاريع جديدة بسهولة من هنا)
const projects = [
  {
    title: "منصة تعليمية تفاعلية",
    description: "منصة لعرض الدروس التعليمية والاختبارات التفاعلية مع لوحة تحكم للمدرس لإضافة المحتوى.",
    tags: ["HTML", "CSS", "JavaScript", "Node.js"],
    link: "#"
  },
  {
    title: "نظام إدارة متكامل (موقع سيستم)",
    description: "تطبيق ويب لإدارة البيانات والعمليات اليومية بواجهة سريعة وسهلة الاستخدام.",
    tags: ["Node.js", "Express", "JavaScript"],
    link: "#"
  },
  {
    title: "موقع تعريفي لشركة تجارية",
    description: "موقع حديث متجاوب مع جميع الشاشات لعرض خدمات الشركة وتسهيل تواصل العملاء.",
    tags: ["HTML5", "CSS3", "Responsive"],
    link: "#"
  }
];

// عرض المشاريع في الصفحة تلقائياً
const container = document.getElementById("projects-container");

projects.forEach(project => {
  const card = document.createElement("div");
  card.className = "project-card";

  const tagsHTML = project.tags.map(tag => `<span class="tag">${tag}</span>`).join("");

  card.innerHTML = `
    <div>
      <h4>${project.title}</h4>
      <p>${project.description}</p>
      <div class="tags">${tagsHTML}</div>
    </div>
    <a href="${project.link}" class="btn secondary">معاينة المشروع</a>
  `;

  container.appendChild(card);
});

// التعامل مع نموذج التواصل
const contactForm = document.getElementById("contact-form");
const statusMsg = document.getElementById("form-status");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("sender-name").value;
  statusMsg.textContent = `شكراً لك يا ${name}! تم استلام رسالتك بنجاح وسأتواصل معك قريباً.`;
  contactForm.reset();
});
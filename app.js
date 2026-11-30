// 1. قاعدة البيانات (منتجاتك اللي بعتها)
const productsData = [
  // ألبان وبيض
  { id: 1, category: "dairy", title: "حليب جهينة كامل الدسم 1 لتر", price: 46, icon: "🥛" },
  { id: 2, category: "dairy", title: "حليب المراعي شوكولاتة 200 مل", price: 15.50, icon: "🍫" },
  { id: 3, category: "dairy", title: "زبادي جهينة طبيعي 105 جم", price: 8, icon: "🥣" },
  { id: 4, category: "dairy", title: "جبنة دومتي فيتا سادة 500 جم", price: 42, icon: "🧀" },
  { id: 5, category: "dairy", title: "جبنة مثلثات لافاش كيري 16 قطعة", price: 86, icon: "🔺" },
  { id: 6, category: "dairy", title: "زبدة طبيعية لورباك 200 جم", price: 145, icon: "🧈" },
  { id: 7, category: "dairy", title: "بيض أبيض مزارع (30 بيضة)", price: 155, icon: "🥚" },
  
  // بقالة جافة وحبوب
  { id: 8, category: "grocery", title: "أرز الضحى مصري فاخر 1 كجم", price: 36, icon: "🍚" },
  { id: 9, category: "grocery", title: "مكرونة الملكة سباجيتي 400 جم", price: 17, icon: "🍝" },
  { id: 10, category: "grocery", title: "إندومي نودلز دجاج 70 جم", price: 10, icon: "🍜" },
  { id: 11, category: "grocery", title: "عدس أصفر الضحى 500 جم", price: 38, icon: "🌾" },
  { id: 12, category: "grocery", title: "سكر أبيض ناعم الأسرة 1 كجم", price: 36, icon: "🍬" },
  { id: 13, category: "grocery", title: "زيت عباد الشمس كريستال 1.6 لتر", price: 140, icon: "🫗" },
  { id: 14, category: "grocery", title: "صلصة طماطم هاينز 300 جم", price: 28, icon: "🍅" },
  { id: 15, category: "grocery", title: "تونة صن شاين قطع 185 جم", price: 73, icon: "🐟" },
  { id: 16, category: "grocery", title: "عسل نحل برسيم امتنان 500 جم", price: 170, icon: "🍯" },
  { id: 17, category: "grocery", title: "شاي ليبتون ناعم 250 جم", price: 68, icon: "🍵" },
  { id: 18, category: "grocery", title: "نسكافيه كلاسيك 100 جم", price: 145, icon: "☕" },

  // لحوم ومجمدات
  { id: 19, category: "meat", title: "فرخة كاملة طازجة 1200 جم", price: 145, icon: "🍗" },
  { id: 20, category: "meat", title: "صدور دجاج فيليه طازجة 1 كجم", price: 235, icon: "🍖" },
  { id: 21, category: "meat", title: "شيش طاووق دجاج متبل 500 جم", price: 115, icon: "🥩" },
  { id: 22, category: "meat", title: "أجنحة دجاج طازجة 1 كجم", price: 95, icon: "🍗" },
  { id: 23, category: "meat", title: "بط كامل مجمد 2.5 كجم", price: 340, icon: "🦆" },

  // مستلزمات ومنظفات
  { id: 24, category: "care", title: "صابون سائل للأيدي", price: 45, icon: "🧴" },
  { id: 25, category: "care", title: "مناديل ورقية", price: 30, icon: "🧻" }
];

const categoriesData = [
  { id: "dairy", nameAr: "الألبان والبيض", nameEn: "Dairy & Eggs", icon: "🥛" },
  { id: "grocery", nameAr: "البقالة والزيوت", nameEn: "Groceries & Oils", icon: "🛒" },
  { id: "meat", nameAr: "اللحوم والدواجن", nameEn: "Meats & Poultry", icon: "🥩" },
  { id: "care", nameAr: "العناية والمنظفات", nameEn: "Personal Care", icon: "🧴" }
];

// 2. المتغيرات الأساسية
let cart = JSON.parse(localStorage.getItem('zad_cart')) || [];
let currentLang = localStorage.getItem('zad_lang') || 'ar';
let currentCategory = 'all';

// 3. عناصر الصفحة
const productsGrid = document.getElementById('products-grid');
const categoriesGrid = document.getElementById('categories-grid');
const searchInput = document.getElementById('search-input');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const cartBadge = document.getElementById('cart-badge');
const emptyCartMsg = document.getElementById('empty-cart-msg');
const cartSummary = document.getElementById('cart-summary');

// 4. تشغيل التطبيق
function init() {
  renderCategories();
  renderProducts();
  updateCartUI();
  applyLanguage();
  
  // استرجاع بيانات المستخدم
  document.getElementById('user-name').value = localStorage.getItem('zad_name') || '';
  document.getElementById('user-phone').value = localStorage.getItem('zad_phone') || '';
  document.getElementById('user-address').value = localStorage.getItem('zad_address') || '';
}

// 5. عرض الأقسام
function renderCategories() {
  categoriesGrid.innerHTML = '';
  categoriesData.forEach(cat => {
    const div = document.createElement('div');
    div.className = 'category-card';
    div.innerHTML = `<span class="category-icon">${cat.icon}</span>
                     <span>${currentLang === 'ar' ? cat.nameAr : cat.nameEn}</span>`;
    div.onclick = () => {
      currentCategory = cat.id;
      renderProducts();
      // Scroll to products
      document.querySelector('.products-grid').scrollIntoView({behavior: 'smooth'});
    };
    categoriesGrid.appendChild(div);
  });
}

// 6. عرض المنتجات (مع فلترة السيرش والقسم)
function renderProducts(searchQuery = "") {
  productsGrid.innerHTML = '';
  let filtered = productsData;
  
  if (currentCategory !== 'all') {
    filtered = filtered.filter(p => p.category === currentCategory);
  }
  if (searchQuery) {
    filtered = filtered.filter(p => p.title.includes(searchQuery));
  }

  if(filtered.length === 0) {
    productsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">لا توجد منتجات مطابقة</p>`;
    return;
  }

  filtered.forEach(prod => {
    const div = document.createElement('div');
    div.className = 'product-card';
    div.innerHTML = `
      <div class="product-img">${prod.icon}</div>
      <div>
        <div class="product-title">${prod.title}</div>
        <div class="product-price">${prod.price} EGP</div>
      </div>
      <button class="add-to-cart" onclick="addToCart(${prod.id})">إضافة للسلة 🛒</button>
    `;
    productsGrid.appendChild(div);
  });
}

// 7. السلة
window.addToCart = function(id) {
  const product = productsData.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  
  saveCart();
  updateCartUI();
  
  // تأثير بصري
  cartBadge.style.transform = 'scale(1.5)';
  setTimeout(() => cartBadge.style.transform = 'scale(1)', 200);
}

function updateCartUI() {
  localStorage.setItem('zad_cart', JSON.stringify(cart));
  let total = 0;
  let count = 0;
  cartItemsContainer.innerHTML = '';

  if (cart.length === 0) {
    emptyCartMsg.style.display = 'block';
    cartSummary.style.display = 'none';
  } else {
    emptyCartMsg.style.display = 'none';
    cartSummary.style.display = 'block';
    
    cart.forEach((item, index) => {
      total += item.price * item.qty;
      count += item.qty;
      
      const div = document.createElement('div');
      div.className = 'cart-item';
      div.innerHTML = `
        <div>
          <h4>${item.title}</h4>
          <p style="color: var(--primary-color); font-weight: bold;">${item.price} EGP</p>
        </div>
        <div style="display: flex; align-items: center; gap: 10px;">
          <button onclick="changeQty(${index}, -1)" class="icon-btn">-</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${index}, 1)" class="icon-btn">+</button>
        </div>
      `;
      cartItemsContainer.appendChild(div);
    });
  }
  
  cartTotalEl.innerText = `${total.toFixed(2)} EGP`;
  cartBadge.innerText = count;
}

window.changeQty = function(index, change) {
  cart[index].qty += change;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('zad_cart', JSON.stringify(cart));
}

// 8. سيرش فوري
searchInput.addEventListener('input', (e) => {
  renderProducts(e.target.value);
});

// 9. التنقل بين الصفحات
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.target).classList.add('active');
  };
});

// 10. واتساب (إتمام الطلب)
document.getElementById('checkout-btn').onclick = () => {
  const name = document.getElementById('user-name').value || "عميل";
  const phone = document.getElementById('user-phone').value || "غير مسجل";
  const address = document.getElementById('user-address').value || "غير مسجل";
  
  if(cart.length === 0) return;
  if(!document.getElementById('user-phone').value) {
    alert("برجاء إدخال رقم الموبايل والعنوان في صفحة 'حسابي' أولاً.");
    return;
  }

  let message = `*طلب جديد من هايبر ماركت زاد* 🛒\n\n`;
  message += `👤 *الاسم:* ${name}\n📞 *الموبايل:* ${phone}\n📍 *العنوان:* ${address}\n\n`;
  message += `*تفاصيل الطلب:*\n`;
  
  cart.forEach(item => {
    message += `- ${item.title} (عدد: ${item.qty}) = ${item.price * item.qty} EGP\n`;
  });
  
  message += `\n*الإجمالي:* ${cartTotalEl.innerText}`;
  
  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/201096348075?text=${encoded}`, '_blank');
};

// 11. حفظ الحساب
document.getElementById('save-profile').onclick = () => {
  localStorage.setItem('zad_name', document.getElementById('user-name').value);
  localStorage.setItem('zad_phone', document.getElementById('user-phone').value);
  localStorage.setItem('zad_address', document.getElementById('user-address').value);
  alert("تم حفظ بياناتك بنجاح ✅");
};

// 12. اللغة والوضع الليلي
const themeToggle = document.getElementById('theme-toggle');
const langToggle = document.getElementById('lang-toggle');

themeToggle.onclick = () => {
  document.body.classList.toggle('dark-mode');
  document.body.classList.toggle('light-mode');
  themeToggle.innerText = document.body.classList.contains('dark-mode') ? '🌙' : '☀️';
};

langToggle.onclick = () => {
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  localStorage.setItem('zad_lang', currentLang);
  applyLanguage();
  renderCategories(); // إعادة رسم الأقسام باللغة الجديدة
};

function applyLanguage() {
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  
  document.querySelectorAll('[data-ar]').forEach(el => {
    el.innerText = currentLang === 'ar' ? el.getAttribute('data-ar') : el.getAttribute('data-en');
  });
  
  langToggle.innerText = currentLang === 'ar' ? 'EN' : 'عربي';
}

// بدء التشغيل
init();

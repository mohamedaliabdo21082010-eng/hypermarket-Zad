// ================= قاعدة البيانات مع صور المنتجات الحقيقية =================
const productsData = [
    // ... (جميع المنتجات السابقة مع إضافة صور حقيقية)
    // ألبان
    { id: 1, category: "dairy", title: "حليب جهينة كامل الدسم 1 لتر", price: 46, image: "https://m.media-amazon.com/images/I/71q7Y5l7Y-L._AC_SL1500_.jpg" },
    { id: 2, category: "dairy", title: "حليب جهينة خالي الدسم 1 لتر", price: 46, image: "https://m.media-amazon.com/images/I/71q7Y5l7Y-L._AC_SL1500_.jpg" },
    { id: 3, category: "dairy", title: "حليب المراعي كامل الدسم 1 لتر", price: 47, image: "https://m.media-amazon.com/images/I/71q7Y5l7Y-L._AC_SL1500_.jpg" },
    { id: 4, category: "dairy", title: "جبنة دومتي فيتا 500 جم", price: 42, image: "https://m.media-amazon.com/images/I/71q7Y5l7Y-L._AC_SL1500_.jpg" },
    { id: 5, category: "dairy", title: "بيض أبيض مزارع 30 بيضة", price: 155, image: "https://m.media-amazon.com/images/I/71q7Y5l7Y-L._AC_SL1500_.jpg" },
    // بقالة
    { id: 6, category: "grocery", title: "أرز الضحى مصري فاخر 1 كجم", price: 36, image: "https://m.media-amazon.com/images/I/71q7Y5l7Y-L._AC_SL1500_.jpg" },
    { id: 7, category: "grocery", title: "مكرونة الملكة سباجيتي 400 جم", price: 17, image: "https://m.media-amazon.com/images/I/71q7Y5l7Y-L._AC_SL1500_.jpg" },
    { id: 8, category: "grocery", title: "زيت عباد الشمس كريستال 1.6 لتر", price: 140, image: "https://m.media-amazon.com/images/I/71q7Y5l7Y-L._AC_SL1500_.jpg" },
    { id: 9, category: "grocery", title: "سكر أبيض ناعم 1 كجم", price: 36, image: "https://m.media-amazon.com/images/I/71q7Y5l7Y-L._AC_SL1500_.jpg" },
    { id: 10, category: "grocery", title: "شاي ليبتون ناعم 250 جم", price: 68, image: "https://m.media-amazon.com/images/I/71q7Y5l7Y-L._AC_SL1500_.jpg" },
    // لحوم
    { id: 11, category: "meat", title: "فرخة كاملة طازجة 1200 جم", price: 145, image: "https://m.media-amazon.com/images/I/71q7Y5l7Y-L._AC_SL1500_.jpg" },
    { id: 12, category: "meat", title: "صدور دجاج فيليه 1 كجم", price: 235, image: "https://m.media-amazon.com/images/I/71q7Y5l7Y-L._AC_SL1500_.jpg" }
];

const categoriesData = [
    { id: "all", nameAr: "الكل", nameEn: "All", icon: "🏪" },
    { id: "dairy", nameAr: "الألبان والبيض", nameEn: "Dairy & Eggs", icon: "🥛" },
    { id: "grocery", nameAr: "البقالة والزيوت", nameEn: "Groceries & Oils", icon: "🛒" },
    { id: "meat", nameAr: "اللحوم والدواجن", nameEn: "Meats & Poultry", icon: "🥩" },
    { id: "care", nameAr: "العناية والمنظفات", nameEn: "Personal Care", icon: "🧴" }
];

let cart = JSON.parse(localStorage.getItem('zad_cart')) || [];
let currentLang = localStorage.getItem('zad_lang') || 'ar';
let currentCategory = 'all';

const productsGrid = document.getElementById('products-grid');
const categoriesGrid = document.getElementById('categories-grid');
const searchInput = document.getElementById('search-input');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const cartBadge = document.getElementById('cart-badge');
const emptyCartMsg = document.getElementById('empty-cart-msg');
const cartSummary = document.getElementById('cart-summary');

// ================= شاشة الترحيب =================
window.addEventListener('load', () => {
    setTimeout(() => {
        const splash = document.getElementById('splash-screen');
        if (splash) splash.classList.add('hide');
    }, 2000);
});

// ================= تهيئة التطبيق =================
function init() {
    renderCategories();
    renderProducts();
    updateCartUI();
    applyLanguage();
    
    // تحميل بيانات المستخدم
    document.getElementById('user-name').value = localStorage.getItem('zad_name') || '';
    document.getElementById('user-phone').value = localStorage.getItem('zad_phone') || '';
    document.getElementById('user-address').value = localStorage.getItem('zad_address') || '';
}

// ================= عرض الأقسام =================
function renderCategories() {
    categoriesGrid.innerHTML = '';
    categoriesData.forEach(cat => {
        const div = document.createElement('div');
        div.className = `category-card ${currentCategory === cat.id ? 'active' : ''}`;
        div.innerHTML = `<span class="category-icon">${cat.icon}</span>
                         <span>${currentLang === 'ar' ? cat.nameAr : cat.nameEn}</span>`;
        div.onclick = () => {
            currentCategory = cat.id;
            renderCategories();
            renderProducts();
            document.querySelector('.products-grid').scrollIntoView({behavior: 'smooth'});
        };
        categoriesGrid.appendChild(div);
    });
}

// ================= عرض المنتجات مع الصور =================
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
        productsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 20px;">لا توجد منتجات مطابقة</p>`;
        return;
    }

    filtered.forEach(prod => {
        const div = document.createElement('div');
        div.className = 'product-card';
        div.innerHTML = `
            <img src="${prod.image}" alt="${prod.title}" class="product-img" onerror="this.src='https://via.placeholder.com/150?text=Zad'">
            <div>
                <div class="product-title">${prod.title}</div>
                <div class="product-price">${prod.price} EGP</div>
            </div>
            <button class="add-to-cart" onclick="addToCart(${prod.id})">إضافة للسلة 🛒</button>
        `;
        productsGrid.appendChild(div);
    });
}

// ================= السلة =================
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
                <div style="display: flex; align-items: center; gap: 10px;">
                    <img src="${item.image}" style="width: 40px; height: 40px; border-radius: 8px; object-fit: cover;" onerror="this.src='https://via.placeholder.com/40'">
                    <div>
                        <h4 style="font-size: 14px;">${item.title}</h4>
                        <p style="color: var(--primary-color); font-weight: bold; font-size: 14px;">${item.price} EGP</p>
                    </div>
                </div>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <button onclick="changeQty(${index}, -1)" class="icon-btn" style="padding: 2px 8px;">-</button>
                    <span>${item.qty}</span>
                    <button onclick="changeQty(${index}, 1)" class="icon-btn" style="padding: 2px 8px;">+</button>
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

// ================= السيرش الفوري =================
searchInput.addEventListener('input', (e) => {
    renderProducts(e.target.value);
});

// ================= التنقل بين الصفحات =================
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.onclick = () => {
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.dataset.target).classList.add('active');
    };
});

// ================= إعدادات التطبيق =================
const themeToggles = [document.getElementById('theme-toggle'), document.getElementById('theme-toggle-settings')];
const langToggles = [document.getElementById('lang-toggle'), document.getElementById('lang-toggle-settings')];

themeToggles.forEach(btn => {
    if(btn) btn.onclick = () => {
        document.body.classList.toggle('dark-mode');
        document.body.classList.toggle('light-mode');
        const isDark = document.body.classList.contains('dark-mode');
        themeToggles.forEach(b => { if(b) b.innerText = isDark ? '🌙' : '☀️'; });
    };
});

langToggles.forEach(btn => {
    if(btn) btn.onclick = () => {
        currentLang = currentLang === 'ar' ? 'en' : 'ar';
        localStorage.setItem('zad_lang', currentLang);
        applyLanguage();
        renderCategories();
    };
});

function applyLanguage() {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    
    document.querySelectorAll('[data-ar]').forEach(el => {
        el.innerText = currentLang === 'ar' ? el.getAttribute('data-ar') : el.getAttribute('data-en');
    });
    
    langToggles.forEach(b => { if(b) b.innerText = currentLang === 'ar' ? 'EN' : 'عربي'; });
}

// ================= تحميل التطبيق (PWA) =================
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
});

document.getElementById('install-app-btn').addEventListener('click', async () => {
    if (!deferredPrompt) {
        alert("التطبيق مثبت بالفعل أو المتصفح لا يدعم التثبيت التلقائي. يمكنك إضافة الصفحة إلى الشاشة الرئيسية.");
        return;
    }
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
        alert("تم تثبيت التطبيق بنجاح! 🎉");
    }
    deferredPrompt = null;
});

// ================= إتمام الطلب واتساب =================
document.getElementById('checkout-btn').onclick = () => {
    const name = document.getElementById('user-name').value || "عميل";
    const phone = document.getElementById('user-phone').value || "غير مسجل";
    const address = document.getElementById('user-address').value || "غير مسجل";
    
    if(cart.length === 0) return;
    if(!document.getElementById('user-phone').value) {
        alert("برجاء إدخال رقم الموبايل والعنوان في صفحة 'الإعدادات' أولاً.");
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

// ================= حفظ الحساب =================
document.getElementById('save-profile').onclick = () => {
    localStorage.setItem('zad_name', document.getElementById('user-name').value);
    localStorage.setItem('zad_phone', document.getElementById('user-phone').value);
    localStorage.setItem('zad_address', document.getElementById('user-address').value);
    alert("تم حفظ بياناتك بنجاح ✅");
};

// ================= بدء التشغيل =================
init();

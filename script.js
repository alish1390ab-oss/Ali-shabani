const menuData = [
    { id: 1, name: "چیزبرگر مخصوص", category: "burger", price: 180000, weight: "250g", desc: "گوشت تازه گوساله، پنیر گودا، کاهو، خیارشور و سس مخصوص", image: "" },
    { id: 2, name: "دبل برگر", category: "burger", price: 225000, weight: "320g", desc: "دو لایه گوشت، پنیر، گوجه، کاهو و سس ویژه", image: "" },
    { id: 3, name: "قارچ برگر", category: "burger", price: 195000, weight: "280g", desc: "گوشت گوساله، قارچ تفت‌داده، پنیر و سس قارچ", image: "" },
    { id: 4, name: "چیکن برگر", category: "burger", price: 170000, weight: "230g", desc: "فیله مرغ سوخاری، کاهو، خیارشور و سس مخصوص", image: "" },
    { id: 5, name: "برگر دوبل بیکن", category: "burger", price: 245000, weight: "350g", desc: "گوشت دوبل، بیکن، پنیر چدار و سس دودی", image: "" },

    { id: 6, name: "پیتزا پپرونی", category: "pizza", price: 250000, weight: "600g", desc: "پپرونی تند، پنیر موزارلا و سس گوجه مخصوص", image: "" },
    { id: 7, name: "پیتزا استیک", category: "pizza", price: 320000, weight: "700g", desc: "فیله استیک، قارچ، فلفل دلمه و پنیر زیاد", image: "" },
    { id: 8, name: "پیتزا مخصوص", category: "pizza", price: 290000, weight: "650g", desc: "گوشت، قارچ، زیتون، فلفل دلمه و پنیر پیتزا", image: "" },
    { id: 9, name: "پیتزا سبزیجات", category: "pizza", price: 210000, weight: "580g", desc: "ترکیب سبزیجات تازه با پنیر موزارلا", image: "" },
    { id: 10, name: "پیتزا چهار پنیر", category: "pizza", price: 275000, weight: "620g", desc: "چهار نوع پنیر خوش‌طعم با سس خامه‌ای", image: "" },

    { id: 11, name: "فیله سوخاری", category: "fried", price: 185000, weight: "300g", desc: "فیله مرغ ترد با ادویه مخصوص و سس دیپ", image: "" },
    { id: 12, name: "چیکن استریپس", category: "fried", price: 165000, weight: "260g", desc: "استریپس مرغ طلایی با سیب‌زمینی و سس", image: "" },
    { id: 13, name: "بال سوخاری", category: "fried", price: 155000, weight: "250g", desc: "بال مرغ مزه‌دار شده و سوخاری ترد", image: "" },
    { id: 14, name: "ناگت مرغ", category: "fried", price: 145000, weight: "220g", desc: "ناگت‌های طلایی و خوشمزه برای همه سنین", image: "" },
    { id: 15, name: "پاپ کورن چیکن", category: "fried", price: 175000, weight: "240g", desc: "تکه‌های کوچک مرغ سوخاری با بافت عالی", image: "" },

    { id: 16, name: "نوشابه کولا", category: "drink", price: 25000, weight: "330ml", desc: "نوشابه گازدار خنک", image: "" },
    { id: 17, name: "آب معدنی", category: "drink", price: 15000, weight: "500ml", desc: "آب معدنی خنک و سالم", image: "" },
    { id: 18, name: "دوغ نعنا", category: "drink", price: 30000, weight: "500ml", desc: "دوغ محلی با طعم نعنا", image: "" },
    { id: 19, name: "دلستر", category: "drink", price: 35000, weight: "330ml", desc: "نوشیدنی مالت خنک", image: "" },
    { id: 20, name: "آب پرتقال", category: "drink", price: 45000, weight: "300ml", desc: "آب پرتقال طبیعی و تازه", image: "" }

    // برای ۵۰ آیتم، همین الگو رو ادامه بده
];

let currentFilter = "all";
let cart = JSON.parse(localStorage.getItem("qb_cart")) || [];

const pages = document.querySelectorAll(".page");
const navLinks = document.querySelectorAll(".nav-link");
const cartCountEl = document.getElementById("cartCount");
const menuGrid = document.getElementById("menuGrid");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const searchInput = document.getElementById("searchInput");
const filterBtns = document.querySelectorAll(".filter-btn");

function formatPrice(price) {
    return price.toLocaleString("fa-IR");
}

function saveCart() {
    localStorage.setItem("qb_cart", JSON.stringify(cart));
    updateCartUI();
}

function addToCart(id) {
    const item = menuData.find(i => i.id === id);
    if (!item) return;

    const existing = cart.find(i => i.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...item, qty: 1 });
    }

    saveCart();
    alert(`${item.name} به سبد خرید اضافه شد`);
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(id);
    } else {
        saveCart();
    }
}

function renderMenu(items) {
    if (!menuGrid) return;

    if (items.length === 0) {
        menuGrid.innerHTML = `<div class="empty-state">موردی پیدا نشد.</div>`;
        return;
    }

    menuGrid.innerHTML = items.map(item => `
    <div class="food-card">
      <div class="food-image"></div>
      <div class="food-body">
        <h3>${item.name}</h3>
        <div class="food-meta">
          <span>${item.weight}</span>
          <span>${item.category}</span>
        </div>
        <div class="food-price">${formatPrice(item.price)} تومان</div>
        <p class="food-desc">${item.desc}</p>
        <div class="food-actions">
          <button class="btn btn-primary" onclick="addToCart(${item.id})">افزودن</button>
        </div>
      </div>
    </div>
  `).join("");
}

function filterMenu() {
    const query = (searchInput?.value || "").trim().toLowerCase();

    let filtered = menuData.filter(item => {
        const matchText =
            item.name.toLowerCase().includes(query) ||
            item.desc.toLowerCase().includes(query);

        const matchCategory = currentFilter === "all" || item.category === currentFilter;

        return matchText && matchCategory;
    });

    renderMenu(filtered);
}

function updateCartUI() {
    if (!cartCountEl) return;

    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCountEl.textContent = count;

    if (!cartItems || !cartTotal) return;

    if (cart.length === 0) {
        cartItems.innerHTML = `<div class="empty-state">سبد خرید شما خالی است.</div>`;
        cartTotal.textContent = "0";
        return;
    }

    let total = 0;

    cartItems.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.qty;
        total += itemTotal;

        return `
      <div class="cart-item">
        <div>
          <h3>${item.name}</h3>
          <p>${formatPrice(item.price)} تومان × ${item.qty}</p>
          <p>جمع: ${formatPrice(itemTotal)} تومان</p>
        </div>

        <div class="food-actions">
          <button class="btn btn-secondary" onclick="changeQty(${item.id}, -1)">-</button>
          <button class="btn btn-secondary" onclick="changeQty(${item.id}, 1)">+</button>
          <button class="btn btn-primary" onclick="removeFromCart(${item.id})">حذف</button>
        </div>
      </div>
    `;
    }).join("");

    cartTotal.textContent = formatPrice(total);
}

function showPage(pageId) {
    pages.forEach(page => page.classList.remove("active"));
    document.getElementById(pageId).classList.add("active");

    navLinks.forEach(link => link.classList.remove("active"));
    const activeLink = document.querySelector(`.nav-link[data-page="${pageId}"]`);
    if (activeLink) activeLink.classList.add("active");
}

document.addEventListener("DOMContentLoaded", () => {
    renderMenu(menuData);
    updateCartUI();

    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            showPage(link.dataset.page);
        });
    });

    document.querySelectorAll("[data-goto]").forEach(btn => {
        btn.addEventListener("click", () => showPage(btn.dataset.goto));
    });

    searchInput?.addEventListener("input", filterMenu);

    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilter = btn.dataset.filter;
            filterMenu();
        });
    });

    const checkoutBtn = document.getElementById("checkoutBtn");
    checkoutBtn?.addEventListener("click", () => {
        if (cart.length === 0) {
            alert("سبد خرید خالی است.");
            return;
        }
        alert("سفارش شما با موفقیت ثبت شد!");
        cart = [];
        saveCart();
    });
});

// ==================== DATA MENU KEDAI MAKANAN TRADISIONAL ====================
const menuData = [
  {
    id: 1,
    name: "Nasi Liwet Komplit Ayam Suwir",
    category: "makanan-berat",
    price: 28000,
    desc: "Nasi gurih santan dengan ayam suwir kemangi, tahu bacem, dan sambal terasi.",
    image: "img/nasi liwet.jpeg",
    addons: [
      { label: "Telur Asin", extra: 5000 },
      { label: "Sambal Terasi Extra", extra: 3000 }
    ]
  },
  {
    id: 2,
    name: "Empal Gentong Daging Sapi",
    category: "makanan-berat",
    price: 35000,
    desc: "Potongan daging sapi empuk berkuah santan rempah kuning khas Cirebon.",
    image: "img/empal.jpeg",
    addons: [
      { label: "Nasi Putih Hangat", extra: 5000 },
      { label: "Sambal Cabai Kering Extra", extra: 3000 }
    ]
  },
  {
    id: 3,
    name: "Pepes Ikan Mas Kemangi",
    category: "makanan-berat",
    price: 32000,
    desc: "Ikan mas segar dikukus dalam daun pisang dengan bumbu kuning dan kemangi.",
    image: "img/ikan.jpeg",
    addons: [
      { label: "Nasi Putih Hangat", extra: 5000 },
      { label: "Sambal Terasi Extra", extra: 3000 }
    ]
  },
  {
    id: 4,
    name: "Gudeg Jogja Krecek Telur",
    category: "makanan-berat",
    price: 30000,
    desc: "Nangka muda masak gula aren lengkap dengan sambal goreng krecek dan telur.",
    image: "img/nasi gudeg.jpeg",
    addons: [
      { label: "Telur Pindang Extra", extra: 5000 },
      { label: "Sambal Krecek Extra", extra: 4000 }
    ]
  },
  {
    id: 5,
    name: "Klepon Gula Aren Pandan",
    category: "jajanan",
    price: 15000,
    desc: "Kue ketan pandan berisi gula aren cair hangat dengan taburan kelapa parut.",
    image: "img/klepon.jpeg",
    addons: []
  },
  {
    id: 6,
    name: "Serabi Solo Kuah Kinca",
    category: "jajanan",
    price: 18000,
    desc: "Serabi lembut santan panggang tradisional disajikan dengan kuah gula merah.",
    image: "img/serabi.jpeg",
    addons: []
  },
  {
    id: 7,
    name: "Wedang Uwuh Keraton",
    category: "minuman",
    price: 14000,
    desc: "Minuman hangat jahe bakar, kayu secang, cengkeh, kapulaga, dan gula batu.",
    image: "img/wedang.jpeg",
    hasSugarOption: true,
    addons: [
      { label: "Extra Ice (Sajikan Dingin)", extra: 2000 }
    ]
  },
  {
    id: 8,
    name: "Es Cendol Dawet Gula Aren",
    category: "minuman",
    price: 15000,
    desc: "Cendol tepung beras hijau dengan santan segar dan gula aren kental.",
    image: "img/cendol.jpeg",
    hasSugarOption: true,
    addons: [
      { label: "Extra Ice", extra: 2000 }
    ]
  },
  {
    id: 9,
    name: "Air Mineral",
    category: "minuman",
    price: 5000,
    desc: "Air mineral segar kemasan botol yang menyegarkan.",
    image: "img/air.jpeg",
    hasSugarOption: false,
    addons: [
      { label: "Extra Ice", extra: 2000 }
    ]
  },
  {
    id: 10,
    name: "Teh Manis",
    category: "minuman",
    price: 8000,
    desc: "Teh seduh pilihan beraroma melati yang segar dan nikmat.",
    image: "img/teh.jpeg",
    hasTempOption: true,
    hasSugarOption: true,
    addons: [
      { label: "Extra Ice", extra: 2000 }
    ]
  }
];

// ==================== STATE & LOCALSTORAGE ====================
let orderType = localStorage.getItem("wpr_order_type") || "Dine In";
let selectedCategory = "all";
let cart = JSON.parse(localStorage.getItem("wpr_cart")) || [];
let historyData = JSON.parse(localStorage.getItem("wpr_history")) || [];
let activeModalItem = null;
let modalQty = 1;
let queueCounter = historyData.length + 1;

function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

function saveState() {
  localStorage.setItem("wpr_cart", JSON.stringify(cart));
  localStorage.setItem("wpr_order_type", orderType);
  localStorage.setItem("wpr_history", JSON.stringify(historyData));
}

// ==================== BAHASA (SELECTION IF-ELSE) ====================
function setLanguage(lang) {
  const btnId = document.getElementById("btn-lang-id");
  const btnEn = document.getElementById("btn-lang-en");
  if (!btnId || !btnEn) return;

  if (lang === "id") {
    btnId.className = "px-3 py-1.5 rounded-lg text-xs font-extrabold bg-amber-400 text-[#450A0A]";
    btnEn.className = "px-3 py-1.5 rounded-lg text-xs font-extrabold bg-[#7F1D1D] text-amber-100 hover:bg-[#991B1B]";
    document.getElementById("txt-welcome-title").textContent = "Cita Rasa Tradisional Hangat & Praktis";
    document.getElementById("txt-welcome-sub").textContent = "Pilih cara pemesanan Anda untuk mulai memilih aneka hidangan khas Nusantara";
    document.getElementById("txt-dine-in").textContent = "Makan di Sini";
    document.getElementById("txt-take-away").textContent = "Bawa Pulang";
  } else {
    btnEn.className = "px-3 py-1.5 rounded-lg text-xs font-extrabold bg-amber-400 text-[#450A0A]";
    btnId.className = "px-3 py-1.5 rounded-lg text-xs font-extrabold bg-[#7F1D1D] text-amber-100 hover:bg-[#991B1B]";
    document.getElementById("txt-welcome-title").textContent = "Warm Traditional Flavors Made Easy";
    document.getElementById("txt-welcome-sub").textContent = "Choose your dining option to explore authentic Indonesian dishes";
    document.getElementById("txt-dine-in").textContent = "Dine In";
    document.getElementById("txt-take-away").textContent = "Take Away";
  }
}

function startOrder(type) {
  orderType = type;
  saveState();
  window.location.href = "menu.html";
}

// ==================== RENDER KATALOG MENU (LOOPING & SELECTION) ====================
function renderMenuGrid() {
  const grid = document.getElementById("menu-grid");
  if (!grid) return;

  const searchEl = document.getElementById("search-input");
  const keyword = searchEl ? searchEl.value.toLowerCase().trim() : "";

  const filtered = menuData.filter((item) => {
    const matchCat = selectedCategory === "all" || item.category === selectedCategory;
    const matchKey = item.name.toLowerCase().includes(keyword) || item.desc.toLowerCase().includes(keyword);
    return matchCat && matchKey;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full text-center py-14 text-stone-400">
        <p class="text-lg font-bold">Menu tidak ditemukan</p>
        <p class="text-sm">Coba kata kunci atau kategori lain</p>
      </div>
    `;
    return;
  }

  let html = "";
  filtered.forEach((item) => {
    html += `
      <div onclick="openCustomModal(${item.id})" class="bg-[#FFFDF9] rounded-3xl shadow-sm hover:shadow-xl border border-amber-900/15 overflow-hidden cursor-pointer transition transform hover:-translate-y-1 flex flex-col justify-between">
        <div>
          <div class="h-44 bg-stone-200 overflow-hidden">
            <img
              src="${item.image}"
              alt="${item.name}"
              onerror="this.src='https://placehold.co/400x300/FAF6F0/7F1D1D?text=${encodeURIComponent(item.name)}'"
              class="w-full h-full object-cover"
            />
          </div>
          <div class="p-4">
            <h3 class="font-extrabold text-[#2C1410] text-base">${item.name}</h3>
            <p class="text-xs text-stone-500 mt-1 line-clamp-2">${item.desc}</p>
          </div>
        </div>
        <div class="px-4 pb-4 flex items-center justify-between">
          <span class="font-black text-[#8B1E1E] text-base">${formatRupiah(item.price)}</span>
          <span class="w-8 h-8 rounded-full bg-amber-400 text-[#450A0A] font-black flex items-center justify-center text-lg shadow-xs">+</span>
        </div>
      </div>
    `;
  });

  grid.innerHTML = html;
}

// ==================== MODAL KUSTOMISASI DINAMIS PER MENU ====================
function openCustomModal(itemId) {
  activeModalItem = menuData.find((m) => m.id === itemId);
  if (!activeModalItem) return;

  modalQty = 1;
  document.getElementById("modal-qty").textContent = modalQty;
  document.getElementById("modal-title").textContent = activeModalItem.name;
  document.getElementById("modal-desc").textContent = activeModalItem.desc;
  document.getElementById("modal-base-price").textContent = formatRupiah(activeModalItem.price);

  const modalImg = document.getElementById("modal-img");
  modalImg.src = activeModalItem.image;
  modalImg.onerror = function () {
    this.src = `https://placehold.co/600x400/FAF6F0/7F1D1D?text=${encodeURIComponent(activeModalItem.name)}`;
  };

  const radioStd = document.getElementById("radio-size-std");
  const radioLrg = document.getElementById("radio-size-lrg");
  const labelStd = document.getElementById("label-size-std");
  const labelLrg = document.getElementById("label-size-lrg");
  const extraLrg = document.getElementById("extra-size-lrg");
  const sizeTitle = document.getElementById("modal-size-label");

  if (activeModalItem.category === "minuman") {
    sizeTitle.textContent = "Pilih Ukuran:";
    radioStd.value = "Regular";
    labelStd.textContent = "Regular";
    radioLrg.value = "Large";
    radioLrg.dataset.extra = "4000";
    labelLrg.textContent = "Large";
    extraLrg.textContent = "+ Rp 4.000";
  } else if (activeModalItem.category === "jajanan") {
    sizeTitle.textContent = "Pilih Porsi Cemilan:";
    radioStd.value = "1 Porsi";
    labelStd.textContent = "1 Porsi";
    radioLrg.value = "Porsi Double";
    radioLrg.dataset.extra = "10000";
    labelLrg.textContent = "Porsi Double";
    extraLrg.textContent = "+ Rp 10.000";
  } else {
    sizeTitle.textContent = "Pilih Porsi:";
    radioStd.value = "Porsi Standar";
    labelStd.textContent = "Porsi Standar";
    radioLrg.value = "Porsi Jumbo";
    radioLrg.dataset.extra = "8000";
    labelLrg.textContent = "Porsi Jumbo";
    extraLrg.textContent = "+ Rp 8.000";
  }
  radioStd.checked = true;

  // Tampilkan pilihan Ice / Hot khusus untuk Teh Manis
  const tempSection = document.getElementById("temp-section");
  if (tempSection) {
    if (activeModalItem.hasTempOption) {
      tempSection.classList.remove("hidden");
      document.querySelector('input[name="temp"][value="Ice (Dingin)"]').checked = true;
    } else {
      tempSection.classList.add("hidden");
    }
  }

  // Tampilkan pilihan gula (Normal / Less Sugar)
  const sugarSection = document.getElementById("sugar-section");
  if (sugarSection) {
    if (activeModalItem.hasSugarOption) {
      sugarSection.classList.remove("hidden");
      document.querySelector('input[name="sugar"][value="Normal Sugar"]').checked = true;
    } else {
      sugarSection.classList.add("hidden");
    }
  }

  const addonsSection = document.getElementById("addons-section");
  const addonsContainer = document.getElementById("addons-container");

  if (activeModalItem.addons && activeModalItem.addons.length > 0) {
    addonsSection.classList.remove("hidden");
    addonsContainer.innerHTML = activeModalItem.addons
      .map(
        (addon) => `
        <label class="flex items-center justify-between p-3 border border-stone-200 rounded-xl cursor-pointer hover:bg-amber-50/60 bg-white">
          <div class="flex items-center gap-2.5">
            <input type="checkbox" value="${addon.label}" data-extra="${addon.extra}" onchange="updateModalPrice()" class="addon-check w-4 h-4 accent-[#8B1E1E]" />
            <span class="text-sm font-medium text-[#2C1410]">${addon.label}</span>
          </div>
          <span class="text-xs font-bold text-[#8B1E1E]">+ ${formatRupiah(addon.extra)}</span>
        </label>
      `
      )
      .join("");
  } else {
    addonsSection.classList.add("hidden");
    addonsContainer.innerHTML = "";
  }

  const itemNoteInput = document.getElementById("item-note-input");
  if (itemNoteInput) itemNoteInput.value = "";

  updateModalPrice();
  document.getElementById("custom-modal").classList.remove("hidden");
}

function closeCustomModal() {
  const modal = document.getElementById("custom-modal");
  if (modal) modal.classList.add("hidden");
}

function changeModalQty(delta) {
  modalQty = Math.max(1, modalQty + delta);
  document.getElementById("modal-qty").textContent = modalQty;
  updateModalPrice();
}

function updateModalPrice() {
  if (!activeModalItem) return;
  const sizeInput = document.querySelector('input[name="size"]:checked');
  const sizeExtra = Number(sizeInput.dataset.extra || 0);

  let addonsExtra = 0;
  document.querySelectorAll(".addon-check:checked").forEach((cb) => {
    addonsExtra += Number(cb.dataset.extra || 0);
  });

  const unitTotal = activeModalItem.price + sizeExtra + addonsExtra;
  document.getElementById("modal-total-btn").textContent = formatRupiah(unitTotal * modalQty);
}

function confirmAddToCart() {
  if (!activeModalItem) return;

  const sizeInput = document.querySelector('input[name="size"]:checked');
  const sizeLabel = sizeInput.value;
  const sizeExtra = Number(sizeInput.dataset.extra || 0);

  const selectedAddons = [];
  if (activeModalItem.hasTempOption) {
    const tempChoice = document.querySelector('input[name="temp"]:checked')?.value;
    if (tempChoice) selectedAddons.push(tempChoice);
  }

  if (activeModalItem.hasSugarOption) {
    const sugarChoice = document.querySelector('input[name="sugar"]:checked')?.value;
    if (sugarChoice) selectedAddons.push(sugarChoice);
  }

  let addonsExtra = 0;
  document.querySelectorAll(".addon-check:checked").forEach((cb) => {
    selectedAddons.push(cb.value);
    addonsExtra += Number(cb.dataset.extra || 0);
  });

  const itemNote = document.getElementById("item-note-input")?.value.trim() || "";
  const unitPrice = activeModalItem.price + sizeExtra + addonsExtra;
  const variantKey = `${activeModalItem.id}-${sizeLabel}-${selectedAddons.join(",")}-${itemNote}`;

  const existing = cart.find((c) => c.key === variantKey);
  if (existing) {
    existing.qty += modalQty;
  } else {
    cart.push({
      key: variantKey,
      name: activeModalItem.name,
      image: activeModalItem.image,
      size: sizeLabel,
      addons: selectedAddons,
      note: itemNote,
      unitPrice: unitPrice,
      qty: modalQty
    });
  }

  saveState();
  updateCartBar();
  closeCustomModal();
}

// ==================== KERANJANG & CHECKOUT ====================
function updateCartBar() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);

  const badge = document.getElementById("cart-badge");
  if (badge) badge.textContent = totalQty;

  const totalBar = document.getElementById("cart-total-bar");
  if (totalBar) totalBar.textContent = formatRupiah(subtotal);

  const viewBtn = document.getElementById("btn-view-order");
  if (viewBtn) viewBtn.disabled = totalQty === 0;
}

function openCheckoutModal() {
  const typeLabel = document.getElementById("checkout-order-type");
  if (typeLabel) typeLabel.textContent = `Tipe Pesanan: ${orderType}`;
  renderCartItems();
  document.getElementById("checkout-modal").classList.remove("hidden");
}

function closeCheckoutModal() {
  const modal = document.getElementById("checkout-modal");
  if (modal) modal.classList.add("hidden");
}

function renderCartItems() {
  const list = document.getElementById("cart-items-list");
  if (!list) return;

  if (cart.length === 0) {
    closeCheckoutModal();
    return;
  }

  list.innerHTML = cart
    .map(
      (item, index) => `
      <div class="flex items-center gap-3 bg-[#FAF6F0] p-3 rounded-2xl border border-amber-900/15">
        <img
          src="${item.image}"
          alt="${item.name}"
          onerror="this.src='https://placehold.co/100x100/FAF6F0/7F1D1D?text=Menu'"
          class="w-14 h-14 rounded-xl object-cover shrink-0 bg-white"
        />
        <div class="flex-1 min-w-0">
          <h4 class="font-bold text-sm text-[#2C1410] truncate">${item.name}</h4>
          <p class="text-xs text-stone-600">
            ${item.size}${item.addons.length ? " • " + item.addons.join(", ") : ""}
          </p>
          ${item.note ? `<p class="text-[11px] text-[#8B1E1E] italic mt-0.5">Catatan: "${item.note}"</p>` : ""}
          <p class="text-sm font-black text-[#8B1E1E] mt-0.5">${formatRupiah(item.unitPrice * item.qty)}</p>
        </div>
        <div class="flex items-center gap-2">
          <button type="button" onclick="updateCartItemQty(${index}, -1)" class="w-7 h-7 rounded-lg bg-white border border-stone-300 font-bold">-</button>
          <span class="text-sm font-black w-5 text-center">${item.qty}</span>
          <button type="button" onclick="updateCartItemQty(${index}, 1)" class="w-7 h-7 rounded-lg bg-white border border-stone-300 font-bold">+</button>
        </div>
      </div>
    `
    )
    .join("");

  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const tax = Math.round(subtotal * 0.1);
  const grandTotal = subtotal + tax;

  document.getElementById("summary-subtotal").textContent = formatRupiah(subtotal);
  document.getElementById("summary-tax").textContent = formatRupiah(tax);
  document.getElementById("summary-grand-total").textContent = formatRupiah(grandTotal);
}

function updateCartItemQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveState();
  updateCartBar();
  renderCartItems();
}

// ==================== VALIDASI FORM & PROSES PEMBAYARAN ====================
function processOrderForm(event) {
  event.preventDefault();

  const namaInput = document.getElementById("customer-name");
  const contactInput = document.getElementById("customer-contact");
  const noteInput = document.getElementById("order-note");
  const errName = document.getElementById("err-name");
  const errContact = document.getElementById("err-contact");

  errName.textContent = "";
  errContact.textContent = "";

  const nama = namaInput.value.trim();
  const kontak = contactInput.value.trim();
  const catatan = noteInput ? noteInput.value.trim() : "";

  let isValid = true;

  if (nama.length < 3) {
    errName.textContent = "Nama pemesan wajib diisi minimal 3 karakter.";
    isValid = false;
  }

  if (kontak.length < 2) {
    errContact.textContent = "Nomor meja atau nomor WhatsApp wajib diisi.";
    isValid = false;
  }

  if (!isValid) return;

  const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const tax = Math.round(subtotal * 0.1);
  const grandTotal = subtotal + tax;
  const formattedQueue = "A-" + String(queueCounter).padStart(2, "0");
  queueCounter++;

  const newOrder = {
    queue: formattedQueue,
    time: new Date().toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" }),
    customerName: nama,
    contact: kontak,
    note: catatan || "-",
    orderType: orderType,
    paymentMethod: paymentMethod,
    items: [...cart],
    total: grandTotal
  };

  historyData.unshift(newOrder);
  saveState();

  document.getElementById("queue-number").textContent = formattedQueue;
  document.getElementById("receipt-meta").textContent = `${nama} • ${orderType} • ${paymentMethod}`;
  document.getElementById("receipt-total").textContent = formatRupiah(grandTotal);
  document.getElementById("receipt-items").innerHTML = cart
    .map(
      (item) => `
      <div class="flex justify-between gap-2">
        <div>
          <span class="font-bold">${item.qty}x ${item.name}</span>
          <span class="text-stone-500 block">(${item.size}${item.addons.length ? ", " + item.addons.join(", ") : ""})</span>
          ${item.note ? `<span class="text-[#8B1E1E] italic block">Req: ${item.note}</span>` : ""}
        </div>
        <span class="font-bold shrink-0">${formatRupiah(item.unitPrice * item.qty)}</span>
      </div>
    `
    )
    .join("");

  closeCheckoutModal();
  document.getElementById("receipt-screen").classList.remove("hidden");
  document.getElementById("order-form").reset();
}

function finishAndReset() {
  cart = [];
  saveState();
  updateCartBar();
  document.getElementById("receipt-screen").classList.add("hidden");
}

// ==================== RENDER RIWAYAT DI RIWAYAT.HTML ====================
function renderHistoryPage() {
  const historyList = document.getElementById("history-list");
  if (!historyList) return;

  if (historyData.length === 0) {
    historyList.innerHTML = `
      <div class="col-span-full bg-[#FFFDF9] border border-amber-900/15 rounded-3xl p-6 text-center">
        <p class="font-bold text-[#2C1410] mb-2">Belum ada riwayat pesanan</p>
        <a href="menu.html" class="inline-block bg-[#7F1D1D] text-amber-100 font-bold px-5 py-2.5 rounded-xl text-sm">Pesan Menu Sekarang</a>
      </div>
    `;
    return;
  }

  historyList.innerHTML = historyData
    .map((trx) => {
      const itemsHtml = trx.items
        .map(
          (i) =>
            `<li>${i.qty}x ${i.name} (${i.size}${i.addons && i.addons.length ? ", " + i.addons.join(", ") : ""}) — <strong>${formatRupiah(i.unitPrice * i.qty)}</strong>${i.note ? `<br><span class="text-[#8B1E1E] italic">Req: ${i.note}</span>` : ""}</li>`
        )
        .join("");

      return `
        <article class="bg-[#FFFDF9] border border-amber-900/15 rounded-3xl p-5 shadow-sm flex flex-col justify-between gap-3">
          <div>
            <div class="flex justify-between items-center mb-2">
              <span class="font-black text-[#7F1D1D] text-lg">Antrean ${trx.queue}</span>
              <span class="text-xs bg-amber-100 text-[#450A0A] border border-amber-300 font-bold px-3 py-1 rounded-full">${trx.paymentMethod}</span>
            </div>
            <p class="text-xs text-stone-500 mb-2">${trx.time} • ${trx.orderType} (${trx.contact})</p>
            <p class="text-sm font-bold text-[#2C1410] mb-2">Pemesan: ${trx.customerName}</p>
            <ul class="text-xs text-stone-700 space-y-1 list-disc pl-4 mb-2">${itemsHtml}</ul>
            <p class="text-xs text-stone-500">Catatan Tambahan: ${trx.note}</p>
          </div>
          <div class="pt-3 border-t border-amber-900/15 flex justify-between items-center font-black">
            <span class="text-sm text-stone-600">Total</span>
            <span class="text-base text-[#8B1E1E]">${formatRupiah(trx.total)}</span>
          </div>
        </article>
      `;
    })
    .join("");
}

// ==================== EVENT LISTENER & JQUERY ====================
document.addEventListener("DOMContentLoaded", () => {
  updateCartBar();
  renderMenuGrid();
  renderHistoryPage();

  const badgeType = document.getElementById("badge-order-type");
  if (badgeType) badgeType.textContent = orderType;

  document.getElementById("btn-lang-id")?.addEventListener("click", () => setLanguage("id"));
  document.getElementById("btn-lang-en")?.addEventListener("click", () => setLanguage("en"));
  document.getElementById("btn-dine-in")?.addEventListener("click", () => startOrder("Dine In"));
  document.getElementById("btn-take-away")?.addEventListener("click", () => startOrder("Take Away"));

  document.getElementById("search-input")?.addEventListener("input", renderMenuGrid);
  document.getElementById("btn-view-order")?.addEventListener("click", openCheckoutModal);
  document.getElementById("close-custom-modal")?.addEventListener("click", closeCustomModal);
  document.getElementById("close-checkout-modal")?.addEventListener("click", closeCheckoutModal);
  document.getElementById("modal-qty-minus")?.addEventListener("click", () => changeModalQty(-1));
  document.getElementById("modal-qty-plus")?.addEventListener("click", () => changeModalQty(1));
  document.getElementById("confirm-add-cart")?.addEventListener("click", confirmAddToCart);
  document.getElementById("btn-finish-order")?.addEventListener("click", finishAndReset);
  document.getElementById("order-form")?.addEventListener("submit", processOrderForm);

  document.querySelectorAll(".size-radio").forEach((el) => {
    el.addEventListener("change", updateModalPrice);
  });

  document.getElementById("clear-history-btn")?.addEventListener("click", () => {
    historyData = [];
    saveState();
    renderHistoryPage();
  });
});

// Fitur jQuery (Filter Kategori Animasi & Toggle Catatan)
$(document).ready(function () {
  $(".cat-btn").on("click", function () {
    $(".cat-btn").removeClass("active-cat");
    $(this).addClass("active-cat");
    selectedCategory = $(this).data("cat");

    $("#menu-grid").fadeOut(120, function () {
      renderMenuGrid();
      $(this).fadeIn(160);
    });
  });

  $("#toggle-note-btn").on("click", function () {
    $("#note-box").slideToggle(180);
  });
});
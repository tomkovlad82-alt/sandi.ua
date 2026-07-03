const ADMIN_CODE = '345868gr';

const categories = [
  'Рушники бані та лицеві',
  'Рушники кухонні та серветки',
  'Покривала',
  'Пледи',
  'Махрові простирадла',
  'Дитячі товари',
  'Постільна білизна',
  'Зимова постільна білизна',
  'Літня постільна білизна',
  'Коврик',
  'Іграшки з пледами',
  'Ковдри',
  'Подушки',
  'Декоративні наволочки',
  'Рушники для сауни',
  'Набори для сауни',
  'Коробки для подарунків',
  'Носові хустини',
  'Новий рік'
];

const colorOptions = ['Молочний', 'Лаванда', 'Золото', 'Пудра', 'Сірий'];
const sizeOptions = ['S', 'M', 'L', 'XL'];
const beddingSizes = ['Полуторний', 'Двоспальний', 'Євро', 'Сімейний', 'Дитячий'];
const customSizeLabel = 'Написати свої розміри';
const productLevels = [
  { label: 'Класичний', priceAdd: 0 },
  { label: 'Мʼякий', priceAdd: 120 },
  { label: 'Преміум', priceAdd: 260 },
  { label: 'Подарунковий', priceAdd: 390 }
];

const basePrices = {
  'Рушники бані та лицеві': 280,
  'Рушники кухонні та серветки': 160,
  'Покривала': 950,
  'Пледи': 720,
  'Махрові простирадла': 680,
  'Дитячі товари': 420,
  'Постільна білизна': 1250,
  'Зимова постільна білизна': 1450,
  'Літня постільна білизна': 980,
  'Коврик': 360,
  'Іграшки з пледами': 640,
  'Ковдри': 1180,
  'Подушки': 390,
  'Декоративні наволочки': 240,
  'Рушники для сауни': 430,
  'Набори для сауни': 890,
  'Коробки для подарунків': 130,
  'Носові хустини': 80,
  'Новий рік': 520
};

const state = {
  category: 'all',
  search: '',
  sort: 'default',
  cart: load('sandiCart', []),
  wishlist: load('sandiWishlist', []),
  orders: load('sandiOrders', []),
  customer: load('sandiCustomer', null),
  customProducts: load('sandiCustomProducts', []),
  productDraft: null,
  productColors: [],
  admin: sessionStorage.getItem('sandiAdmin') === 'true'
};

let products = buildProducts();

const els = {
  categoryList: document.getElementById('categoryList'),
  catalogGrid: document.getElementById('catalogGrid'),
  catalogTitle: document.getElementById('catalogTitle'),
  searchForm: document.getElementById('searchForm'),
  searchInput: document.getElementById('searchInput'),
  sortSelect: document.getElementById('sortSelect'),
  sidebar: document.getElementById('sidebar'),
  cartDrawer: document.getElementById('cartDrawer'),
  wishlistDrawer: document.getElementById('wishlistDrawer'),
  cartItems: document.getElementById('cartItems'),
  wishlistItems: document.getElementById('wishlistItems'),
  cartCount: document.getElementById('cartCount'),
  wishCount: document.getElementById('wishCount'),
  cartTotal: document.getElementById('cartTotal'),
  checkoutForm: document.getElementById('checkoutForm'),
  customerAuthBtn: document.getElementById('customerAuthBtn'),
  checkoutLoginBtn: document.getElementById('checkoutLoginBtn'),
  checkoutAccountName: document.getElementById('checkoutAccountName'),
  customerAuthModal: document.getElementById('customerAuthModal'),
  customerAuthForm: document.getElementById('customerAuthForm'),
  customerEmail: document.getElementById('customerEmail'),
  loginModal: document.getElementById('loginModal'),
  loginForm: document.getElementById('loginForm'),
  adminCode: document.getElementById('adminCode'),
  adminRoom: document.getElementById('adminRoom'),
  adminOrders: document.getElementById('adminOrders'),
  adminProducts: document.getElementById('adminProducts'),
  adminSearch: document.getElementById('adminSearch'),
  statusFilter: document.getElementById('statusFilter'),
  receiptModal: document.getElementById('receiptModal'),
  receiptImage: document.getElementById('receiptImage'),
  receiptCaption: document.getElementById('receiptCaption'),
  productModal: document.getElementById('productModal'),
  productForm: document.getElementById('productForm'),
  productImage: document.getElementById('productImage'),
  productImagePreview: document.getElementById('productImagePreview'),
  productName: document.getElementById('productName'),
  productType: document.getElementById('productType'),
  productSizePreset: document.getElementById('productSizePreset'),
  customSizesWrap: document.getElementById('customSizesWrap'),
  customSizes: document.getElementById('customSizes'),
  colorNameInput: document.getElementById('colorNameInput'),
  colorPickerInput: document.getElementById('colorPickerInput'),
  addColorBtn: document.getElementById('addColorBtn'),
  productColorList: document.getElementById('productColorList'),
  publishSectionModal: document.getElementById('publishSectionModal'),
  publishSectionForm: document.getElementById('publishSectionForm'),
  publishCategory: document.getElementById('publishCategory'),
  clientOrdersWrap: document.getElementById('clientOrdersWrap'),
  clientOrders: document.getElementById('clientOrders'),
  emptyTemplate: document.getElementById('emptyTemplate'),
  totalProducts: document.getElementById('totalProducts')
};

init();

function init() {
  els.totalProducts.textContent = products.length;
  pruneStoredProductReferences();
  prepareProductForm();
  renderCategories();
  renderCatalog();
  renderCart();
  renderWishlist();
  renderCustomer();
  renderClientOrders();
  renderAdminRoom();
  bindEvents();
}

function pruneStoredProductReferences() {
  const productIds = new Set(products.map((product) => product.id));
  const cartLength = state.cart.length;
  const wishlistLength = state.wishlist.length;

  state.cart = state.cart.filter((item) => productIds.has(item.productId));
  state.wishlist = state.wishlist.filter((productId) => productIds.has(productId));

  if (state.cart.length !== cartLength) {
    saveCart();
  }

  if (state.wishlist.length !== wishlistLength) {
    localStorage.setItem('sandiWishlist', JSON.stringify(state.wishlist));
  }
}

function bindEvents() {
  document.querySelector('.menu-toggle').addEventListener('click', () => {
    els.sidebar.classList.add('open');
  });

  document.getElementById('closeSidebar').addEventListener('click', () => {
    els.sidebar.classList.remove('open');
  });

  document.getElementById('showCatalogBtn').addEventListener('click', () => {
    document.querySelector('.toolbar').scrollIntoView({ behavior: 'smooth' });
  });

  document.querySelectorAll('[data-open="cart"]').forEach((button) => {
    button.addEventListener('click', () => openDrawer(els.cartDrawer));
  });

  document.querySelectorAll('[data-open="wishlist"]').forEach((button) => {
    button.addEventListener('click', () => openDrawer(els.wishlistDrawer));
  });

  document.querySelectorAll('.close-drawer').forEach((button) => {
    button.addEventListener('click', closeDrawers);
  });

  [els.cartDrawer, els.wishlistDrawer, els.loginModal, els.customerAuthModal, els.receiptModal, els.productModal, els.publishSectionModal].forEach((layer) => {
    layer.addEventListener('click', (event) => {
      if (event.target === layer) {
        layer.classList.remove('open');
        layer.setAttribute('aria-hidden', 'true');
      }
    });
  });

  els.searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    state.search = els.searchInput.value.trim().toLowerCase();
    renderCatalog();
  });

  els.searchInput.addEventListener('input', () => {
    state.search = els.searchInput.value.trim().toLowerCase();
    renderCatalog();
  });

  els.sortSelect.addEventListener('change', () => {
    state.sort = els.sortSelect.value;
    renderCatalog();
  });

  document.getElementById('adminEnterBtn').addEventListener('click', () => {
    els.loginModal.classList.add('open');
    els.loginModal.setAttribute('aria-hidden', 'false');
    els.adminCode.focus();
  });

  document.querySelector('.modal-close').addEventListener('click', () => {
    els.loginModal.classList.remove('open');
    els.loginModal.setAttribute('aria-hidden', 'true');
  });

  els.customerAuthBtn.addEventListener('click', openCustomerAuthModal);
  els.checkoutLoginBtn.addEventListener('click', openCustomerAuthModal);
  document.querySelector('.customer-auth-close').addEventListener('click', closeCustomerAuthModal);
  els.customerAuthForm.addEventListener('submit', handleCustomerAuth);
  document.getElementById('receiptClose').addEventListener('click', closeReceiptModal);
  document.querySelector('.product-modal-close').addEventListener('click', closeProductModal);
  document.querySelector('.publish-modal-close').addEventListener('click', closePublishSectionModal);
  document.getElementById('openProductFormBtn').addEventListener('click', openProductModal);
  document.getElementById('openProductFormBtnAlt').addEventListener('click', openProductModal);
  els.productImage.addEventListener('change', previewProductImage);
  els.productType.addEventListener('change', updateSizeChoices);
  els.productSizePreset.addEventListener('change', updateCustomSizeVisibility);
  els.addColorBtn.addEventListener('click', addProductColor);
  els.productForm.addEventListener('submit', handleProductSubmit);
  els.publishSectionForm.addEventListener('submit', publishProduct);

  els.loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (els.adminCode.value.trim().toLowerCase() !== ADMIN_CODE) {
      alert('Неправильний код доступу.');
      return;
    }

    state.admin = true;
    sessionStorage.setItem('sandiAdmin', 'true');
    els.loginModal.classList.remove('open');
    els.loginModal.setAttribute('aria-hidden', 'true');
    renderAdminRoom();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.getElementById('exitAdminBtn').addEventListener('click', () => {
    state.admin = false;
    sessionStorage.removeItem('sandiAdmin');
    renderAdminRoom();
  });

  els.adminSearch.addEventListener('input', renderAdminOrders);
  els.statusFilter.addEventListener('change', renderAdminOrders);

  document.getElementById('clearCompletedBtn').addEventListener('click', () => {
    state.orders = state.orders.filter((order) => !['Доставлено', 'Скасовано'].includes(order.status));
    saveOrders();
  });

  els.checkoutForm.addEventListener('submit', handleCheckout);
}

function buildProducts() {
  return [...state.customProducts];
}

function renderCategories() {
  els.categoryList.innerHTML = '';
  document.querySelector('[data-category="all"]').classList.toggle('active', state.category === 'all');
  categories.forEach((category) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'category-link';
    button.classList.toggle('active', state.category === category);
    button.textContent = category;
    button.dataset.category = category;
    button.addEventListener('click', () => selectCategory(category));
    els.categoryList.appendChild(button);
  });

  document.querySelector('[data-category="all"]').addEventListener('click', () => selectCategory('all'));
}

function selectCategory(category) {
  state.category = category;
  els.catalogTitle.textContent = category === 'all' ? 'Усі товари' : category;
  document.querySelectorAll('.category-link').forEach((button) => {
    button.classList.toggle('active', button.dataset.category === category);
  });
  els.sidebar.classList.remove('open');
  renderCatalog();
}

function renderCatalog() {
  const items = getFilteredProducts();
  els.catalogGrid.innerHTML = '';

  if (!items.length) {
    els.catalogGrid.appendChild(els.emptyTemplate.content.cloneNode(true));
    return;
  }

  items.forEach((product) => {
    els.catalogGrid.appendChild(createProductCard(product));
  });
}

function getFilteredProducts() {
  let items = [...products];
  if (state.category !== 'all') {
    items = items.filter((product) => product.category === state.category);
  }
  if (state.search) {
    items = items.filter((product) => {
      const haystack = [product.name, product.category, product.sku, product.material].join(' ').toLowerCase();
      return haystack.includes(state.search);
    });
  }
  if (state.sort === 'priceAsc') {
    items.sort((a, b) => a.price - b.price);
  }
  if (state.sort === 'priceDesc') {
    items.sort((a, b) => b.price - a.price);
  }
  if (state.sort === 'nameAsc') {
    items.sort((a, b) => a.name.localeCompare(b.name, 'uk'));
  }
  return items;
}

function createProductCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card';
  const isWish = state.wishlist.includes(product.id);

  const photo = product.image
    ? `<img src="${product.image}" alt="${escapeHtml(product.name)}">`
    : 'Фото товару';
  const colorLabel = product.colors.length > 1 ? 'є вибір кольору' : '1 колір';

  card.innerHTML = `
    <div class="product-photo">${photo}</div>
    <div class="product-body">
      <p class="product-meta">${escapeHtml(product.category)} · ${escapeHtml(product.sku)}</p>
      <h3 class="product-title">${escapeHtml(product.name)}</h3>
      <div class="chips">
        <span class="chip">${escapeHtml(product.material)}</span>
        <span class="chip">${escapeHtml(colorLabel)}</span>
      </div>
      <label>Колір
        <select class="product-color">${product.colors.map((color) => `<option>${escapeHtml(color)}</option>`).join('')}</select>
      </label>
      <label>Розмір
        <select class="product-size">${product.sizes.map((size) => `<option>${escapeHtml(size)}</option>`).join('')}</select>
      </label>
      <div class="product-bottom">
        <span class="price">${formatMoney(product.price)}</span>
        <div class="card-actions">
          <button class="small-button wish-toggle ${isWish ? 'active' : ''}" type="button">${isWish ? 'В бажаних' : 'Бажані'}</button>
          <button class="primary add-cart" type="button">У кошик</button>
        </div>
      </div>
    </div>
  `;

  card.querySelector('.wish-toggle').addEventListener('click', () => {
    toggleWishlist(product.id);
  });

  card.querySelector('.add-cart').addEventListener('click', () => {
    const color = card.querySelector('.product-color').value;
    const size = card.querySelector('.product-size').value;
    addToCart(product.id, color, size);
  });

  return card;
}

function addToCart(productId, color, size) {
  const key = [productId, color, size].join('|');
  const item = state.cart.find((cartItem) => cartItem.key === key);
  if (item) {
    item.qty += 1;
  } else {
    state.cart.push({ key, productId, color, size, qty: 1 });
  }
  saveCart();
  renderCart();
  openDrawer(els.cartDrawer);
}

function toggleWishlist(productId) {
  if (state.wishlist.includes(productId)) {
    state.wishlist = state.wishlist.filter((id) => id !== productId);
  } else {
    state.wishlist.push(productId);
  }
  localStorage.setItem('sandiWishlist', JSON.stringify(state.wishlist));
  renderWishlist();
  renderCatalog();
}

function renderCart() {
  els.cartItems.innerHTML = '';
  let total = 0;
  let count = 0;

  els.checkoutForm.hidden = state.cart.length === 0;

  if (!state.cart.length) {
    els.cartItems.appendChild(els.emptyTemplate.content.cloneNode(true));
  }

  state.cart.forEach((item) => {
    const product = products.find((current) => current.id === item.productId);
    if (!product) {
      return;
    }
    total += product.price * item.qty;
    count += item.qty;
    els.cartItems.appendChild(createLineItem(product, item));
  });

  els.cartCount.textContent = count;
  els.cartTotal.textContent = formatMoney(total);
}

function createLineItem(product, item) {
  const row = document.createElement('div');
  row.className = 'line-item';
  row.innerHTML = `
    <div>
      <p class="line-title">${escapeHtml(product.name)}</p>
      <p class="line-sub">${escapeHtml(item.color)}, розмір ${escapeHtml(item.size)} · ${formatMoney(product.price)}</p>
    </div>
    <div class="qty">
      <button type="button" data-change="-1">−</button>
      <strong>${item.qty}</strong>
      <button type="button" data-change="1">+</button>
    </div>
  `;

  row.querySelectorAll('[data-change]').forEach((button) => {
    button.addEventListener('click', () => {
      item.qty += Number(button.dataset.change);
      if (item.qty <= 0) {
        state.cart = state.cart.filter((current) => current.key !== item.key);
      }
      saveCart();
      renderCart();
    });
  });
  return row;
}

function renderWishlist() {
  els.wishlistItems.innerHTML = '';
  els.wishCount.textContent = state.wishlist.length;

  if (!state.wishlist.length) {
    els.wishlistItems.appendChild(els.emptyTemplate.content.cloneNode(true));
    return;
  }

  state.wishlist.forEach((productId) => {
    const product = products.find((current) => current.id === productId);
    if (!product) {
      return;
    }
    const row = document.createElement('div');
    row.className = 'line-item';
    row.innerHTML = `
      <div>
        <p class="line-title">${escapeHtml(product.name)}</p>
        <p class="line-sub">${formatMoney(product.price)} · ${escapeHtml(product.category)}</p>
      </div>
      <button class="small-button" type="button">У кошик</button>
    `;
    row.querySelector('button').addEventListener('click', () => {
      addToCart(product.id, product.colors[0], product.sizes[0]);
    });
    els.wishlistItems.appendChild(row);
  });
}

async function handleCheckout(event) {
  event.preventDefault();

  if (!state.customer) {
    openCustomerAuthModal();
    alert('Увійдіть через Gmail або Apple ID, щоб оформити замовлення.');
    return;
  }

  if (!state.cart.length) {
    alert('Кошик порожній.');
    return;
  }

  const data = new FormData(els.checkoutForm);
  const receipt = data.get('receipt');
  if (!receipt || !receipt.name) {
    alert('Додайте фото квитанції для підтвердження оплати.');
    return;
  }

  let receiptImage = '';
  try {
    receiptImage = await readFileAsDataUrl(receipt);
  } catch {
    alert('Не вдалося прочитати фото квитанції. Спробуйте вибрати файл ще раз.');
    return;
  }

  const order = {
    id: 'SND-' + Date.now().toString().slice(-7),
    createdAt: new Date().toLocaleString('uk-UA'),
    status: 'Нове',
    customerName: data.get('customerName').trim(),
    phone: data.get('phone').trim(),
    email: data.get('email').trim(),
    address: data.get('address').trim(),
    receiptName: receipt.name,
    receiptImage,
    customerLogin: state.customer,
    items: state.cart.map((item) => ({ ...item })),
    total: cartTotal()
  };

  state.orders.unshift(order);
  state.cart = [];
  saveOrders();
  saveCart();
  els.checkoutForm.reset();
  renderCart();
  closeDrawers();
  alert('Замовлення надіслано. Номер: ' + order.id);
  document.getElementById('clientOrdersWrap').scrollIntoView({ behavior: 'smooth' });
}

function renderClientOrders() {
  els.clientOrdersWrap.hidden = state.orders.length === 0;
  els.clientOrders.innerHTML = '';
  state.orders.forEach((order) => {
    const card = createOrderCard(order, false);
    els.clientOrders.appendChild(card);
  });
}

function renderAdminRoom() {
  els.adminRoom.hidden = !state.admin;
  document.body.classList.toggle('admin-mode', state.admin);
  if (state.admin) {
    renderAdminProducts();
    renderAdminOrders();
  }
}

function openCustomerAuthModal() {
  els.customerEmail.value = state.customer ? state.customer.email : '';
  els.customerAuthModal.classList.add('open');
  els.customerAuthModal.setAttribute('aria-hidden', 'false');
  els.customerEmail.focus();
}

function closeCustomerAuthModal() {
  els.customerAuthModal.classList.remove('open');
  els.customerAuthModal.setAttribute('aria-hidden', 'true');
}

function handleCustomerAuth(event) {
  event.preventDefault();
  const provider = event.submitter ? event.submitter.dataset.provider : 'Gmail';
  const email = els.customerEmail.value.trim();

  if (!email) {
    alert('Напишіть email.');
    return;
  }

  state.customer = { email, provider };
  localStorage.setItem('sandiCustomer', JSON.stringify(state.customer));
  renderCustomer();
  closeCustomerAuthModal();
}

function renderCustomer() {
  if (!state.customer) {
    els.customerAuthBtn.textContent = 'Увійти';
    els.checkoutAccountName.textContent = 'Не увійшли';
    els.checkoutLoginBtn.textContent = 'Увійти через пошту';
    return;
  }

  els.customerAuthBtn.textContent = state.customer.provider;
  els.checkoutAccountName.textContent = state.customer.email + ' · ' + state.customer.provider;
  els.checkoutLoginBtn.textContent = 'Змінити вхід';
}

function prepareProductForm() {
  els.productType.innerHTML = categories.map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join('');
  els.publishCategory.innerHTML = categories.map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join('');
  updateSizeChoices();
  renderProductColors();
}

function openProductModal() {
  state.productDraft = null;
  state.productColors = [];
  els.productForm.reset();
  els.colorPickerInput.value = '#d9c6ea';
  els.productImagePreview.hidden = true;
  els.productImagePreview.removeAttribute('src');
  updateSizeChoices();
  renderProductColors();
  els.productModal.classList.add('open');
  els.productModal.setAttribute('aria-hidden', 'false');
  els.productName.focus();
}

function closeProductModal() {
  els.productModal.classList.remove('open');
  els.productModal.setAttribute('aria-hidden', 'true');
}

function closePublishSectionModal() {
  els.publishSectionModal.classList.remove('open');
  els.publishSectionModal.setAttribute('aria-hidden', 'true');
}

async function previewProductImage() {
  const file = els.productImage.files[0];
  if (!file) {
    els.productImagePreview.hidden = true;
    els.productImagePreview.removeAttribute('src');
    return;
  }

  try {
    els.productImagePreview.src = await readFileAsDataUrl(file);
    els.productImagePreview.hidden = false;
  } catch {
    alert('Не вдалося відкрити фото товару. Спробуйте інший файл.');
  }
}

function updateSizeChoices() {
  const selectedCategory = els.productType.value;
  const isBedding = selectedCategory.toLowerCase().includes('постільна');
  const sizes = isBedding ? beddingSizes : [customSizeLabel];
  els.productSizePreset.innerHTML = sizes.map((size) => `<option value="${escapeHtml(size)}">${escapeHtml(size)}</option>`).join('');
  updateCustomSizeVisibility();
}

function updateCustomSizeVisibility() {
  const useCustomSizes = els.productSizePreset.value === customSizeLabel;
  els.customSizesWrap.hidden = !useCustomSizes;
  els.customSizes.required = useCustomSizes;
}

function addProductColor() {
  const name = els.colorNameInput.value.trim();
  if (!name) {
    alert('Напишіть назву кольору.');
    return;
  }

  state.productColors.push({ name, hex: els.colorPickerInput.value });
  els.colorNameInput.value = '';
  renderProductColors();
}

function renderProductColors() {
  els.productColorList.innerHTML = '';
  if (!state.productColors.length) {
    els.productColorList.innerHTML = '<p class="form-note">Додайте хоча б один колір.</p>';
    return;
  }

  state.productColors.forEach((color, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'color-pill';
    button.innerHTML = `<span style="background:${escapeHtml(color.hex)}"></span>${escapeHtml(color.name)} ×`;
    button.addEventListener('click', () => {
      state.productColors.splice(index, 1);
      renderProductColors();
    });
    els.productColorList.appendChild(button);
  });
}

async function handleProductSubmit(event) {
  event.preventDefault();

  if (!state.productColors.length) {
    alert('Додайте хоча б один колір.');
    return;
  }

  const imageFile = els.productImage.files[0];
  if (!imageFile) {
    alert('Додайте фото товару.');
    return;
  }

  let image = '';
  try {
    image = await readFileAsDataUrl(imageFile);
  } catch {
    alert('Не вдалося зберегти фото товару. Спробуйте вибрати його ще раз.');
    return;
  }

  const selectedSize = els.productSizePreset.value;
  const sizes = selectedSize === customSizeLabel
    ? splitList(els.customSizes.value)
    : [selectedSize];

  if (!sizes.length) {
    alert('Напишіть хоча б один розмір.');
    return;
  }

  state.productDraft = {
    id: 'custom-' + Date.now(),
    sku: 'NEW-' + Date.now().toString().slice(-6),
    name: document.getElementById('productName').value.trim(),
    material: document.getElementById('productDescription').value.trim(),
    price: Number(document.getElementById('productPrice').value),
    colors: state.productColors.map((color) => color.name),
    colorSwatches: state.productColors,
    sizes,
    image
  };

  els.publishCategory.value = els.productType.value;
  closeProductModal();
  els.publishSectionModal.classList.add('open');
  els.publishSectionModal.setAttribute('aria-hidden', 'false');
  els.publishCategory.focus();
}

function publishProduct(event) {
  event.preventDefault();
  if (!state.productDraft) {
    return;
  }

  const product = {
    ...state.productDraft,
    category: els.publishCategory.value
  };

  state.customProducts.unshift(product);
  saveCustomProducts();
  state.category = product.category;
  els.catalogTitle.textContent = product.category;
  renderCategories();
  renderCatalog();
  renderCart();
  renderWishlist();
  renderAdminProducts();
  closePublishSectionModal();
  state.productDraft = null;
  alert('Товар додано в каталог.');
}

function saveCustomProducts() {
  localStorage.setItem('sandiCustomProducts', JSON.stringify(state.customProducts));
  products = buildProducts();
  els.totalProducts.textContent = products.length;
  pruneStoredProductReferences();
  renderAdminProducts();
}

function splitList(value) {
  return value
    .split(/[,;\n]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function renderAdminOrders() {
  if (!state.admin) {
    return;
  }

  const query = els.adminSearch.value.trim().toLowerCase();
  const status = els.statusFilter.value;
  const orders = state.orders.filter((order) => {
    const searchText = [order.id, order.customerName, order.phone, order.email, order.address].join(' ').toLowerCase();
    const statusMatch = status === 'all' || order.status === status;
    return statusMatch && searchText.includes(query);
  });

  els.adminOrders.innerHTML = '';
  if (!orders.length) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.innerHTML = '<strong>Замовлень поки немає</strong><p>Коли клієнт оформить замовлення, воно зʼявиться тут.</p>';
    els.adminOrders.appendChild(empty);
    return;
  }

  orders.forEach((order) => {
    els.adminOrders.appendChild(createOrderCard(order, true));
  });
}

function renderAdminProducts() {
  if (!state.admin || !els.adminProducts) {
    return;
  }

  els.adminProducts.innerHTML = '';
  if (!state.customProducts.length) {
    const empty = document.createElement('div');
    empty.className = 'empty-state compact-empty';
    empty.innerHTML = '<strong>Товарів поки немає</strong><p>Натисніть плюс, щоб додати перший товар.</p>';
    els.adminProducts.appendChild(empty);
    return;
  }

  state.customProducts.forEach((product) => {
    els.adminProducts.appendChild(createAdminProductCard(product));
  });
}

function createAdminProductCard(product) {
  const card = document.createElement('article');
  card.className = 'admin-product-card';
  const image = product.image
    ? `<img src="${product.image}" alt="${escapeHtml(product.name)}">`
    : '<span>Фото</span>';

  card.innerHTML = `
    <div class="admin-product-photo">${image}</div>
    <div>
      <h4>${escapeHtml(product.name)}</h4>
      <p>${escapeHtml(product.category)} · ${escapeHtml(product.sku)} · ${formatMoney(product.price)}</p>
      <p>${escapeHtml(product.sizes.join(', '))}</p>
    </div>
    <button class="small-button danger" type="button">Видалити товар</button>
  `;

  card.querySelector('button').addEventListener('click', () => deleteProduct(product.id));
  return card;
}

function deleteProduct(productId) {
  const product = state.customProducts.find((current) => current.id === productId);
  if (!product) {
    return;
  }

  const code = prompt('Введіть код працівника, щоб видалити товар: ' + product.name);
  if (code === null) {
    return;
  }

  if (code.trim().toLowerCase() !== ADMIN_CODE) {
    alert('Неправильний код. Товар не видалено.');
    return;
  }

  state.customProducts = state.customProducts.filter((current) => current.id !== productId);
  state.cart = state.cart.filter((item) => item.productId !== productId);
  state.wishlist = state.wishlist.filter((id) => id !== productId);
  saveCart();
  localStorage.setItem('sandiWishlist', JSON.stringify(state.wishlist));
  saveCustomProducts();
  renderCategories();
  renderCatalog();
  renderCart();
  renderWishlist();
  alert('Товар видалено.');
}

function createOrderCard(order, adminMode) {
  const card = document.createElement('article');
  card.className = 'order-card';
  const statusClass = order.status === 'Скасовано' ? 'cancelled' : ['Відправлено', 'Доставлено'].includes(order.status) ? 'done' : '';
  const productsList = order.items.map((item) => {
    const product = products.find((current) => current.id === item.productId);
    const name = product ? product.name : 'Товар';
    const price = product ? product.price : 0;
    return `<li>${escapeHtml(name)} — ${item.qty} шт., ${escapeHtml(item.color)}, розмір ${escapeHtml(item.size)} · ${formatMoney(price * item.qty)}</li>`;
  }).join('');
  const receiptPreview = order.receiptImage
    ? `<button class="receipt-preview" type="button"><img src="${order.receiptImage}" alt="Фото квитанції"><span>Відкрити оплату</span></button>`
    : '<div class="receipt-missing">Фото квитанції не збережено</div>';

  card.innerHTML = `
    <div class="order-print">
      <h3>Замовлення ${escapeHtml(order.id)}</h3>
      <span class="status ${statusClass}">${escapeHtml(order.status)}</span>
      <div class="order-grid">
        <div><strong>Клієнт:</strong> ${escapeHtml(order.customerName)}</div>
        <div><strong>Телефон:</strong> ${escapeHtml(order.phone)}</div>
        <div><strong>Email:</strong> ${escapeHtml(order.email)}</div>
        <div><strong>Вхід:</strong> ${escapeHtml(order.customerLogin ? order.customerLogin.provider : 'не вказано')}</div>
        <div><strong>Дата:</strong> ${escapeHtml(order.createdAt)}</div>
        <div><strong>Квитанція:</strong> ${escapeHtml(order.receiptName || 'не додано')}</div>
        <div><strong>Сума:</strong> ${formatMoney(order.total)}</div>
      </div>
      <p><strong>Адреса:</strong> ${escapeHtml(order.address)}</p>
      <ul class="order-products">${productsList}</ul>
      ${adminMode ? receiptPreview : ''}
    </div>
    <div class="order-actions"></div>
  `;

  if (adminMode && order.receiptImage) {
    card.querySelector('.receipt-preview').addEventListener('click', () => openReceiptModal(order));
  }

  const actions = card.querySelector('.order-actions');
  if (adminMode) {
    actions.appendChild(createStatusSelect(order));
    actions.appendChild(createButton('Друк накладної', 'small-button', () => {
      card.classList.add('print-target');
      window.print();
      card.classList.remove('print-target');
    }));
    actions.appendChild(createButton('Видалити замовлення', 'small-button danger', () => {
      deleteOrder(order.id);
    }));
  } else if (!['Відправлено', 'Доставлено', 'Скасовано'].includes(order.status)) {
    actions.appendChild(createButton('Скасувати замовлення', 'small-button danger', () => {
      order.status = 'Скасовано';
      saveOrders();
    }));
  }

  return card;
}

function deleteOrder(orderId) {
  const shouldDelete = confirm('Видалити це замовлення з кімнати працівників?');
  if (!shouldDelete) {
    return;
  }

  state.orders = state.orders.filter((order) => order.id !== orderId);
  saveOrders();
}

function createStatusSelect(order) {
  const select = document.createElement('select');
  ['Нове', 'Збирається', 'Відправлено', 'Доставлено', 'Скасовано'].forEach((status) => {
    const option = document.createElement('option');
    option.value = status;
    option.textContent = status;
    option.selected = order.status === status;
    select.appendChild(option);
  });
  select.addEventListener('change', () => {
    order.status = select.value;
    saveOrders();
  });
  return select;
}

function createButton(text, className, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.textContent = text;
  button.addEventListener('click', onClick);
  return button;
}

function openReceiptModal(order) {
  els.receiptImage.src = order.receiptImage;
  els.receiptCaption.textContent = order.receiptName || 'Квитанція до замовлення ' + order.id;
  els.receiptModal.classList.add('open');
  els.receiptModal.setAttribute('aria-hidden', 'false');
}

function closeReceiptModal() {
  els.receiptModal.classList.remove('open');
  els.receiptModal.setAttribute('aria-hidden', 'true');
  els.receiptImage.removeAttribute('src');
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener('load', () => resolve(reader.result));
    reader.addEventListener('error', reject);
    reader.readAsDataURL(file);
  });
}

function openDrawer(drawer) {
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
}

function closeDrawers() {
  [els.cartDrawer, els.wishlistDrawer].forEach((drawer) => {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
  });
}

function cartTotal() {
  return state.cart.reduce((sum, item) => {
    const product = products.find((current) => current.id === item.productId);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}

function saveCart() {
  localStorage.setItem('sandiCart', JSON.stringify(state.cart));
}

function saveOrders() {
  localStorage.setItem('sandiOrders', JSON.stringify(state.orders));
  renderClientOrders();
  renderAdminOrders();
}

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function formatMoney(value) {
  return new Intl.NumberFormat('uk-UA').format(value) + ' грн';
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

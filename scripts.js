// ====== LOGIN/REGISTER FLOW ======
document.addEventListener('DOMContentLoaded', function() {
  // Elements
  const loginModal = document.getElementById('loginModal');
  const googleBtn = document.getElementById('googleLoginBtn');
  const phoneEmailForm = document.getElementById('phoneEmailForm');
  const otpForm = document.getElementById('otpForm');
  const registerForm = document.getElementById('registerForm');
  const loginError = document.getElementById('loginError');
  let loginStep = 'start'; // start | otp | register
  let loginData = {};

  // Show modal if not logged in (simple check, replace with real session check)
  if (!window.__user) {
    loginModal.classList.remove('hidden');
    loginModal.style.display = 'flex';
  }

  // Google login (placeholder)
  googleBtn.onclick = function(e) {
    e.preventDefault();
    // TODO: Integrate Google OAuth (backend + frontend)
    loginError.style.display = 'block';
    loginError.textContent = 'Google login not yet implemented.';
  };

  // Step 1: Phone/email submit
  phoneEmailForm.onsubmit = async function(e) {
    e.preventDefault();
    const val = document.getElementById('phoneOrEmail').value.trim();
    if (!val) return;
    loginData.contact = val;
    // Call backend to send OTP
    try {
      const resp = await fetch('/api/send_otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contact: val })
      });
      const data = await resp.json();
      if (data.ok) {
        phoneEmailForm.style.display = 'none';
        otpForm.style.display = 'flex';
        loginStep = 'otp';
        loginError.style.display = 'block';
        loginError.textContent = 'OTP sent! Please check your phone/email.';
      } else {
        loginError.style.display = 'block';
        loginError.textContent = data.error || 'Failed to send OTP.';
      }
    } catch (err) {
      loginError.style.display = 'block';
      loginError.textContent = 'Network error.';
    }
  };

  // Step 2: OTP submit
  otpForm.onsubmit = async function(e) {
    e.preventDefault();
    const otp = document.getElementById('otpInput').value.trim();
    if (!otp) return;
    loginData.otp = otp;
    // No backend check yet, just move to register step (backend will check OTP on register)
    otpForm.style.display = 'none';
    registerForm.style.display = 'flex';
    loginStep = 'register';
    loginError.style.display = 'none';
  };

  // Step 3: Register (username + password)
  registerForm.onsubmit = async function(e) {
    e.preventDefault();
    const username = document.getElementById('registerUsername').value.trim();
    const pwd1 = document.getElementById('registerPwd1').value;
    const pwd2 = document.getElementById('registerPwd2').value;
    if (!username || !pwd1 || !pwd2) {
      loginError.style.display = 'block';
      loginError.textContent = 'All fields required.';
      return;
    }
    if (pwd1 !== pwd2) {
      loginError.style.display = 'block';
      loginError.textContent = 'Passwords do not match.';
      return;
    }
    // Call backend to register user
    try {
      const resp = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contact: loginData.contact,
          otp: loginData.otp,
          username: username,
          password: pwd1
        })
      });
      const data = await resp.json();
      if (data.ok) {
        loginModal.style.display = 'none';
        loginError.style.display = 'none';
        window.__user = data.user;
        alert('Registered and logged in as ' + username);
        // Optionally reload or update UI
      } else {
        loginError.style.display = 'block';
        loginError.textContent = data.error || 'Registration failed.';
      }
    } catch (err) {
      loginError.style.display = 'block';
      loginError.textContent = 'Network error.';
    }
  };
  // Optionally: Add login with password (for returning users)
  // You can add a separate form for login with password and call /api/login
});
// ====== LOGIN/REGISTER MODAL CSS (optional tweaks) ======
const loginModalStyle = document.createElement('style');
loginModalStyle.innerHTML = `
#loginModal .primary { background: var(--accent, #6c4bff); color: #fff; border: none; }
#loginModal input { font-size: 1.05em; }
#loginModal .menu-panel { box-shadow: 0 8px 32px rgba(76,58,175,0.13); }
`;
document.head.appendChild(loginModalStyle);
// NEW HOTEL — client-side prototype
// Data model (replace with your hotel's menu)
let restaurants = [
  {
    id: "r1",
    name: "Hotel Classic",
    rating: 4.4,
    cuisine: "South Indian",
    image: "image2-3.jpg",
    categories: ["veg"],
    menu: [
      { id: "m1", name: "Idli", price: 20, veg: true, desc: "Soft steamed rice cakes." },
      { id: "m2", name: "Dosa", price: 35, veg: true, desc: "Crispy plain or stuffed dosa." },
      { id: "m3", name: "Pongal", price: 55, veg: true, desc: "Comfort dish of rice" },
      { id: "m4", name: "Poori", price: 25, veg: true, desc: "Crispy and soft deep fired wheat" },
    ]
  },
  {
    id: "r2",
    name: "Coastal Delights",
    rating: 4.7,
    cuisine: "Seafood",
    image: "zafran-kitchen-seafood.jpg",
    categories: ["nonveg"],
    menu: [
      { id: "m5", name: "Grilled fish", price: 120, veg: false, desc: "Marinated and grilled to perfection." },
      { id: "m6", name: "Fish Curry", price: 180, veg: false, desc: "Tangy coconut-based curry." },
      { id: "m7", name: "Prawn briyani", price: 220, veg: true, desc: "Cumin-scented steamed rice." },
    ]
  },
 {
    id: "r3",
    name: "Chettinad specials",
    rating: 4.7,
    cuisine: "Spicy food",
    image: "o2_featured_v2.avif",
    categories: ["nonveg"],
    menu: [
      { id: "m8", name: "Chettinad chicken curry", price: 190, veg: false, desc: "tender chicken in spicy ,aromatic chettinad " },
      { id: "m9", name: "Chettinad mutton curry", price: 280, veg: false, desc: "mutton with coconut-based curry." },
      { id: "m10", name: "Chettinad chicken biriyani", price: 120, veg: true, desc: "chicken with steamed rice." },
    ]
  },

  {
    id: "r4",
    name: "Cafe Green",
    rating: 4.2,
    cuisine: "Cafe",
    image: "istockphoto-1150728025-612x612.jpg",
    categories: ["veg"],
    menu: [
      { id: "m11", name: "Veg Sandwich", price: 140, veg: true, desc: "Toasted sandwich with vegetables" },
      { id: "m12", name: "Cappuccino", price: 90, veg: true, desc: "Rich espresso and frothy milk" },
      { id: "m13", name: "Chocolate Brownie", price: 110, veg: true, desc: "Warm and gooey" },
    ]
  },
   { 
    id: "r5",
    name: "Cool drinks",
    rating: 4.2,
    cuisine: "Cafe",
    image: "-Summer-Time.jpg",
    categories: ["beverages"],
    menu: [
      { id: "m14", name: "Rose milk", price: 40, veg: true, desc: "Rose syrup with milk" },
      { id: "m15", name: "Badam milk", price: 40, veg: true, desc: "milk flavoured with almonds" },
      { id: "m16", name: "Oreo shake", price: 60, veg: true, desc: "Milk with crushed oreo biscutes" },
    ]
  },
  { 
    id: "r6",
    name: "fresh juices",
    rating: 4.2,
    cuisine: "Cafe",
    image: "fresh.jpg",
    categories: ["beverages","fresh juices"],
    menu: [
      { id: "m17", name: "Orange Juice", price: 40, veg: true, desc: "Freshly squeezed orange juice" },
      { id: "m18", name: "Apple Juice", price: 40, veg: true, desc: "Fresh apple juice with natural sweetness" },
      { id: "m19", name: "Watermelon Juice", price: 60, veg: true, desc: "Chilled fresh watermelon juice" }
    ]
  },

];

// cart stored as {menuId: {item, qty, restaurant}}
const CART_KEY = 'NEW_HOTEL_cart';
let cart = JSON.parse(localStorage.getItem(CART_KEY) || '{}');

// Admin mode flag (true while an authenticated admin session/panel is open)
let ADMIN_MODE = false;
function setAdminMode(v){
  ADMIN_MODE = !!v;
  document.body.classList.toggle('admin-mode', ADMIN_MODE);
  try{ localStorage.setItem('NEW_HOTEL_admin_mode', ADMIN_MODE ? '1' : '0'); }catch(e){}
  // Toggle accessibility attributes for choose-photo buttons
  document.querySelectorAll('.choose-photo-btn').forEach(b=>{
    try{
      if(ADMIN_MODE){ b.setAttribute('aria-hidden','false'); b.setAttribute('tabindex','0'); }
      else { b.setAttribute('aria-hidden','true'); b.setAttribute('tabindex','-1'); }
    }catch(e){}
  });
  // Toggle visibility of runtime admin control button
  try{
    const ctrl = document.getElementById('adminControlBtn');
    if(ctrl){
      if(ADMIN_MODE){ ctrl.classList.remove('hidden'); ctrl.setAttribute('aria-hidden','false'); ctrl.setAttribute('tabindex','0'); }
      else { ctrl.classList.add('hidden'); ctrl.setAttribute('aria-hidden','true'); ctrl.setAttribute('tabindex','-1'); }
    }
  }catch(e){}
}

// Persisted admin-mode across pages: restore on load
try{ if(localStorage.getItem('NEW_HOTEL_admin_mode') === '1'){ ADMIN_MODE = true; document.body.classList.add('admin-mode'); } }catch(e){}

// Listen for storage changes (reflect edits made in other tabs/windows)
window.addEventListener('storage', (ev)=>{
  try{
    if(!ev) return;
    if(ev.key === RESTAURANTS_KEY){
      const s = localStorage.getItem(RESTAURANTS_KEY);
      if(s){ restaurants = JSON.parse(s); }
      try{ renderCategories(); renderRestaurants(document.getElementById('search')?.value || '', currentFilter); renderCart(); populateStaticAdmin(); }catch(e){}
    } else if(ev.key === CATEGORIES_KEY){
      const s = localStorage.getItem(CATEGORIES_KEY);
      categoriesList = s ? JSON.parse(s) : [];
      try{ renderCategories(); populateStaticAdmin(); }catch(e){}
    } else if(ev.key === 'NEW_HOTEL_admin_mode'){
      const v = localStorage.getItem('NEW_HOTEL_admin_mode');
      setAdminMode(v === '1');
    } else if(ev.key === 'NEW_HOTEL_login_history'){
      try{ populateStaticAdmin(); }catch(e){}
    }
  }catch(e){}
});

// Intercept admin links to require authentication / preserve admin-mode
document.addEventListener('DOMContentLoaded', ()=>{
  document.querySelectorAll('.admin-link').forEach(a=>{
    try{
      a.addEventListener('click', (ev)=>{
        ev.preventDefault();
        const href = a.getAttribute('href') || 'admin.html';
        if(ADMIN_MODE || localStorage.getItem('NEW_HOTEL_admin_mode') === '1'){
          window.location.href = href; return;
        }
        authenticateAdmin(()=>{ setAdminMode(true); window.location.href = href; });
      });
    }catch(e){}
  });
});

// SFX elements
const sfx = {
  click: document.getElementById('sfxClick'),
  add: document.getElementById('sfxAdd'),
  success: document.getElementById('sfxSuccess')
};

function play(name){
  try{
    const el = sfx[name];
    if(!el) return;
    el.currentTime = 0;
    el.play().catch(()=>{/* mute autoplay block */});
  }catch(e){}
}

// Render categories (from all restaurants)
// (Old simple renderer removed — the more advanced renderer below is used.)


let currentFilter = 'all';
function filterByCategory(cat) {
  currentFilter = cat; // Ensure currentFilter updates correctly
  document.querySelectorAll('.pill')
    .forEach(p => p.classList.toggle('active', p.dataset.filter === cat)); // Toggle button highlight
  renderRestaurants(document.getElementById('search').value, currentFilter); // Re-render restaurants

}
function renderCategories() {
  const cats = new Set(["all"]); // Start with "all"
  // include persisted categories and any restaurant categories
  categoriesList.forEach(c=> cats.add(c));
  restaurants.forEach(r => (Array.isArray(r.categories)? r.categories:[]).forEach(c => cats.add(c)));

  const container = document.getElementById('categories');
  container.innerHTML = ''; // Clear previous categories

  Array.from(cats).forEach(c => {
    const d = document.createElement('div');
    d.className = 'cat-item';
    d.textContent = c.toUpperCase(); // Display category in uppercase
    d.onclick = () => {
      document.querySelectorAll('.cat-item').forEach(btn => btn.classList.remove('active')); // Clear active state
      d.classList.add('active'); // Highlight clicked button
      if (c === "all") {
        renderRestaurants(document.getElementById('search').value, "all");
      } else {
        renderRestaurants(document.getElementById('search').value, c);
      }
      play("click"); // Play sound effect
    };
    container.appendChild(d); // Append category to the container
  });
}

function renderRestaurants(filterText = '', filterCategory = 'all') {
  const root = document.getElementById('restaurants');
  root.innerHTML = ''; // Clear previous results

  const query = filterText.trim().toLowerCase(); // Normalize search input
  // rendering restaurants (silent in production to avoid slowing UI)

  let matchFound = false; // Track if any match is found

  restaurants.forEach(r => {
    // Match category if filter is not "all"
    const matchesCategory = filterCategory === 'all' || r.categories.includes(filterCategory);

    // Match text across name, cuisine, and menu items
    const matchesText =
      !query || // Match everything if the search query is empty
      r.name.toLowerCase().includes(query) || // Match restaurant name
      r.cuisine.toLowerCase().includes(query) || // Match restaurant cuisine
      r.menu.some(item => item.name.toLowerCase().includes(query)); // Match menu items

    // skip logging per-restaurant to avoid overhead on large lists

    if (!matchesCategory || !matchesText) return; // Skip rendering for unmatched restaurants
    matchFound = true; // A match has been found

    // Render restaurant card
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img loading="lazy" src="${r.image}" alt="${r.name}" />
      <div class="meta">
        <div>
          <div style="font-weight:800">${r.name}</div>
          <div class="desc">${r.cuisine} • ${r.menu.length} items</div>
        </div>
        <div>
          <div class="badge">${r.rating}★</div>
        </div>
      </div>
    `;
    // append category badges for gallery
    const badges = document.createElement('div');
    badges.className = 'categories-badges';
    if(Array.isArray(r.categories)){
      r.categories.forEach(c=>{ const s = document.createElement('span'); s.className='category-badge'; s.textContent = c; badges.appendChild(s); });
    }
    card.appendChild(badges);
    card.onclick = () => openMenu(r.id);
    root.appendChild(card);
  });

  // Show "No Results Found" if no matches are found
  if (!matchFound) {
    root.innerHTML = `<div style="padding:20px;color:gray;">No results found for "${filterText}"</div>`;
  }
}

// Menu modal
function openMenu(restaurantId) {
  play('click');
  const r = restaurants.find(x => x.id === restaurantId);
  const modal = document.getElementById('menuModal');
  document.getElementById('menuTitle').textContent = `${r.name} — ${r.cuisine}`;
  const menuList = document.getElementById('menuList');
  menuList.innerHTML = '';

  r.menu.forEach(it => {
    const row = document.createElement('div');
    row.className = 'menu-item';
    row.dataset.menuid = it.id;
    row.innerHTML = `
      <div style="display:flex;align-items:center">
        <div class="thumb" style="width:58px;height:58px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:700">
          <img src="${it.image || ''}" alt="${it.name}" />
          <div class="thumb-initial" style="${it.image ? 'display:none' : ''}">${it.name[0]}</div>
              <button class="choose-photo-btn" data-menu="${it.id}" data-rid="${r.id}" title="Choose image" aria-label="Choose image (admin)" aria-hidden="${ADMIN_MODE ? 'false' : 'true'}" tabindex="${ADMIN_MODE ? '0' : '-1'}">📷</button>
        </div>
        <div class="info">
          <div class="name">${it.name} ${it.veg ? '<span style="color:green">●</span>' : ''}</div>
          <div class="price">₹${it.price} • ${it.desc}</div>
        </div>
      </div>
      <div>
        <button class="add-btn" data-menu="${it.id}" data-rid="${r.id}">Add</button>
      </div>
    `;
    menuList.appendChild(row);
  });
  modal.classList.remove('hidden');

  // Add-button handlers
  menuList.querySelectorAll('.add-btn').forEach(btn => {
    btn.onclick = (ev) => {
      ev.stopPropagation();
      const menuId = btn.dataset.menu;
      const rid = btn.dataset.rid;
      addToCart(menuId, rid);
      play('add');
      // Small pop animation on button
      btn.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 180 });
    };
  });

  // Choose-photo handlers (allow user to pick image from gallery)
  menuList.querySelectorAll('.choose-photo-btn').forEach(btn => {
    btn.onclick = (ev) => {
      ev.stopPropagation();
      if(!ADMIN_MODE){ alert('Admin mode required to change images'); return; }
      const menuId = btn.dataset.menu;
      const rid = btn.dataset.rid;
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.style.display = 'none';
      document.body.appendChild(input);
      input.onchange = (e) => {
        const file = input.files && input.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = () => {
            const r = restaurants.find(rr => rr.id === rid);
            const item = r.menu.find(m => m.id === menuId);
            if (item) {
              item.image = reader.result;
              // update DOM thumbnail immediately
              const parent = btn.closest('.menu-item');
              if (parent) {
                const img = parent.querySelector('.thumb img');
                const init = parent.querySelector('.thumb-initial');
                if (img) img.src = reader.result;
                if (init) init.style.display = 'none';
              }
              try{ saveRestaurants(); }catch(e){}
            }
          };
          reader.readAsDataURL(file);
        }
        document.body.removeChild(input);
      };
      input.click();
    };
  });
}

function openMenuEditor() {
  const modal = document.getElementById('adminPanelStatic');
  const menuEditor = document.getElementById('adminPaymentsStatic');
  menuEditor.innerHTML = ''; // Clear previous content

  restaurants.forEach(r => {
    const restaurantSection = document.createElement('div');
    restaurantSection.innerHTML = `<h4>${r.name} — ${r.cuisine}</h4>`;

    r.menu.forEach(it => {
      const row = document.createElement('div');
      row.className = 'menu-item';
      row.innerHTML = `
        <div style="display:flex;align-items:center">
          <div style="width:58px;height:58px;background:#f5f5f5;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:700">
            <img src="${it.image || ''}" alt="${it.name}" style="max-width:100%;max-height:100%;border-radius:8px;" />
          </div>
          <div class="info">
            <div class="name">${it.name} ${it.veg ? '<span style="color:green">●</span>' : ''}</div>
            <div class="price">₹${it.price} • ${it.desc}</div>
          </div>
        </div>
        <div>
          <button class="add-photo-btn" data-menu="${it.id}" data-rid="${r.id}" style="margin-right: 8px;">Add Photo</button>
          <button class="edit-photo-btn" data-menu="${it.id}" data-rid="${r.id}" style="margin:0 8px;">Edit Photo</button>
          <button class="remove-photo-btn" data-menu="${it.id}" data-rid="${r.id}" style="margin-left: 8px;">Remove Photo</button>
        </div>
      `;
      restaurantSection.appendChild(row);
    });

    menuEditor.appendChild(restaurantSection);
  });

  modal.classList.remove('hidden');

  // Add photo handlers
  menuEditor.querySelectorAll('.add-photo-btn').forEach(btn => {
    btn.onclick = (ev) => {
      const menuId = btn.dataset.menu;
      const rid = btn.dataset.rid;
      const input = document.createElement('input');
      input.type = 'file';
      input.style.display = 'none';
      document.body.appendChild(input);
      input.onchange = (ev) => {
        const file = input.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = () => {
            const r = restaurants.find(rr => rr.id === rid);
            const item = r.menu.find(m => m.id === menuId);
            if (item) {
              item.image = reader.result; // Update the image URL in the data model
                try{ saveRestaurants(); }catch(e){}
              alert(`Photo added for ${item.name}`);
              openMenuEditor(); // Re-render the menu editor to reflect changes
            }
          };
          reader.readAsDataURL(file);
        }
        document.body.removeChild(input);
      };
      input.click();
    };
  });

  // Edit photo handlers (open modal with preview)
  menuEditor.querySelectorAll('.edit-photo-btn').forEach(btn => {
    btn.onclick = (ev) => {
      ev.stopPropagation();
      if(!ADMIN_MODE){ alert('Admin mode required to edit images'); return; }
      const menuId = btn.dataset.menu;
      const rid = btn.dataset.rid;
      const r = restaurants.find(rr => rr.id === rid);
      const item = r.menu.find(m => m.id === menuId);
      // populate modal
      const modal = document.getElementById('photoEditorModal');
      const preview = document.getElementById('photoPreviewImg');
      const fileInput = document.getElementById('photoFileInput');
      modal.dataset.menu = menuId;
      modal.dataset.rid = rid;
      preview.src = item.image || '';
      fileInput.value = '';
      // store return focus element
      modal._returnFocus = btn;
      modal.classList.remove('hidden');
      // focus close for accessibility
      const close = document.getElementById('photoEditorClose');
      if(close) close.focus();
    };
  });

  // Remove photo handlers
  menuEditor.querySelectorAll('.remove-photo-btn').forEach(btn => {
    btn.onclick = (ev) => {
      const menuId = btn.dataset.menu;
      const rid = btn.dataset.rid;
      const r = restaurants.find(rr => rr.id === rid);
      const item = r.menu.find(m => m.id === menuId);
      if (item) {
        item.image = ''; // Remove the image URL from the data model
        try{ saveRestaurants(); }catch(e){}
        alert(`Photo removed for ${item.name}`);
        openMenuEditor(); // Re-render the menu editor to reflect changes
      }
    };
  });
}

// Photo editor modal handlers
document.getElementById('photoEditorClose').onclick = () => {
  const modal = document.getElementById('photoEditorModal');
  modal.classList.add('hidden');
  try{ if(modal && modal._returnFocus) modal._returnFocus.focus(); else document.getElementById('openMenuEditor')?.focus(); }catch(e){}
};
document.getElementById('photoCancelBtn').onclick = () => {
  const modal = document.getElementById('photoEditorModal');
  modal.classList.add('hidden');
  try{ if(modal && modal._returnFocus) modal._returnFocus.focus(); else document.getElementById('openMenuEditor')?.focus(); }catch(e){}
};
document.getElementById('photoChooseBtn').onclick = () => document.getElementById('photoFileInput').click();
document.getElementById('photoFileInput').onchange = (ev) => {
  const file = ev.target.files && ev.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = () => { document.getElementById('photoPreviewImg').src = reader.result; };
    reader.readAsDataURL(file);
  }
};
document.getElementById('photoSaveBtn').onclick = () => {
  const modal = document.getElementById('photoEditorModal');
  const menuId = modal.dataset.menu;
  const rid = modal.dataset.rid;
  const preview = document.getElementById('photoPreviewImg');
  const r = restaurants.find(rr => rr.id === rid);
  const item = r.menu.find(m => m.id === menuId);
  if (item) {
    item.image = preview.src || '';
      try{ saveRestaurants(); }catch(e){}
    alert(`Photo saved for ${item.name}`);
    modal.classList.add('hidden');
    try{ if(modal && modal._returnFocus) modal._returnFocus.focus(); }catch(e){}
    openMenuEditor();
  }
};
document.getElementById('photoRemoveBtn').onclick = () => {
  const modal = document.getElementById('photoEditorModal');
  const menuId = modal.dataset.menu;
  const rid = modal.dataset.rid;
  const r = restaurants.find(rr => rr.id === rid);
  const item = r.menu.find(m => m.id === menuId);
  if (item) {
    item.image = '';
    try{ saveRestaurants(); }catch(e){}
    alert(`Photo removed for ${item.name}`);
    modal.classList.add('hidden');
    try{ if(modal && modal._returnFocus) modal._returnFocus.focus(); }catch(e){}
    openMenuEditor();
  }
};

// wire up admin command button (require auth)
const openEditorBtn = document.getElementById('openMenuEditor');
if (openEditorBtn) openEditorBtn.onclick = () => {
  authenticateAdmin(()=>{ setAdminMode(true); openMenuEditor(); });
};

function closeMenuEditor() {
  const modal = document.getElementById('adminPanelStatic');
  if(modal){ modal.classList.add('hidden'); }
}

// close menu editor on outside click
document.getElementById('adminPanelStatic').onclick = (ev) => {
  const modal = document.getElementById('adminPanelStatic');
  if (ev.target === modal) {
    closeMenuEditor();
  }
};

document.getElementById('closeMenu').onclick = ()=>{
  document.getElementById('menuModal').classList.add('hidden');
  play('click');
};
document.getElementById('searchBtn').onclick = () => {
  const filterText = document.getElementById('search').value; // Get the search input text
  console.log(`Search Triggered - Text: "${filterText}", Current Filter: "${currentFilter}"`);
  renderRestaurants(filterText, currentFilter); // Call rendering logic
  play('click');

};

document.getElementById('cartToggle').onclick = ()=> toggleCart();
document.getElementById('closeCart').onclick = ()=> toggleCart(false);

// Cart functions
function addToCart(menuId, restaurantId){
  const r = restaurants.find(rr=>rr.id===restaurantId);
  const item = r.menu.find(m=>m.id===menuId);
  if(!item) return;
  if(!cart[menuId]) cart[menuId] = { item, qty:0, restaurant: r.name };
  cart[menuId].qty += 1;
  persistCart();
  renderCart();
}

function persistCart(){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); }

// Ensure a print container exists in the document and return it.
function ensurePrintContainer(){
  let container = document.getElementById('printInvoice');
  if(!container){
    container = document.createElement('div');
    container.id = 'printInvoice';
    container.className = 'hidden';
    container.setAttribute('aria-hidden','true');
    container.style.position = 'fixed';
    container.style.left = '0';
    container.style.top = '0';
    container.style.width = '100%';
    container.style.height = '100%';
    container.style.background = '#fff';
    container.style.zIndex = '99999';
    container.style.overflow = 'auto';
    container.style.padding = '24px';
    document.body.appendChild(container);
  }
  return container;
}

// Simple debounce helper to avoid excessive re-renders during typing
function debounce(fn, wait){ let t = null; return function(...args){ clearTimeout(t); t = setTimeout(()=>fn.apply(this, args), wait); }; }

// Wire debounced search input to improve responsiveness
const _searchInput = document.getElementById('search');
if(_searchInput){
  const debounced = debounce(()=> renderRestaurants(_searchInput.value, currentFilter), 180);
  _searchInput.addEventListener('input', debounced);
}

function renderCart(){
  const container = document.getElementById('cartItems');
  container.innerHTML = '';
  const entries = Object.values(cart);
  const cartCountEl = document.getElementById('cartCount');
  if(entries.length === 0){
    container.innerHTML = `<div style="padding:20px;color:${getComputedStyle(document.documentElement).getPropertyValue('--muted')}">Cart is empty. Add items from a restaurant.</div>`;
    if(cartCountEl) cartCountEl.textContent = '0';
    updateTotals();
    return;
  }

  if(cartCountEl) cartCountEl.textContent = entries.reduce((s,e)=>s+e.qty,0);

  const frag = document.createDocumentFragment();
  entries.forEach(e=>{
    const row = document.createElement('div');
    row.className = 'cart-row';
    row.innerHTML = `
      <div>
        <div style="font-weight:700">${e.item.name}</div>
        <div style="font-size:0.85rem;color:var(--muted)">From ${e.restaurant}</div>
      </div>
      <div style="text-align:right">
        <div>₹${e.item.price * e.qty}</div>
        <div class="qty-controls" style="justify-content:flex-end;margin-top:6px">
          <button class="btn-small dec">-</button>
          <div style="min-width:24px;text-align:center">${e.qty}</div>
          <button class="btn-small inc">+</button>
        </div>
      </div>
    `;
    // attach handlers that update model and persist
    const incBtn = row.querySelector('.inc');
    const decBtn = row.querySelector('.dec');
    if(incBtn){ incBtn.addEventListener('click', ()=>{ e.qty++; persistCart(); renderCart(); play('click'); }); }
    if(decBtn){ decBtn.addEventListener('click', ()=>{ e.qty = Math.max(0, e.qty-1); if(e.qty===0){ delete cart[e.item.id]; } persistCart(); renderCart(); play('click'); }); }
    frag.appendChild(row);
  });
  container.appendChild(frag);
  updateTotals();
}

function updateTotals(){
  const entries = Object.values(cart);
  const subtotal = entries.reduce((s,e)=>s + e.item.price * e.qty, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;
  document.getElementById('subtotal').textContent = `₹${subtotal}`;
  document.getElementById('tax').textContent = `₹${tax}`;
  document.getElementById('total').textContent = `₹${total}`;
}

// cart toggle
function toggleCart(force){
  const sidebar = document.getElementById('cartSidebar');
  const isHidden = sidebar.classList.contains('hidden');
  const show = (typeof force === 'boolean') ? force : isHidden;
  if(show) { sidebar.classList.remove('hidden'); play('click'); } else { sidebar.classList.add('hidden'); play('click'); }
}

// Checkout is handled by the payment modal which calls `processPayment`.

// Developer shortcut: Ctrl+Alt+N — overwrite stored admin credentials
document.addEventListener('keydown', (ev) => {
  if (ev.shiftKey && ev.altKey && (ev.key === 'n' || ev.key === 'N')){
    ev.preventDefault();
    const ok = confirm('Developer: overwrite admin credentials? This will replace stored admin username and password. Continue?');
    if(!ok) return;
    const newUser = prompt('Enter new admin username (leave empty to hide):', '');
    const newPwd = prompt('Enter new admin password:', '');
    if(newPwd === null) { alert('Cancelled'); return; }
    if((newPwd||'').trim().length === 0){ alert('Password cannot be empty. Aborted.'); return; }
    try{
      setAdminUser((newUser||'').trim());
      setAdminPwd((newPwd||'').trim());
      alert('Admin credentials updated.');
    }catch(e){ console.error(e); alert('Failed to update credentials'); }
  }
});

function generateInvoiceHtml(){
  return `
  <html>
  <head><title>Invoice — NEW HOTEL</title>
  <style>
    body{font-family:Arial;padding:24px;color:#222}
    h1{color:${getComputedStyle(document.documentElement).getPropertyValue('--accent')||'#e53935'}}
    table{width:100%;border-collapse:collapse;margin-top:12px}
  </style>
  </head>
  <body>
    ${generateInvoiceFragment()}
  </body>
  </html>
  `;
}

// Return invoice inner HTML fragment (the `.invoice` content). If `rec` is
// supplied, uses that payment record; otherwise uses current `cart`.
function generateInvoiceFragment(rec){
  const entries = rec ? rec.items.map(i=>({ item: { name: i.name, price: i.price }, qty: i.qty })) : Object.values(cart);
  const subtotal = entries.reduce((s,e)=>s + e.item.price * e.qty, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;
  const now = rec ? new Date(rec.date).toLocaleString() : new Date().toLocaleString();
  let itemsHtml = entries.map(e=>`
    <tr>
      <td style="padding:8px;border-bottom:1px solid #eee">${e.item.name}</td>
      <td style="padding:8px;border-bottom:1px solid #eee;text-align:center">${e.qty}</td>
      <td style="padding:8px;border-bottom:1px solid #eee;text-align:right">₹${e.item.price}</td>
      <td style="padding:8px;border-bottom:1px solid #eee;text-align:right">₹${e.item.price*e.qty}</td>
    </tr>
  `).join('');

  return `
    <div class="invoice">
      <h1>NEW HOTEL — Invoice</h1>
      <div>Hotel: Local Hotel</div>
      <div>Date: ${now}</div>
      <table>
        <thead>
          <tr><th style="text-align:left">Item</th><th>Qty</th><th>Price</th><th>Total</th></tr>
        </thead>
        <tbody>
          ${itemsHtml}
        </tbody>
      </table>
      <div style="margin-top:18px;font-weight:700">Subtotal: ₹${subtotal}</div>
      <div>Tax (5%): ₹${tax}</div>
      <div style="font-size:1.15rem;margin-top:6px;font-weight:900">Grand Total: ₹${total}</div>
      <div style="margin-top:20px;color:gray">Thank you for ordering. This is a system-generated invoice.</div>
    </div>
  `;
}

/* ===== Payment methods + Admin controls (non-destructive add) ===== */

const PAYMENT_KEY = 'NEW_HOTEL_payments';
const ADMIN_PWD_KEY = 'NEW_HOTEL_admin_pwd';
const DEFAULT_ADMIN_PWD = 'ADMIN PASSWARD';
const ADMIN_USER_KEY = 'NEW_HOTEL_admin_user';
const DEFAULT_ADMIN_USER = 'nidhason';
const PAYMENT_METHODS = [
  { id: 'gpay', label: 'GPay (UPI)' },
  { id: 'store', label: 'Pay in Store' }
];

function getPayments(){ return JSON.parse(localStorage.getItem(PAYMENT_KEY) || '[]'); }
function savePayments(arr){ localStorage.setItem(PAYMENT_KEY, JSON.stringify(arr)); }
function getAdminPwd(){ return localStorage.getItem(ADMIN_PWD_KEY) || DEFAULT_ADMIN_PWD; }
function getAdminUser(){ return localStorage.getItem(ADMIN_USER_KEY) || DEFAULT_ADMIN_USER; }
function setAdminPwd(p){ localStorage.setItem(ADMIN_PWD_KEY, p); }
function setAdminUser(u){ localStorage.setItem(ADMIN_USER_KEY, u); }
const RESTAURANTS_KEY = 'NEW_HOTEL_restaurants';
function saveRestaurants(){ try{ localStorage.setItem(RESTAURANTS_KEY, JSON.stringify(restaurants)); }catch(e){} }
(function loadSavedRestaurants(){ try{ const s = localStorage.getItem(RESTAURANTS_KEY); if(s){ const parsed = JSON.parse(s); if(Array.isArray(parsed) && parsed.length) restaurants = parsed; } }catch(e){} })();

// Categories persistence
const CATEGORIES_KEY = 'NEW_HOTEL_categories';
let categoriesList = [];
function saveCategories(){ try{ localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categoriesList)); }catch(e){} }
(function loadSavedCategories(){ try{ const s = localStorage.getItem(CATEGORIES_KEY); if(s){ const parsed = JSON.parse(s); if(Array.isArray(parsed)) categoriesList = parsed; } }catch(e){} })();
// Initialize categoriesList from restaurants if empty
if(!Array.isArray(categoriesList) || categoriesList.length === 0){ const tmp = new Set(); restaurants.forEach(r=> (Array.isArray(r.categories)? r.categories:[]).forEach(c=> tmp.add(c))); categoriesList = Array.from(tmp); try{ saveCategories(); }catch(e){} }

// Ensure categoriesList includes any categories defined on restaurants (merge and persist)
try{
  const merged = new Set(Array.isArray(categoriesList) ? categoriesList : []);
  restaurants.forEach(r => (Array.isArray(r.categories)? r.categories:[]).forEach(c => merged.add(c)));
  const mergedArr = Array.from(merged);
  if(JSON.stringify(mergedArr) !== JSON.stringify(categoriesList)){
    categoriesList = mergedArr;
    try{ saveCategories(); }catch(e){}
  }
}catch(e){}

// Cleanup deprecated/unwanted categories (remove common variants of "fresh juices")
(function cleanupCategories(){
  try{
    const banned = ['snacks'];
    let changed = false;
    if(Array.isArray(categoriesList) && categoriesList.length){
      const filtered = categoriesList.filter(c => !banned.includes(String(c).toLowerCase()));
      if(filtered.length !== categoriesList.length){ categoriesList = filtered; changed = true; }
    }
    restaurants.forEach(r => {
      if(Array.isArray(r.categories) && r.categories.length){
        const f = r.categories.filter(c => !banned.includes(String(c).toLowerCase()));
        if(f.length !== r.categories.length){ r.categories = f; changed = true; }
      }
    });
    if(changed){ try{ saveCategories(); saveRestaurants(); }catch(e){} }
  }catch(e){}
})();

// Cuisines persistence
const CUISINES_KEY = 'NEW_HOTEL_cuisines';
let cuisinesList = [];
function saveCuisines(){ try{ localStorage.setItem(CUISINES_KEY, JSON.stringify(cuisinesList)); }catch(e){} }
(function loadSavedCuisines(){ try{ const s = localStorage.getItem(CUISINES_KEY); if(s){ const parsed = JSON.parse(s); if(Array.isArray(parsed)) cuisinesList = parsed; } }catch(e){} })();
// Initialize cuisinesList from restaurants if empty
if(!Array.isArray(cuisinesList) || cuisinesList.length === 0){ const tmpc = new Set(); restaurants.forEach(r=>{ if(r.cuisine) tmpc.add(r.cuisine); }); cuisinesList = Array.from(tmpc); try{ saveCuisines(); }catch(e){} }

// Compute payment totals by month and overall
function computePaymentSummary(payments){
  const totalsByMonth = {};
  payments.forEach(p=>{
    try{
      const d = new Date(p.date);
      const key = d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0');
      totalsByMonth[key] = (totalsByMonth[key] || 0) + (Number(p.total) || 0);
    }catch(e){}
  });
  const now = new Date();
  const currentKey = now.getFullYear() + '-' + String(now.getMonth()+1).padStart(2,'0');
  const currentMonthTotal = totalsByMonth[currentKey] || 0;
  const totalAll = Object.values(totalsByMonth).reduce((s,v)=>s+v,0);
  return { totalsByMonth, currentMonthTotal, totalAll };
}

/* show runtime payment chooser (separate from static markup) */
function showPaymentModal(){
  if(document.getElementById('paymentModalRuntime')){
    document.getElementById('paymentModalRuntime').classList.remove('hidden');
    return;
  }
  const modal = document.createElement('div');
  modal.id = 'paymentModalRuntime';
  modal.className = 'menu-modal';
  modal.style = 'justify-content:center';
  modal.innerHTML = `
    <div class="menu-panel" style="width:420px;max-width:95%;padding:14px;border-radius:10px;height:auto">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <h3 style="margin:0">Choose payment method</h3>
        <button id="closePaymentRuntime" style="background:transparent;border:none;cursor:pointer">✖</button>
      </div>
      <div id="paymentOptionsRuntime" style="display:flex;flex-direction:column;gap:10px"></div>
      <div style="display:flex;justify-content:flex-end;margin-top:12px">
        <button id="cancelPaymentRuntime" class="btn-small">Cancel</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const opts = modal.querySelector('#paymentOptionsRuntime');
  PAYMENT_METHODS.forEach(pm=>{
    const b = document.createElement('button');
    b.className = 'payment-method';
    b.style.cursor = 'pointer';
    b.innerHTML = `<strong>${pm.label}</strong><div style="font-size:0.9rem;color:var(--muted)">Select to proceed</div>`;
    b.onclick = ()=>{
      if(typeof play === 'function') try{ play('click'); }catch(e){}
      processPayment(pm.id);
      modal.remove();
    };
    opts.appendChild(b);
  });

  modal.querySelector('#closePaymentRuntime').onclick =
  modal.querySelector('#cancelPaymentRuntime').onclick = ()=> { modal.remove(); if(typeof play === 'function') try{ play('click'); }catch(e){} };
}

/* process payment: record, generate invoice, print and clear cart */
function processPayment(methodId){
  if(!cart || Object.keys(cart).length === 0){ alert('Cart is empty'); return; }

  const items = Object.values(cart).map(e=>({
    id: e.item.id, name: e.item.name, price: e.item.price, qty: e.qty, restaurant: e.restaurant
  }));
  const subtotal = items.reduce((s,i)=>s + i.price * i.qty, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  function finalizePayment(){
    const record = {
      id: 'pay_' + Date.now(),
      date: new Date().toISOString(),
      method: methodId,
      subtotal, tax, total,
      items
    };

    const all = getPayments();
    all.unshift(record);
    savePayments(all);

    // generate invoice using existing generator if present, else fallback
    let invoiceHtml = '';
    try{
      if(typeof generateInvoiceHtml === 'function'){
        invoiceHtml = generateInvoiceHtml(record) || generateInvoiceHtml();
      }
    }catch(e){}
    if(!invoiceHtml){
      invoiceHtml = `
        <html><head><title>Invoice</title></head><body style="font-family:Arial,Helvetica,sans-serif">
        <div class="invoice">
        <h2>NEW HOTEL — Invoice</h2>
        <div>Payment ID: ${record.id}</div>
        <div>Date: ${new Date(record.date).toLocaleString()}</div>
        <div>Method: ${record.method}</div><hr/>
        <div>${record.items.map(i=>`${i.qty}× ${i.name} @ ₹${i.price} = ₹${i.qty*i.price}`).join('<br/>')}</div>
        <hr/><div>Subtotal: ₹${record.subtotal}</div>
        <div>Tax: ₹${record.tax}</div>
        <div><strong>Total: ₹${record.total}</strong></div>
        </div>
        </body></html>
      `;
    }

    let canceled = false;

    // Render the invoice directly in a new tab and print it.
    try{
      const w = window.open('', '_blank');
      if(w){
        const cancelButton = document.createElement('button');
        cancelButton.textContent = 'Cancel Invoice';
        cancelButton.style.position = 'fixed';
        cancelButton.style.top = '10px';
        cancelButton.style.right = '10px';
        cancelButton.style.zIndex = '1000';
        cancelButton.style.padding = '10px';
        cancelButton.style.backgroundColor = '#f44336';
        cancelButton.style.color = '#fff';
        cancelButton.style.border = 'none';
        cancelButton.style.borderRadius = '5px';
        cancelButton.style.cursor = 'pointer';
        document.body.appendChild(cancelButton);

        cancelButton.onclick = () => {
          canceled = true;
          if(w) w.close();
          document.body.removeChild(cancelButton);
          alert('Invoice loading canceled.');
        };

        w.document.write(invoiceHtml);
        w.document.close();

        if (!canceled) {
          w.focus();
          w.print();
          w.close();
        }

        document.body.removeChild(cancelButton);
      } else {
        alert('Unable to open invoice. Please disable your popup blocker and try again.');
      }
    }catch(e){
      console.error('Error rendering invoice:', e);
    }

    // clear cart and persist/render
    cart = {};
    try { persistCart(); } catch (e) {}
    try { renderCart(); } catch (e) {}
    try { toggleCart(false); } catch (e) {}
    alert('Payment recorded (' + (methodId === 'gpay' ? 'GPay' : 'Pay in Store') + ').');
  }

  if(methodId === 'gpay'){
    // show QR modal instead of a simple confirm
    if(document.getElementById('gpayQrModal')){ document.getElementById('gpayQrModal').classList.remove('hidden'); return; }
    const modal = document.createElement('div');
    modal.id = 'gpayQrModal';
    modal.className = 'menu-modal';
    modal.style = 'justify-content:center';
    const upi = `upi://pay?pa=merchant@upi&pn=NEW HOTEL&am=${total}&cu=INR`;
    const localQr = 'assets/gpay-qr.svg';
    const qrUrl = localQr; // prefer local static QR image (fallback to dynamic generator can be added)
    modal.innerHTML = `
      <div class="menu-panel" style="width:420px;max-width:95%;padding:14px;border-radius:10px;height:auto">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
          <h3 style="margin:0">GPay — Scan to pay</h3>
          <button id="closeGpayQr" style="background:transparent;border:none;cursor:pointer">✖</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;align-items:center">
          <img src="qr.png" alt="GPay QR" style="width:260px;height:260px;border-radius:8px;border:1px solid #eee;background:#fff" />
          <input id="gpayUpiString" readonly value="${upi}" style="width:100%;padding:8px;border:1px solid var(--outline);border-radius:8px;background:transparent;text-align:center" />
          <div style="display:flex;gap:8px;justify-content:flex-end;width:100%">
            <button id="gpayCancel" class="btn-small">Cancel</button>
            <button id="gpayPaid" class="primary">Paid</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.querySelector('#closeGpayQr').onclick = ()=>{ modal.remove(); };
    modal.querySelector('#gpayCancel').onclick = ()=>{ modal.remove(); };
    modal.querySelector('#gpayPaid').onclick = ()=>{ modal.remove(); finalizePayment(); };
    return;
  } else {
    if(!confirm('Confirm Pay in Store?')) return;
    finalizePayment();
  }
}

/* ensure checkout shows payment modal first */
const checkoutBtn = document.getElementById('checkoutBtn');
if(checkoutBtn){
  checkoutBtn.onclick = () => {
    if(!cart || Object.keys(cart).length === 0){ alert('Cart is empty'); return; }
    showPaymentModal();
    if(typeof play === 'function') try{ play('click'); }catch(e){}
  };
}

/* Admin floating button and panel */
(function createAdminButton(){
  // If the element already exists in HTML, bind the click handler and ensure aria-hidden
  let btn = document.getElementById('adminControlBtn');
  if (btn) {
    try{ btn.onclick = ()=> openAdminPanel(false); }catch(e){}              // changed: require auth on click
    // Ensure aria-hidden and tabindex match the hidden class
    const isHidden = btn.classList.contains('hidden');
    btn.setAttribute('aria-hidden', isHidden ? 'true' : 'false');
    btn.setAttribute('tabindex', isHidden ? '-1' : '0');
    // Add keyboard activation (Enter / Space) once
    if (!btn._adminBound) {
      btn.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ' || ev.key === 'Spacebar') {
          ev.preventDefault();
          openAdminPanel(false);                                       // changed: require auth on keyboard activation
        }
      });
      btn._adminBound = true;
    }
    return;
  }

  // Otherwise create it at runtime (fallback)
  btn = document.createElement('button');
  btn.id = 'adminControlBtn';
  btn.title = 'Admin: Payment History';
  btn.textContent = 'Admin';
  btn.style = 'position:fixed;right:12px;top:12px;z-index:9999;padding:8px 10px;border-radius:8px;background:#111;color:#fff;border:none;cursor:pointer';
  btn.classList.add('hidden');
  btn.setAttribute('aria-hidden','true');
  btn.setAttribute('tabindex','-1');
  document.body.appendChild(btn);
  btn.onclick = ()=> openAdminPanel(false);                             // changed: require auth on click
  // keyboard activation
  btn.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' || ev.key === ' ' || ev.key === 'Spacebar'){
      ev.preventDefault();
      openAdminPanel(false);                                           // changed: require auth on keyboard activation
    }
  });
  btn._adminBound = true;
})();

function authenticateAdmin(onSuccess){
  if(document.getElementById('adminAuthModal')){ document.getElementById('adminAuthModal').classList.remove('hidden'); return; }
  const m = document.createElement('div');
  m.id = 'adminAuthModal';
  m.className = 'menu-modal';
  m.style = 'justify-content:center';
  m.innerHTML = `
    <div class="menu-panel" style="width:420px;max-width:95%;padding:14px;border-radius:10px;height:auto">
      <h3 style="margin:0 0 8px 0">Admin Login</h3>
      <div style="display:flex;flex-direction:column;gap:8px">
        <input id="adminAuthUser" placeholder="Username" value="" style="padding:8px;border:1px solid var(--outline);border-radius:8px;color:var(--text);background:transparent" />
        <div style="display:flex;gap:8px;align-items:center">
          <input id="adminAuthPwd" type="password" placeholder="Password" style="flex:1;padding:8px;border:1px solid #eee;border-radius:8px" />
          <button id="toggleAdminPwd" class="btn-small" type="button">Show</button>
        </div>
        <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:6px">
          <button id="adminAuthCancel" class="btn-small">Cancel</button>
          <button id="adminAuthSubmit" class="primary">Login</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(m);

  // focus username input for quick typing
  setTimeout(()=>{ try{ m.querySelector('#adminAuthUser').focus(); }catch(e){} }, 60);

  const pwdEl = m.querySelector('#adminAuthPwd');
  const toggle = m.querySelector('#toggleAdminPwd');
  toggle.onclick = ()=>{
    if(pwdEl.type === 'password'){ pwdEl.type = 'text'; toggle.textContent = 'Hide'; } else { pwdEl.type = 'password'; toggle.textContent = 'Show'; }
  };
  m.querySelector('#adminAuthCancel').onclick = ()=>{ m.remove(); };
  m.querySelector('#adminAuthSubmit').onclick = ()=>{
    const user = m.querySelector('#adminAuthUser').value || '';
    const pwd = m.querySelector('#adminAuthPwd').value || '';
    if(user !== getAdminUser()){ alert('Invalid username'); return; }
    if(pwd !== getAdminPwd()){ alert('Invalid password'); return; }
    try{ m.remove(); }catch(e){}
    if(typeof onSuccess === 'function') onSuccess();
  };
}

function buildAdminPanel(){
  // after successful auth, build the admin runtime panel
  const modal = document.createElement('div');
  modal.id = 'adminModalRuntime';
  modal.className = 'menu-modal';
  modal.style = 'justify-content:center';
  const storedUser = getAdminUser();
  const displayUser = (storedUser && storedUser !== DEFAULT_ADMIN_USER) ? storedUser : 'admin';
  modal.innerHTML = `
    <div class="menu-panel" style="width:760px;max-width:96%;padding:12px;border-radius:10px;height:auto">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <h3 style="margin:0">Admin — Payment History <span style="color:var(--muted);font-size:0.9rem">(${displayUser})</span></h3>
        <div style="display:flex;gap:8px">
          <button id="adminExport" class="btn-small">Export</button>
          <button id="adminClear" class="btn-small">Clear All</button>
          <button id="adminChangePW" class="btn-small">Change PW</button>
          <button id="adminClose" class="btn-small">Close</button>
        </div>
      </div>
      <div id="adminPaymentsList" style="display:flex;flex-direction:column;gap:8px;max-height:36vh;overflow:auto;padding-right:6px"></div>
      <hr/>
      <h4 style="margin:8px 0 6px 0">Menu Editor</h4>
      <div id="menuEditor" style="display:flex;flex-direction:column;gap:8px;max-height:40vh;overflow:auto;padding-right:6px"></div>
    </div>
  `;
  document.body.appendChild(modal);

  const list = modal.querySelector('#adminPaymentsList');
  const payments = getPayments();
  // show summary totals (current month & all time)
  const summary = computePaymentSummary(payments);
  const summaryEl = document.createElement('div');
  summaryEl.style = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:10px';
  const months = Object.keys(summary.totalsByMonth).sort().reverse().slice(0,6);
  const monthsHtml = months.map(k=>{ const [y,m] = k.split('-'); const label = `${y}-${m}`; return `<div style="font-size:0.85rem;color:var(--muted)">${label}: ₹${summary.totalsByMonth[k]}</div>`; }).join('');
  summaryEl.innerHTML = `
    <div style="font-weight:800">Payments — Current month: ₹${summary.currentMonthTotal}</div>
    <div style="text-align:right">
      <div style="font-weight:800">All time: ₹${summary.totalAll}</div>
      <div style="margin-top:4px;display:flex;gap:8px;justify-content:flex-end">${monthsHtml}</div>
    </div>
  `;
  list.parentElement.insertBefore(summaryEl, list);

  if(payments.length === 0){ list.innerHTML = '<div style="color:var(--muted)">No payments recorded.</div>'; }
  else payments.forEach(p=>{
    const el = document.createElement('div');
    el.className = 'admin-entry payment-method';
    el.innerHTML = `
      <div>
        <div style="font-weight:700">${p.id} — ${new Date(p.date).toLocaleString()}</div>
        <div style="color:var(--muted);font-size:0.9rem">Method: ${p.method} • Items: ${p.items.length}</div>
      </div>
      <div style="text-align:right">
        <div style="font-weight:800">₹${p.total}</div>
        <div style="margin-top:8px">
          <button data-id="${p.id}" class="adminView btn-small">View</button>
          <button data-id="${p.id}" class="adminDelete btn-small">Delete</button>
        </div>
      </div>
    `;
    list.appendChild(el);
  });

  // Menu editor rendering inside admin modal (reuse existing code)
  const editor = modal.querySelector('#menuEditor');
  function renderMenuEditor(){
    editor.innerHTML = '';
    restaurants.forEach((r, ri)=>{
      const card = document.createElement('div');
      card.className = 'admin-entry';
      card.innerHTML = `
        <div class="meta" style="flex:1">
          <div style="font-weight:700">${r.name}</div>
          <div style="color:var(--muted);font-size:0.9rem">${r.cuisine} • ${r.menu.length} items</div>
        </div>
        <div class="admin-actions">
          <button class="editMenu btn-small" data-ri="${ri}">Edit</button>
        </div>
      `;
      editor.appendChild(card);
    });

    editor.querySelectorAll('.editMenu').forEach(btn=>{
      btn.onclick = ()=>{
        const ri = Number(btn.dataset.ri);
        const r = restaurants[ri];
        const form = document.createElement('div');
        form.style = 'background:var(--card);padding:10px;border-radius:8px;border:1px solid #eee';
        form.innerHTML = `
          <div style="display:flex;gap:8px;margin-bottom:8px">
            <input class="admin-rt-name" value="${r.name}" style="flex:1;padding:6px"/>
            <input class="admin-rt-cuisine" value="${r.cuisine}" style="width:140px;padding:6px"/>
          </div>
          <div style="display:flex;gap:8px;margin-bottom:8px;align-items:center">
            <img class="admin-item-image-preview" src="${r.image || ''}" alt="preview" style="width:64px;height:64px;object-fit:cover;border-radius:8px;border:1px solid #eee;margin-right:8px" />
            <div style="flex:1;display:flex;flex-direction:column;gap:6px">
              <input type="file" accept="image/*" class="admin-rt-image-file" />
              <input class="admin-rt-image" type="hidden" value="${r.image || ''}" />
              <input class="admin-rt-categories" value="${Array.isArray(r.categories)? r.categories.join(', ') : (r.categories||'')}" placeholder="categories (comma separated)" style="padding:6px" />
              <div style="display:flex;gap:8px"><button class="btn-small removeImage">Remove Image</button></div>
            </div>
          </div>
          <div class="admin-items"></div>
          <div style="display:flex;gap:8px;margin-top:8px">
            <button class="btn-small saveRt">Save</button>
            <button class="btn-small cancelRt">Cancel</button>
            <button class="btn-small addRtItem">Add Item</button>
          </div>
        `;
        btn.parentElement.parentElement.replaceWith(form);

        const fileInput = form.querySelector('.admin-rt-image-file');
        const preview = form.querySelector('.admin-item-image-preview');
        const hiddenImg = form.querySelector('.admin-rt-image');
        if(fileInput){
          fileInput.addEventListener('change', (ev)=>{
            const f = ev.target.files && ev.target.files[0];
            if(!f) return;
            const reader = new FileReader();
            reader.onload = ()=>{ try{ hiddenImg.value = reader.result; preview.src = reader.result; }catch(e){} };
            reader.readAsDataURL(f);
          });
        }
        const removeBtn = form.querySelector('.removeImage'); if(removeBtn){ removeBtn.onclick = ()=>{ hiddenImg.value = ''; preview.src = ''; }; }

        const itemsContainer = form.querySelector('.admin-items');
        function renderItems(){ itemsContainer.innerHTML = ''; r.menu.forEach((it, mi)=>{ const row = document.createElement('div'); row.style = 'display:flex;gap:8px;align-items:center;margin-bottom:6px'; row.innerHTML = `<input class="admin-item-name" value="${it.name}" style="flex:1;padding:6px"/><input class="admin-item-price" value="${it.price}" style="width:100px;padding:6px"/><button class="btn-small delItem" data-mi="${mi}">Delete</button>`; itemsContainer.appendChild(row); row.querySelector('.admin-item-name').oninput = (e)=> r.menu[mi].name = e.target.value; row.querySelector('.admin-item-price').oninput = (e)=> r.menu[mi].price = Number(e.target.value) || 0; row.querySelector('.delItem').onclick = ()=>{ r.menu.splice(mi,1); renderItems(); }; }); }
        renderItems();

        form.querySelector('.addRtItem').onclick = ()=>{ r.menu.push({ id: 'm'+Date.now(), name: 'New Item', price: 0, veg: true, desc: '' }); renderItems(); };
        form.querySelector('.cancelRt').onclick = ()=> { renderMenuEditor(); };
        form.querySelector('.saveRt').onclick = ()=>{
          r.name = form.querySelector('.admin-rt-name').value;
          r.cuisine = form.querySelector('.admin-rt-cuisine').value;
          const imgVal = form.querySelector('.admin-rt-image').value || '';
          const catVal = form.querySelector('.admin-rt-categories').value || '';
          r.image = imgVal;
          const cats = catVal.split(',').map(s=>s.trim()).filter(Boolean);
          r.categories = cats.length ? cats : (r.categories || ['uncategorized']);
          saveRestaurants(); renderCategories(); renderRestaurants(document.getElementById('search').value, currentFilter); alert('Restaurant menu saved'); renderMenuEditor();
        };
      };
    });
  }
  renderMenuEditor();

  modal.querySelector('#adminClose').onclick = ()=> { modal.remove(); if(typeof play === 'function') try{ play('click'); }catch(e){} };
  modal.querySelector('#adminExport').onclick = ()=>{ const data = JSON.stringify(getPayments(), null, 2); const blob = new Blob([data], {type:'application/json'}); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'payment_history.json'; a.click(); URL.revokeObjectURL(url); };
  modal.querySelector('#adminClear').onclick = ()=>{ if(confirm('Clear all payment history?')){ savePayments([]); modal.remove(); alert('Cleared'); } };
  modal.querySelector('#adminChangePW').onclick = ()=>{ const newp = prompt('Enter new admin password:'); if(newp){ setAdminPwd(newp); alert('Password updated'); } };

  modal.querySelectorAll('.adminView').forEach(b=>{ b.onclick = ()=>{ const id = b.dataset.id; const rec = payments.find(x=>x.id===id); if(!rec) return alert('Record not found'); const details = rec.items.map(i=>`${i.qty}× ${i.name} @₹${i.price} = ₹${i.qty*i.price}`).join('\n'); alert(`Payment ${rec.id}\nDate: ${new Date(rec.date).toLocaleString()}\nMethod: ${rec.method}\n\nItems:\n${details}\n\nSubtotal: ₹${rec.subtotal}\nTax: ₹${rec.tax}\nTotal: ₹${rec.total}`); }; });

  modal.querySelectorAll('.adminDelete').forEach(b=>{ b.onclick = ()=>{ const id = b.dataset.id; if(!confirm('Delete this payment record?')) return; const filtered = getPayments().filter(p=>p.id !== id); savePayments(filtered); modal.remove(); openAdminPanel(); }; });
}

function openAdminPanel(skipAuth){
  if(skipAuth){
    try{ setAdminMode(true); buildAdminPanel(); if(typeof play === 'function') try{ play('click'); }catch(e){} }catch(e){ console.error(e); }
  } else {
    authenticateAdmin(()=>{
      try{ setAdminMode(true); buildAdminPanel(); }catch(e){ console.error(e); }
    });
  }
}

// enable developer cheat by default
window.DEV_CHEAT = true;

// Expose developer command (cheat) and a single key-buffer for "wsad" only
window.wsad = function(){
	try{
		if(!window.DEV_CHEAT){
			alert('Developer cheat is disabled');
			return;
		}
		// Cheat-code: open admin panel without authentication
		openAdminPanel(true);
	}catch(e){
		console.error(e);
	}
};

// lightweight key-buffer to open dev-mode by typing "wsad" (removed "dslr" toggle)
(function(){
	let buf = '';
	window.addEventListener('keydown', (ev)=>{
		try{
			const k = (ev.key || '').toLowerCase();
			if(k.length !== 1) return;
			buf += k;
			if(buf.endsWith('wsad')){
				window.wsad();
				buf = '';
			}
			if(buf.length > 32) buf = buf.slice(-32);
		}catch(e){}
	});
})();

// initial render
renderCategories();
renderRestaurants();
renderCart();
// populate static admin area so HTML placeholders are usable without runtime modal
function populateStaticAdmin(){
  try{
    const payments = getPayments();
    const summary = computePaymentSummary(payments);
    const curEl = document.getElementById('adminCurrentMonthTotal');
    const allEl = document.getElementById('adminAllTimeTotal');
    const recentEl = document.getElementById('adminRecentMonths');
    const paymentsEl = document.getElementById('adminPaymentsStatic');
    const menuEditorStatic = document.getElementById('menuEditorStatic');
    if(curEl) curEl.textContent = '₹' + summary.currentMonthTotal;
    if(allEl) allEl.textContent = '₹' + summary.totalAll;
    if(recentEl){
      recentEl.innerHTML = '';
      Object.keys(summary.totalsByMonth).sort().reverse().slice(0,6).forEach(k=>{
        const b = document.createElement('div'); b.className='month-badge'; b.textContent = `${k}: ₹${summary.totalsByMonth[k]}`; recentEl.appendChild(b);
      });
    }
    if(paymentsEl){
      paymentsEl.innerHTML = '';
      if(payments.length===0){ paymentsEl.innerHTML = '<div style="color:var(--muted)">No payments recorded.</div>'; }
      else payments.forEach(p=>{
        const row = document.createElement('div'); row.style='display:flex;justify-content:space-between;align-items:center;padding:8px;border-bottom:1px solid #f1f1f1';
        row.innerHTML = `<div><div style="font-weight:700">${p.id} — ${new Date(p.date).toLocaleString()}</div><div style="color:var(--muted);font-size:0.9rem">Method: ${p.method} • Items: ${p.items.length}</div></div><div style="text-align:right"><div class="total-amount">₹${p.total}</div></div>`;
        paymentsEl.appendChild(row);
      });
    }

    // menu editor static population
    if(menuEditorStatic){
      menuEditorStatic.innerHTML = '';
      restaurants.forEach((r, ri)=>{
        const entry = document.createElement('div'); entry.className='admin-entry';
        entry.innerHTML = `
          <div class="meta"><div style="font-weight:700">${r.name}</div><div style="color:var(--muted);font-size:0.9rem">${r.cuisine} • ${r.menu.length} items</div></div>
          <div class="admin-actions"><button class="editMenuStatic btn-small" data-ri="${ri}">Edit</button></div>`;
        menuEditorStatic.appendChild(entry);
      });

      // bind static edit buttons
      menuEditorStatic.querySelectorAll('.editMenuStatic').forEach(btn=>{
        btn.onclick = ()=>{
          const ri = Number(btn.dataset.ri); const r = restaurants[ri];
          const form = document.createElement('div'); form.style='background:var(--card);padding:10px;border-radius:8px;border:1px solid #eee;margin-bottom:8px';
          form.innerHTML = `
            <div style="display:flex;gap:8px;margin-bottom:8px">
              <input class="admin-rt-name" value="${r.name}" style="flex:1;padding:6px"/>
              <input class="admin-rt-cuisine" value="${r.cuisine}" style="width:140px;padding:6px"/>
            </div>
            <div style="display:flex;gap:8px;margin-bottom:8px;align-items:center">
              <img class="admin-item-image-preview" src="${r.image||''}" alt="preview" style="width:64px;height:64px;object-fit:cover;border-radius:8px;border:1px solid #eee;margin-right:8px" />
              <div style="flex:1;display:flex;flex-direction:column;gap:6px">
                <input type="file" accept="image/*" class="admin-rt-image-file" />
                <input class="admin-rt-image" type="hidden" value="${r.image||''}" />
                <input class="admin-rt-categories" value="${Array.isArray(r.categories)? r.categories.join(', '):(r.categories||'')}" placeholder="categories (comma separated)" style="padding:6px" />
                <div style="display:flex;gap:8px"><button class="btn-small removeImage">Remove Image</button></div>
              </div>
            </div>
            <div class="admin-items"></div>
            <div style="display:flex;gap:8px;margin-top:8px">
              <button class="btn-small saveRtStatic">Save</button>
              <button class="btn-small cancelRtStatic">Cancel</button>
              <button class="btn-small addRtItemStatic">Add Item</button>
            </div>
          `;
          btn.parentElement.parentElement.replaceWith(form);

          const fileInput = form.querySelector('.admin-rt-image-file');
          const preview = form.querySelector('.admin-item-image-preview');
          const hiddenImg = form.querySelector('.admin-rt-image');
          if(fileInput){ fileInput.addEventListener('change', (ev)=>{ const f = ev.target.files && ev.target.files[0]; if(!f) return; const reader = new FileReader(); reader.onload = ()=>{ hiddenImg.value = reader.result; preview.src = reader.result; }; reader.readAsDataURL(f); }); }
          const removeBtn = form.querySelector('.removeImage'); if(removeBtn) removeBtn.onclick = ()=>{ hiddenImg.value = ''; preview.src = ''; };

          const itemsContainer = form.querySelector('.admin-items');
          function renderItems(){ itemsContainer.innerHTML = ''; r.menu.forEach((it,mi)=>{ const row = document.createElement('div'); row.style='display:flex;gap:8px;align-items:center;margin-bottom:6px'; row.innerHTML = `<input class="admin-item-name" value="${it.name}" style="flex:1;padding:6px"/><input class="admin-item-price" value="${it.price}" style="width:100px;padding:6px"/><button class="btn-small delItem" data-mi="${mi}">Delete</button>`; itemsContainer.appendChild(row); row.querySelector('.admin-item-name').oninput = (e)=> r.menu[mi].name = e.target.value; row.querySelector('.admin-item-price').oninput = (e)=> r.menu[mi].price = Number(e.target.value) || 0; row.querySelector('.delItem').onclick = ()=>{ r.menu.splice(mi,1); renderItems(); }; }); }
          renderItems();

          form.querySelector('.addRtItemStatic').onclick = ()=>{ r.menu.push({ id: 'm'+Date.now(), name: 'New Item', price:0, veg:true, desc:'' }); renderItems(); };
          form.querySelector('.cancelRtStatic').onclick = ()=> populateStaticAdmin();
          form.querySelector('.saveRtStatic').onclick = ()=>{
            r.name = form.querySelector('.admin-rt-name').value; r.cuisine = form.querySelector('.admin-rt-cuisine').value;
            const imgVal = form.querySelector('.admin-rt-image').value || ''; const catVal = form.querySelector('.admin-rt-categories').value || '';
            r.image = imgVal; const cats = catVal.split(',').map(s=>s.trim()).filter(Boolean); r.categories = cats.length ? cats : (r.categories || ['uncategorized']);
            saveRestaurants(); renderCategories(); renderRestaurants(document.getElementById('search').value, currentFilter); alert('Restaurant menu saved'); populateStaticAdmin();
          };
        };
      });
    }

    // wire static admin controls
    const exp = document.getElementById('exportPaymentsStatic'); if(exp) exp.onclick = ()=>{ const data = JSON.stringify(getPayments(),null,2); const blob = new Blob([data],{type:'application/json'}); const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download='payment_history.json'; a.click(); URL.revokeObjectURL(url); };
    const cl = document.getElementById('clearPaymentsStatic'); if(cl) cl.onclick = ()=>{ if(confirm('Clear all payment history?')){ savePayments([]); populateStaticAdmin(); alert('Cleared'); } };
    const closeBtn = document.getElementById('closeAdminStatic'); if(closeBtn) closeBtn.onclick = ()=>{ document.getElementById('adminPanelStatic').classList.add('hidden'); };
  }catch(e){ console.error('populateStaticAdmin', e); }
}

// call once to initialize static admin placeholders
populateStaticAdmin();
// --- Search suggestions: wire input and implement renderer ---
(function(){
  const searchEl = document.getElementById('search');
  if(!searchEl) return;

  function createContainer(){
    let c = document.getElementById('searchSuggestions');
    if(c) return c;
    c = document.createElement('div');
    c.id = 'searchSuggestions';
    c.setAttribute('role','listbox');
    c.className = 'hidden';
    // position inside search-area
    const parent = searchEl.parentElement;
    parent.style.position = parent.style.position || 'relative';
    parent.appendChild(c);
    return c;
  }

  function render(q){
    const container = createContainer();
    const v = (q||'').trim().toLowerCase();
    container.innerHTML = '';
    if(!v){ container.classList.add('hidden'); return; }
    const results = [];
    restaurants.forEach(r => r.menu.forEach(it => {
      if(it.name.toLowerCase().includes(v) || (it.desc||'').toLowerCase().includes(v)) results.push({r, it});
    }));
    if(results.length === 0){ container.classList.add('hidden'); return; }
    results.slice(0,8).forEach(res => {
      const row = document.createElement('div'); row.className = 'suggestion-row';
      row.innerHTML = `<div class="s-thumb">${res.it.image ? `<img src="${res.it.image}" alt="${res.it.name}" />` : `<div class="s-init">${res.it.name[0]}</div>`}</div><div class="s-meta"><div class="s-name">${res.it.name}</div><div class="s-restaurant">${res.r.name}</div></div>`;
      row.onclick = ()=>{
        container.classList.add('hidden');
        openMenu(res.r.id);
        setTimeout(()=>{
          try{
            const menuList = document.getElementById('menuList');
            const node = menuList.querySelector(`[data-menuid="${res.it.id}"]`);
            if(node){ node.scrollIntoView({behavior:'smooth',block:'center'}); node.classList.add('suggest-highlight'); setTimeout(()=>node.classList.remove('suggest-highlight'),1400); }
          }catch(e){}
        },120);
      };
      container.appendChild(row);
    });
    container.classList.remove('hidden');
  }

  searchEl.addEventListener('input', (e)=> render(e.target.value));
  searchEl.addEventListener('focus', (e)=> { if(e.target.value) render(e.target.value); });
  document.addEventListener('click', (ev)=>{ const c = document.getElementById('searchSuggestions'); if(!c) return; if(!searchEl.contains(ev.target) && !c.contains(ev.target)) c.classList.add('hidden'); });
  document.getElementById('searchBtn')?.addEventListener('click', ()=>{ const c = document.getElementById('searchSuggestions'); if(c) c.classList.add('hidden'); });
})();
// Secret admin shortcut: Ctrl+Shift+Z (press together)
// Toggles visibility of the hidden admin control button (`adminControlBtn`).
(function adminSequenceToggle(){
  window.addEventListener('keydown', (e) => {
    try{
      if (e.ctrlKey && e.shiftKey && (e.key || '').toLowerCase() === 'z') {
        const btn = document.getElementById('adminControlBtn');
        if (btn) {
            btn.classList.toggle('hidden');
            const hiddenNow = btn.classList.contains('hidden');
            btn.setAttribute('aria-hidden', hiddenNow ? 'true' : 'false');
            btn.setAttribute('tabindex', hiddenNow ? '-1' : '0');
            if (!hiddenNow) btn.focus();
            try{ if(!hiddenNow) localStorage.setItem('NEW_HOTEL_admin_allowed','1'); else localStorage.removeItem('NEW_HOTEL_admin_allowed'); }catch(err){}
            e.preventDefault();
          }
      }
    }catch(err){}
  });
})();

// On load: hide admin links by default unless the admin-allowed flag is set
document.addEventListener('DOMContentLoaded', ()=>{
  try{
    const adminModeOn = localStorage.getItem('NEW_HOTEL_admin_mode') === '1';
    // show admin links only when authenticated admin-mode is ON
    document.querySelectorAll('.admin-link').forEach(a=>{ a.style.display = adminModeOn ? '' : 'none'; });
    const ctrl = document.getElementById('adminControlBtn');
    if(ctrl){ const hiddenNow = false; /* control button visibility remains managed by secret sequence */ ctrl.classList.toggle('hidden', ctrl.classList.contains('hidden')); ctrl.setAttribute('aria-hidden', ctrl.classList.contains('hidden') ? 'true' : 'false'); ctrl.setAttribute('tabindex', ctrl.classList.contains('hidden') ? '-1' : '0'); }
  }catch(e){}
});

// New: Shift+Alt+C to explicitly disable admin mode (developer toggle off)
window.addEventListener('keydown', (e)=>{
  try{
    if(e.shiftKey && e.altKey && (e.key || '').toLowerCase() === 'c'){
      setAdminMode(false);
      alert('Admin mode disabled');
      e.preventDefault();
    }
  }catch(err){}
});

// small UX: search Enter key triggers
document.getElementById('search').addEventListener('keydown', (e)=>{ if(e.key==='Enter'){ document.getElementById('searchBtn').click(); } });

// small onboarding animation
document.getElementById('brand').animate([{transform:'translateY(-6px)', opacity:0},{transform:'translateY(0)',opacity:1}],{duration:400,easing:'ease-out'});

// Accessibility: close modal on ESC
document.addEventListener('keydown', (e)=>{
  if(e.key==='Escape'){
    document.getElementById('menuModal').classList.add('hidden');
    document.getElementById('cartSidebar').classList.add('hidden');
  }
});
/* === КОШИК === */
const cart = {};

const cartBtn     = document.getElementById('cartBtn');
const cartCount   = document.getElementById('cartCount');
const cartOverlay = document.getElementById('cartOverlay');
const cartDrawer  = document.getElementById('cartDrawer');
const cartClose   = document.getElementById('cartClose');
const cartItems   = document.getElementById('cartItems');
const cartFooter  = document.getElementById('cartFooter');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartTotal    = document.getElementById('cartTotal');

function openCart() {
  cartDrawer.classList.add('open');
  cartOverlay.classList.add('open');
}
function closeCart() {
  cartDrawer.classList.remove('open');
  cartOverlay.classList.remove('open');
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

function renderCart() {
  const keys = Object.keys(cart);
  const totalQty = keys.reduce((s, k) => s + cart[k].qty, 0);
  cartCount.textContent = totalQty;

  if (keys.length === 0) {
    cartItems.innerHTML = '<p class="cart-empty">Кошик порожній 🧺</p>';
    cartFooter.style.display = 'none';
    return;
  }

  cartFooter.style.display = 'block';
  let subtotal = 0;

  cartItems.innerHTML = keys.map(name => {
    const item = cart[name];
    subtotal += item.price * item.qty;
    const emoji = getEmoji(name);
    return `
      <div class="cart-item">
        <div class="cart-item__emoji">${emoji}</div>
        <div class="cart-item__info">
          <p class="cart-item__name">${name}</p>
        </div>
        <div class="cart-qty">
          <button data-action="dec" data-name="${name}">−</button>
          <span>${item.qty}</span>
          <button data-action="inc" data-name="${name}">+</button>
        </div>
        <p class="cart-item__price">${item.price * item.qty} грн</p>
      </div>`;
  }).join('');

  cartSubtotal.textContent = subtotal + ' грн';
  cartTotal.textContent = (subtotal + 49) + ' грн';

  cartItems.querySelectorAll('[data-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.name;
      if (btn.dataset.action === 'inc') {
        cart[name].qty++;
      } else {
        cart[name].qty--;
        if (cart[name].qty <= 0) delete cart[name];
      }
      renderCart();
    });
  });
}

function getEmoji(name) {
  const map = {
    'Житній хліб': '🍞',
    'Круасан мигдаль': '🥐',
    'Торт Медовик': '🎂',
    'Капкейк Ванільний': '🧁',
    'Французький багет': '🥖',
    'Печиво шоколадне': '🍪',
    'Тірамісу': '🍰',
  };
  return map[name] || '🍞';
}

document.querySelectorAll('.btn-add').forEach(btn => {
  btn.addEventListener('click', () => {
    const name  = btn.dataset.name;
    const price = parseInt(btn.dataset.price);
    if (cart[name]) {
      cart[name].qty++;
    } else {
      cart[name] = { price, qty: 1 };
    }

    btn.textContent = '✓ Додано!';
    btn.style.background = '#4caf6e';
    btn.style.color = '#fff';
    setTimeout(() => {
      btn.textContent = '+ Додати';
      btn.style.background = '';
      btn.style.color = '';
    }, 1000);

    renderCart();
    openCart();
  });
});

/* === ФІЛЬТР ЗА КАТЕГОРІЄЮ === */
document.querySelectorAll('.cat-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('cat-chip--active'));
    chip.classList.add('cat-chip--active');

    const cat = chip.dataset.cat;
    document.querySelectorAll('.product-card').forEach(card => {
      card.style.display = (cat === 'all' || card.dataset.cat === cat) ? '' : 'none';
    });
  });
});

/* === ПОШУК === */
document.getElementById('searchInput').addEventListener('input', function () {
  const q = this.value.toLowerCase();
  document.querySelectorAll('.product-card').forEach(card => {
    const name = card.querySelector('.product-card__name').textContent.toLowerCase();
    card.style.display = name.includes(q) ? '' : 'none';
  });
});

/* === ПЕРЕМИКАЧ УЛЮБЛЕНИХ === */
document.querySelectorAll('.fav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('fav-btn--active');
    btn.textContent = btn.classList.contains('fav-btn--active') ? '♥' : '♡';
  });
});

/* === ПІДСВІЧУВАННЯ АКТИВНОГО ПУНКТУ НАВІГАЦІЇ === */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.fontWeight = link.getAttribute('href') === '#' + entry.target.id ? '700' : '500';
        link.style.color = link.getAttribute('href') === '#' + entry.target.id ? 'var(--brown-dark)' : '';
      });
    }
  });
}, { threshold: .4 });

sections.forEach(s => observer.observe(s));

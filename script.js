const products = [...document.querySelectorAll('.product')];
let cart = [];
let favorites = new Set();
const toast = document.getElementById('toast');

function notify(t) {
  toast.textContent = t;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2200);
}

document.querySelectorAll('.filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    products.forEach(p => {
      p.style.display = (btn.dataset.filter === 'Все' || p.dataset.category === btn.dataset.filter) ? '' : 'none';
    });
  });
});

document.querySelectorAll('.category-card').forEach(c => {
  c.addEventListener('click', () => {
    const f = c.dataset.category;
    
    document.querySelectorAll('.filter').forEach(b => {
      b.classList.toggle('active', b.dataset.filter === f);
    });
    
    products.forEach(p => {
      p.style.display = (p.dataset.category === f) ? '' : 'none';
    });
  });
});

products.forEach(p => {
  p.querySelector('.add-cart').addEventListener('click', () => {
    cart.push({
      name: p.dataset.name,
      price: p.querySelector('.product-info > b').textContent
    });
    
    document.getElementById('cartCount').textContent = cart.length;
    notify('Добавлено в корзину ♡');
  });
  
  p.querySelector('.heart').addEventListener('click', e => {
    const b = e.currentTarget;
    const name = p.dataset.name;
    
    if (favorites.has(name)) {
      favorites.delete(name);
      b.classList.remove('selected');
      b.textContent = '♡';
    } else {
      favorites.add(name);
      b.classList.add('selected');
      b.textContent = '♥';
    }
    
    document.getElementById('favCount').textContent = favorites.size;
    notify(favorites.has(name) ? 'Добавлено в избранное' : 'Удалено из избранного');
  });
});

const drawer = document.getElementById('drawer');
const overlay = document.getElementById('overlay');

function openDrawer(type) {
  document.getElementById('drawerTitle').textContent = (type === 'cart') ? 'Корзина' : 'Избранное';
  
  const body = document.getElementById('drawerBody');
  const foot = document.getElementById('drawerFoot');
  
  if (type === 'cart') {
    body.innerHTML = cart.length
      ? cart.map((x, i) => `
        <div class="drawer-item">
          <span>${x.name}<br><b>${x.price}</b></span>
          <button onclick="removeCart(${i})">Удалить</button>
        </div>
      `).join('')
      : 'Корзина пока пуста ♡';
      
    foot.innerHTML = cart.length
      ? `<b>Товаров: ${cart.length}</b>
         <button class="button button-dark" onclick="notify('')">
           Перейти к оформлению ↗
         </button>`
      : '';
  } else {
    body.innerHTML = favorites.size
      ? [...favorites].map(n => `
        <div class="drawer-item">
          ${n}<span>♡</span>
        </div>
      `).join('')
      : 'В избранном пока пусто ♡';
      
    foot.innerHTML = '';
  }
  
  drawer.classList.add('open');
  overlay.classList.add('show');
}

window.removeCart = i => {
  cart.splice(i, 1);
  document.getElementById('cartCount').textContent = cart.length;
  openDrawer('cart');
};

document.getElementById('cartToggle').onclick = () => openDrawer('cart');
document.getElementById('favToggle').onclick = () => openDrawer('fav');
document.getElementById('closeDrawer').onclick = closeDrawer;
overlay.onclick = closeDrawer;

function closeDrawer() {
  drawer.classList.remove('open');
  overlay.classList.remove('show');
}

document.getElementById('searchToggle').onclick = () => document.getElementById('searchbar').classList.toggle('show');

function search() {
  const q = document.getElementById('searchInput').value.toLowerCase();
  let n = 0;
  
  products.forEach(p => {
    const show = p.dataset.name.toLowerCase().includes(q) || p.dataset.category.toLowerCase().includes(q);
    p.style.display = show ? '' : 'none';
    if (show) n++;
  });
  
  document.querySelectorAll('.filter').forEach(b => b.classList.toggle('active', b.dataset.filter === 'Всё'));
  document.getElementById('products').scrollIntoView();
  
  if (!n) {
    notify('Ничего не найдено — попробуй другой запрос');
  }
}

document.getElementById('searchGo').onclick = search;
document.getElementById('searchInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') search();
});

document.querySelector('.menu-toggle').onclick = () => document.querySelector('.nav').classList.toggle('open');
document.querySelectorAll('.nav a').forEach(a => a.onclick = () => document.querySelector('.nav').classList.remove('open'));

document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  notify('Спасибо!');
  e.target.reset();
});

// app.js - يتحكم في تحميل المنتجات وعرضها وتنسيق الأسعار
const PHONE_DISPLAY = '0914633517';
const PHONE_INTL = '218914633517'; // for wa.me (no +, no leading 0)

function formatPrice(amount){
  try{
    return new Intl.NumberFormat('ar-LY', { style: 'currency', currency: 'LYD' }).format(amount);
  }catch(e){
    // fallback
    return amount + ' LYD';
  }
}

async function loadProducts(){
  const res = await fetch('products.json');
  const products = await res.json();
  renderProducts(products);
  setupWhatsAppHeader();
}

function setupWhatsAppHeader(){
  const a = document.getElementById('whatsapp-header');
  const text = encodeURIComponent(`مرحباً INCITY، أريد الاستفسار`);
  a.href = `https://wa.me/${PHONE_INTL}?text=${text}`;
  a.target = '_blank';
}

function renderProducts(products){
  const container = document.getElementById('products');
  container.innerHTML = '';
  products.forEach(p => {
    const card = document.createElement('article');
    card.className = 'card';

    const img = document.createElement('img');
    img.src = p.image || 'images/placeholder.jpg';
    img.alt = p.name;

    const h3 = document.createElement('h3');
    h3.textContent = p.name;

    const price = document.createElement('div');
    price.className = 'price';
    price.textContent = formatPrice(p.price);

    const actions = document.createElement('div');
    actions.className = 'actions';

    const orderBtn = document.createElement('a');
    orderBtn.className = 'btn';
    orderBtn.textContent = 'اطلب عبر واتساب';
    orderBtn.href = makeWhatsAppLink(p);
    orderBtn.target = '_blank';

    const infoBtn = document.createElement('a');
    infoBtn.className = 'small';
    infoBtn.textContent = 'عرض';
    infoBtn.href = '#';

    actions.appendChild(orderBtn);
    actions.appendChild(document.createTextNode(' '));
    actions.appendChild(infoBtn);

    card.appendChild(img);
    card.appendChild(h3);
    card.appendChild(price);
    card.appendChild(actions);

    container.appendChild(card);
  });
}

function makeWhatsAppLink(product){
  const qty = 1;
  const msg = `طلب%20من%20INCITY%0Aاسم%20المنتج:%20${encodeURIComponent(product.name)}%0Aالكمية:%20${qty}%0Aالسعر:%20${encodeURIComponent(formatPrice(product.price))}%0Aالرقم:%20${PHONE_DISPLAY}`;
  return `https://wa.me/${PHONE_INTL}?text=${msg}`;
}

// init
loadProducts().catch(err=>{
  console.error(err);
  document.getElementById('products').innerHTML = '<p>حدث خطأ عند تحميل المنتجات.</p>';
});

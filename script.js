// Katalog filtrlari
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;

    cards.forEach(card => {
      if (cat === 'all' || card.dataset.cat === cat) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// "Tanlash" tugmasi bosilganda formadagi modelni avtomatik tanlash
const selectButtons = document.querySelectorAll('.select-model');
const modelSelect = document.getElementById('model');

selectButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const chosenModel = btn.dataset.model;
    if (modelSelect) {
      modelSelect.value = chosenModel;
    }
    document.getElementById('buyurtma').scrollIntoView({ behavior: 'smooth' });
  });
});

// Buyurtma formasini order.php orqali MySQL bazaga yuborish
const orderForm = document.getElementById('orderForm');
const statusMsg = document.getElementById('statusMsg');

if (orderForm) {
  orderForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const model = document.getElementById('model').value.trim();
    const note = document.getElementById('note').value.trim();

    // Agar izoh yozilgan bo'lsa, model nomi yoniga qo'shib yuboramiz
    const fullProduct = note ? `${model} (Izoh: ${note})` : model;

    const formData = new FormData();
    formData.append('customer_name', name);
    formData.append('phone', phone);
    formData.append('product_name', fullProduct);

    statusMsg.textContent = 'Yuborilmoqda...';

    try {
      const response = await fetch('order.php', {
        method: 'POST',
        body: formData
      });
      const resultText = await response.text();
      statusMsg.textContent = resultText;

      if (resultText.includes('saqlandi')) {
        orderForm.reset();
      }
    } catch (error) {
      statusMsg.textContent = 'Server bilan ulanishda xato yuz berdi!';
    }
  });
}
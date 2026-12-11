const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('#catalogGrid .card');
const modelSelect = document.getElementById('model');
const orderForm = document.getElementById('orderForm');
const statusMsg = document.getElementById('statusMsg');

// Kategoriya bo‘yicha filtrlash
filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const cat = btn.dataset.cat;
    cards.forEach((card) => {
      card.style.display = (cat === 'all' || card.dataset.cat === cat) ? 'flex' : 'none';
    });
  });
});

// Kartochkadagi "Tanlash" tugmasi bosilganda formadagi modelni tanlash
document.querySelectorAll('.select-model').forEach((button) => {
  button.addEventListener('click', () => {
    const modelName = button.dataset.model;
    for (const opt of modelSelect.options) {
      if (opt.value === modelName) {
        modelSelect.value = modelName;
        break;
      }
    }
    document.getElementById('buyurtma').scrollIntoView({ behavior: 'smooth' });
  });
});

// Buyurtmani order.php ga yuborish
orderForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const submitBtn = orderForm.querySelector('button[type="submit"]');
  const payload = {
    name: document.getElementById('name').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    model: modelSelect.value,
    note: document.getElementById('note').value.trim()
  };

  submitBtn.disabled = true;
  statusMsg.style.display = 'block';
  statusMsg.style.background = '#F3EFEA';
  statusMsg.style.color = '#1E1D1B';
  statusMsg.textContent = 'Buyurtma yuborilmoqda...';

  try {
    const res = await fetch('order.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const result = await res.json();

    if (!res.ok || !result.ok) {
      statusMsg.style.background = '#FDECEC';
      statusMsg.style.color = '#991B1B';
      statusMsg.textContent = result.message || 'Xatolik yuz berdi.';
      return;
    }

    statusMsg.style.background = '#EDF6F0';
    statusMsg.style.color = '#1F5132';
    statusMsg.textContent = result.message;
    orderForm.reset();
  } catch (err) {
    statusMsg.style.background = '#FDECEC';
    statusMsg.style.color = '#991B1B';
    statusMsg.textContent = 'Server bilan bog‘lanib bo‘lmadi. PHP server yoqilganini tekshiring.';
  } finally {
    submitBtn.disabled = false;
  }
});
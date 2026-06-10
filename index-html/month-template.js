function initMonthPage(month, label) {
  const storageKey = `gallery-month-${month}`;
  let images = JSON.parse(localStorage.getItem(storageKey) || '[]');

  const gallery = document.getElementById('gallery');
  const upload = document.getElementById('upload');
  const modal = document.getElementById('imgModal');
  const previewImg = document.getElementById('previewImg');

  function renderGallery() {
    gallery.innerHTML = '';
    if (images.length === 0) {
      gallery.innerHTML = '<p class="col-span-full text-center text-gray-500 py-12 font-art">暂无作品，点击上方按钮上传插画</p>';
      return;
    }
    images.forEach((src, i) => {
      const card = document.createElement('div');
      card.className = 'hand-border bg-white overflow-hidden card-hover';
      card.innerHTML = `<img src="${src}" alt="${label}作品 ${i + 1}" class="w-full h-auto cursor-pointer">`;
      gallery.appendChild(card);
    });
  }

  upload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      images.unshift(reader.result);
      localStorage.setItem(storageKey, JSON.stringify(images));
      renderGallery();
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  });

  document.addEventListener('click', (e) => {
    if (e.target.tagName === 'IMG' && gallery.contains(e.target)) {
      modal.classList.remove('hidden');
      previewImg.src = e.target.src;
    }
  });
  modal.addEventListener('click', () => modal.classList.add('hidden'));

  const isLocal = window.location.protocol === 'file:' || window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost';
  if (!isLocal) {
    document.getElementById('uploadArea').classList.add('hidden');
  }

  renderGallery();
}

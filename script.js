// ===== DATOS DE COLORES =====
const colors = [
    { name: "Ash Grey", hex: "#b2b2b2" },
    { name: "Black", hex: "#222222" },
    { name: "Cardinal Red", hex: "#8b0000" },
    { name: "Carolina Blue", hex: "#7bafd4" },
    { name: "Charcoal", hex: "#36454f" },
    { name: "Daisy", hex: "#fafafa" },
    { name: "Dark Chocolate", hex: "#3d2314" },
    { name: "Forest Green", hex: "#228b22" },
    { name: "Gold", hex: "#ffd700" },
    { name: "Indigo Blue", hex: "#3f51b5" },
    { name: "Irish Green", hex: "#009e60" },
    { name: "Light Pink", hex: "#ffb6c1" },
    { name: "Light Blue", hex: "#add8e6" },
    { name: "Lime", hex: "#32cd32" },
    { name: "Maroon", hex: "#800000" },
    { name: "Natural", hex: "#f5f5dc" },
    { name: "Navy Blue", hex: "#000080" },
    { name: "Orange", hex: "#ff8c00" },
    { name: "Pink", hex: "#ff69b4" },
    { name: "Purple", hex: "#800080" },
    { name: "Red", hex: "#e53935" },
    { name: "Royal Blue", hex: "#4169e1" },
    { name: "Sand", hex: "#c2b280" },
    { name: "Sapphire", hex: "#0f52ba" },
    { name: "Sport Grey", hex: "#8c92ac" },
    { name: "Tangerine", hex: "#f28500" },
    { name: "Violet", hex: "#8f00ff" },
    { name: "White", hex: "#ffffff" },
    { name: "Yellow Haze", hex: "#f5e050" }
];

// ===== ESTADO =====
let selectedColor = colors[1]; // Black por defecto
let uploadedImage = null;
let cart = [];

// ===== ELEMENTOS =====
const navButtons = document.querySelectorAll('.nav-btn');
const tabContents = document.querySelectorAll('.tab-content');
const uploadBox = document.getElementById('upload-box');
const imageInput = document.getElementById('image-input');
const colorsGrid = document.getElementById('colors-grid');
const selectedColorBox = document.getElementById('selected-color-box');
const selectedColorName = document.getElementById('selected-color-name');
const sizeSelect = document.getElementById('size-select');
const messageInput = document.getElementById('message-input');
const assignedImg = document.getElementById('assigned-img');
const noImageText = document.getElementById('no-image-text');
const selectedGrid = document.getElementById('selected-grid');
const cartCount = document.getElementById('cart-count');
const orderBtn = document.getElementById('order-btn');

// ===== NAVEGACIÓN POR VIÑETAS =====
navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;

        navButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        tabContents.forEach(content => {
            content.classList.remove('active');
            if (content.id === tab) content.classList.add('active');
        });
    });
});

// ===== GENERAR COLORES =====
function renderColors() {
    colorsGrid.innerHTML = '';
    colors.forEach((color, index) => {
        const div = document.createElement('div');
        div.className = 'color-item' + (index === 1 ? ' selected' : '');
        div.innerHTML = `
            <div class="color-swatch" style="background:${color.hex}"></div>
            <span>${color.name}</span>
        `;
        div.addEventListener('click', () => {
            document.querySelectorAll('.color-item').forEach(i => i.classList.remove('selected'));
            div.classList.add('selected');
            selectedColor = color;
            selectedColorBox.style.background = color.hex;
            selectedColorName.textContent = color.name;
        });
        colorsGrid.appendChild(div);
    });
}

// ===== SUBIR IMAGEN =====
uploadBox.addEventListener('click', () => imageInput.click());

imageInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        uploadedImage = event.target.result;

        // Mostrar en la sección de Carrito
        assignedImg.src = uploadedImage;
        assignedImg.style.display = 'block';
        noImageText.style.display = 'none';

        alert('Imagen subida correctamente. Ahora ve a la viñeta "Producto" para elegir color y talla.');
    };
    reader.readAsDataURL(file);
});

// ===== REALIZAR PEDIDO (agregar al carrito) =====
orderBtn.addEventListener('click', () => {
    if (!uploadedImage) {
        alert('Primero debes subir una imagen en la viñeta Inicio.');
        // Cambiar a la viñeta Inicio
        document.querySelector('[data-tab="inicio"]').click();
        return;
    }

    const item = {
        color: selectedColor.name,
        colorHex: selectedColor.hex,
        size: sizeSelect.value,
        message: messageInput.value || 'Sin indicaciones',
        image: uploadedImage
    };

    cart.push(item);
    updateCart();

    alert(`¡Pedido agregado!\nColor: ${item.color}\nTalla: ${item.size}`);
});

// ===== ACTUALIZAR CARRITO =====
function updateCart() {
    cartCount.textContent = cart.length;
    selectedGrid.innerHTML = '';

    cart.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'selected-item';
        div.innerHTML = `
            <div class="mini-shirt" style="background:${item.colorHex}"></div>
            <small>${item.color}</small><br>
            <small>Talla: ${item.size}</small>
        `;
        selectedGrid.appendChild(div);
    });
}

// ===== INICIALIZAR =====
renderColors();
selectedColorBox.style.background = selectedColor.hex;
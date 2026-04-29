const products = [
    {
        id: 1,
        name: "Magnetic Compass",
        model: "modelcompass3d.glb",
        images: ["sidecompass.jpeg", "backcopmass.jpeg"],
        description: "A precision magnetic compass used for navigation. Essential for field work and outdoor orientation.",
        features: ["Accurate directional measurement", "Durable housing", "No batteries required"]
    },
    {
        id: 2,
        name: "MOviscop 6m Viewer",
        model: "modelmoviscope.glb",
        images: ["leftsidemove.jpeg", "rightsidemove.jpeg" ,"backsidemove.jpeg" ],
        description: "A professional-grade MOviscop for analyzing 6mm film strips with high magnification.",
        features: ["Clean magnified images", "Manual adjustable focus", "Rugged construction"]
    },
    {
        id: 3,
        name: "Solar Lantern",
        model: "",
        images: ["solarlatern.jpeg" , "sideofsolar1.jpeg" ,"sideofsolar2.jpeg" ,"topodsolar.jpeg"  ],
        description: "Solar-powered lantern harvesting energy from sunlight. Ideal for camping and emergency use.",
        features: ["Light sensing smart tech", "Waterproof", "Sustainable energy"]
    }
];

function goTo(page, productId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    if (page === 'detail' && productId != null) {
        renderDetail(productId);
    }
    if (page === 'listing') renderGrid();
    document.getElementById(page).classList.add('active');
}

function renderGrid() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = products.map(p => `
        <div class="product-card" onclick="goTo('detail', ${p.id})">
            <div class="product-card-placeholder">
                <img src="${p.images[0]}" style="width:100%; height:100%; object-fit:cover; border-radius:4px;">
            </div>
            <div class="product-card-name">${p.name}</div>
        </div>
    `).join('');
}

function renderDetail(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;

    // Check if 3D model exists, else show image
    const viewerHtml = p.model 
        ? `<model-viewer src="${p.model}" camera-controls auto-rotate ar shadow-intensity="1" class="main-3d-viewer"></model-viewer>`
        : `<img src="${p.images[0]}" class="detail-main-img">`;

    document.getElementById('detailContent').innerHTML = `
        <div class="detail-layout">
            <div class="detail-left">
                <div class="detail-name">${p.name}</div>
                <p class="detail-desc">${p.description}</p>
                <ul class="detail-list">
                    ${p.features.map(f => `<li>${f}</li>`).join('')}
                </ul>
            </div>
            <div class="detail-right">
                <div class="viewer-container">${viewerHtml}</div>
                <div class="detail-images">
                    ${p.images.map(img => `<img src="${img}" class="thumb-img">`).join('')}
                </div>
            </div>
        </div>
    `;
}

// Initialize grid on load
window.onload = renderGrid;
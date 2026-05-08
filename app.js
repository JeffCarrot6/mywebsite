// Simulované dáta pre alergény (v reálnej aplikácii by sa načítavali z API)
const allergenData = {
    bratislava: {
        trees: { name: 'Stromy', icon: '🌳', value: 3, unit: 'zrn/m³' },
        grasses: { name: 'Trávy', icon: '🌾', value: 2, unit: 'zrn/m³' },
        weeds: { name: 'Buriny', icon: '🌿', value: 4, unit: 'zrn/m³' },
        ragweed: { name: 'Ambrozia', icon: '🌻', value: 5, unit: 'zrn/m³' },
        birch: { name: 'Breza', icon: '🍃', value: 2, unit: 'zrn/m³' },
        oak: { name: 'Dub', icon: '🌰', value: 3, unit: 'zrn/m³' }
    },
    kosice: {
        trees: { name: 'Stromy', icon: '🌳', value: 2, unit: 'zrn/m³' },
        grasses: { name: 'Trávy', icon: '🌾', value: 3, unit: 'zrn/m³' },
        weeds: { name: 'Buriny', icon: '🌿', value: 3, unit: 'zrn/m³' },
        ragweed: { name: 'Ambrozia', icon: '🌻', value: 4, unit: 'zrn/m³' },
        birch: { name: 'Breza', icon: '🍃', value: 1, unit: 'zrn/m³' },
        oak: { name: 'Dub', icon: '🌰', value: 2, unit: 'zrn/m³' }
    },
    zilina: {
        trees: { name: 'Stromy', icon: '🌳', value: 4, unit: 'zrn/m³' },
        grasses: { name: 'Trávy', icon: '🌾', value: 2, unit: 'zrn/m³' },
        weeds: { name: 'Buriny', icon: '🌿', value: 2, unit: 'zrn/m³' },
        ragweed: { name: 'Ambrozia', icon: '🌻', value: 3, unit: 'zrn/m³' },
        birch: { name: 'Breza', icon: '🍃', value: 3, unit: 'zrn/m³' },
        oak: { name: 'Dub', icon: '🌰', value: 4, unit: 'zrn/m³' }
    },
    presov: {
        trees: { name: 'Stromy', icon: '🌳', value: 3, unit: 'zrn/m³' },
        grasses: { name: 'Trávy', icon: '🌾', value: 2, unit: 'zrn/m³' },
        weeds: { name: 'Buriny', icon: '🌿', value: 3, unit: 'zrn/m³' },
        ragweed: { name: 'Ambrozia', icon: '🌻', value: 3, unit: 'zrn/m³' },
        birch: { name: 'Breza', icon: '🍃', value: 2, unit: 'zrn/m³' },
        oak: { name: 'Dub', icon: '🌰', value: 3, unit: 'zrn/m³' }
    },
    nitra: {
        trees: { name: 'Stromy', icon: '🌳', value: 2, unit: 'zrn/m³' },
        grasses: { name: 'Trávy', icon: '🌾', value: 3, unit: 'zrn/m³' },
        weeds: { name: 'Buriny', icon: '🌿', value: 4, unit: 'zrn/m³' },
        ragweed: { name: 'Ambrozia', icon: '🌻', value: 5, unit: 'zrn/m³' },
        birch: { name: 'Breza', icon: '🍃', value: 1, unit: 'zrn/m³' },
        oak: { name: 'Dub', icon: '🌰', value: 2, unit: 'zrn/m³' }
    }
};

// Úrovne alergénov
const levels = [
    { min: 0, max: 2, label: 'Nízka', class: 'level-low' },
    { min: 3, max: 5, label: 'Stredná', class: 'level-medium' },
    { min: 6, max: 8, label: 'Vysoká', class: 'level-high' },
    { min: 9, max: 10, label: 'Veľmi vysoká', class: 'level-very-high' }
];

// Odporúčania pre každú úroveň
const tips = {
    'Nízka': [
        'Vhodný čas na vonkajšie aktivity',
        'Okná môžete nechať otvorené',
        'Športovanie vonku je bezpečné'
    ],
    'Stredná': [
        'Citliví jedinci by mali obmedziť pobyt vonku',
        'Okná zatvárajte večer a v noci',
        'Po návrate domov si prezlečte oblečenie'
    ],
    'Vysoká': [
        'Obmedzte pobyt vonku na minimum',
        'Noste slnečné okuliare a klobúk',
        'Sprchujte sa večer pred spaním',
        'Používajte antihistaminiká podľa odporúčania lekára'
    ],
    'Veľmi vysoká': [
        'Zostaňte čo najviac vnútri',
        'Používajte čističku vzduchu',
        'Nesušte bielizeň vonku',
        'Kontaktujte svojho alergológa'
    ]
};

let chartInstance = null;

// Funkcia na získanie úrovne podľa hodnoty
function getLevel(value) {
    return levels.find(level => value >= level.min && value <= level.max);
}

// Funkcia na generovanie náhodných dát (simulácia aktualizácie)
function generateRandomData(city) {
    const baseData = allergenData[city];
    const newData = {};
    
    for (const [key, allergen] of Object.entries(baseData)) {
        const variation = Math.floor(Math.random() * 3) - 1; // -1, 0, alebo +1
        let newValue = allergen.value + variation;
        newValue = Math.max(0, Math.min(10, newValue)); // Obmedzenie na 0-10
        
        newData[key] = {
            ...allergen,
            value: newValue
        };
    }
    
    return newData;
}

// Renderovanie kariet alergénov
function renderAllergenCards(data) {
    const grid = document.getElementById('forecastGrid');
    grid.innerHTML = '';
    
    for (const [key, allergen] of Object.entries(data)) {
        const level = getLevel(allergen.value);
        const card = document.createElement('div');
        card.className = 'allergen-card';
        card.innerHTML = `
            <h3>${allergen.name}</h3>
            <div class="allergen-icon">${allergen.icon}</div>
            <span class="level-indicator ${level.class}">${level.label}</span>
            <div class="value-display">${allergen.value}/10</div>
            <p style="color: #666; font-size: 0.9rem; margin-top: 5px;">${allergen.unit}</p>
        `;
        grid.appendChild(card);
    }
}

// Renderovanie grafu
function renderChart(data) {
    const ctx = document.getElementById('allergenChart').getContext('2d');
    
    const labels = Object.values(data).map(a => a.name);
    const values = Object.values(data).map(a => a.value);
    const colors = Object.values(data).map(a => {
        const level = getLevel(a.value);
        switch(level.class) {
            case 'level-low': return '#4caf50';
            case 'level-medium': return '#ff9800';
            case 'level-high': return '#f44336';
            case 'level-very-high': return '#9c27b0';
            default: return '#667eea';
        }
    });
    
    if (chartInstance) {
        chartInstance.destroy();
    }
    
    chartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Úroveň alergénu',
                data: values,
                backgroundColor: colors,
                borderColor: colors.map(c => c.replace('0.', '0.')),
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 10,
                    title: {
                        display: true,
                        text: 'Úroveň (0-10)'
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const value = context.raw;
                            const level = getLevel(value);
                            return `${value}/10 - ${level.label}`;
                        }
                    }
                }
            }
        }
    });
}

// Renderovanie odporúčaní
function renderTips(data) {
    const tipsContent = document.getElementById('tipsContent');
    
    // Zistiť najvyššiu úroveň alergénu
    let maxLevel = 'Nízka';
    let maxLevelValue = 0;
    
    for (const allergen of Object.values(data)) {
        const level = getLevel(allergen.value);
        if (allergen.value > maxLevelValue) {
            maxLevelValue = allergen.value;
            maxLevel = level.label;
        }
    }
    
    const currentTips = tips[maxLevel];
    
    tipsContent.innerHTML = `
        <p style="margin-bottom: 15px; font-weight: 600; color: #444;">
            Aktuálna maximálna úroveň: <span style="color: #667eea;">${maxLevel}</span>
        </p>
        <ul>
            ${currentTips.map(tip => `<li>${tip}</li>`).join('')}
        </ul>
    `;
}

// Aktualizácia času poslednej aktualizácie
function updateLastUpdate() {
    const now = new Date();
    const formatted = now.toLocaleString('sk-SK', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    document.getElementById('lastUpdate').textContent = formatted;
}

// Hlavná funkcia na načítanie dát
function loadForecast(city) {
    // V reálnej aplikácii by sa tu načítavali dáta z API
    // Teraz používame simulované dáta s náhodnou variáciou
    const data = generateRandomData(city);
    
    renderAllergenCards(data);
    renderChart(data);
    renderTips(data);
    updateLastUpdate();
}

// Event listenery
document.addEventListener('DOMContentLoaded', () => {
    const citySelect = document.getElementById('city');
    const refreshBtn = document.getElementById('refreshBtn');
    
    // Načítať predpoveď pre vybrané mesto
    loadForecast(citySelect.value);
    
    // Zmena mesta
    citySelect.addEventListener('change', (e) => {
        loadForecast(e.target.value);
    });
    
    // Tlačidlo obnoviť
    refreshBtn.addEventListener('click', () => {
        const currentCity = citySelect.value;
        loadForecast(currentCity);
        
        // Animácia tlačidla
        refreshBtn.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            refreshBtn.style.transform = '';
        }, 500);
    });
});

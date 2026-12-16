let emojiData = [];

let currentCategory = 'All';
let recentEmojis = JSON.parse(localStorage.getItem('recentEmojis')) || [];

async function loadEmojis() {
    const response = await fetch('emojis.json');
    if (!response.ok) {
        throw new Error(`Failed to load emojis.json: ${response.status}`);
    }

    const data = await response.json();
    emojiData = data.emojis.map(item => ({
        char: item.emoji,
        name: item.name,
        cat: item.category
    }));

    initCategories();
    renderEmojis();
    renderRecent();
    initTheme();
}

document.addEventListener('DOMContentLoaded', () => {
    return loadEmojis().catch(error => {
        console.error('Unable to initialize emoji data:', error);
        document.getElementById('emoji-grid').textContent = 'Không thể tải dữ liệu emoji.';
    });
});

// Tạo các nút phân loại tự động dựa trên dữ liệu
function initCategories() {
    const categories = ['All', ...new Set(emojiData.map(item => item.cat))];
    const bar = document.getElementById('category-bar');
    bar.innerHTML = ''; 
    
    categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = `cat-btn ${cat === 'All' ? 'active' : ''}`;
        btn.innerText = cat === 'All' ? 'Tất cả' : cat;
        btn.onclick = () => changeCategory(cat);
        bar.appendChild(btn);
    });
}

function changeCategory(cat) {
    currentCategory = cat;
    document.getElementById('category-title').innerText = cat === 'All' ? 'Tất cả Emoji' : cat;
    
    // Cập nhật trạng thái nút active
    document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.classList.toggle('active', btn.innerText === (cat === 'All' ? 'Tất cả' : cat));
    });
    
    renderEmojis();
}

function renderEmojis() {
    const grid = document.getElementById('emoji-grid');
    const searchTerm = document.getElementById('search').value.toLowerCase();
    
    grid.innerHTML = '';
    
    const filtered = emojiData.filter(item => {
        const matchCat = (currentCategory === 'All' || item.cat === currentCategory);
        const matchSearch = item.name.toLowerCase().includes(searchTerm);
        return matchCat && matchSearch;
    });

    filtered.forEach(item => {
        grid.appendChild(createEmojiElement(item.char));
    });
}

function createEmojiElement(char) {
    const div = document.createElement('div');
    div.className = 'emoji-item';
    div.innerText = char;
    div.onclick = () => copyEmoji(char);
    return div;
}

// Xử lý Copy & Lịch sử
function copyEmoji(char) {
    navigator.clipboard.writeText(char).then(() => {
        showToast();
        addToRecent(char);
    });
}

function addToRecent(char) {
    // Xóa nếu đã tồn tại để đẩy lên đầu
    recentEmojis = recentEmojis.filter(item => item !== char);
    recentEmojis.unshift(char);
    
    // Chỉ lưu tối đa 12 emoji gần đây
    if (recentEmojis.length > 12) recentEmojis.pop();
    
    localStorage.setItem('recentEmojis', JSON.stringify(recentEmojis));
    renderRecent();
}

function renderRecent() {
    const recentGrid = document.getElementById('recent-grid');
    recentGrid.innerHTML = '';
    recentEmojis.forEach(char => {
        recentGrid.appendChild(createEmojiElement(char));
    });
}

function filterEmoji() {
    renderEmojis();
}

// Xử lý Dark Mode
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeButton(savedTheme);

    document.getElementById('theme-toggle').onclick = () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        updateThemeButton(next);
    };
}

function updateThemeButton(theme) {
    document.getElementById('theme-toggle').innerText = theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode';
}

function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
}
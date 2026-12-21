// 1. Khai báo biến rỗng để chứa dữ liệu sau khi load
let emojiData = []; 
let currentCategory = 'All';
let recentEmojis = JSON.parse(localStorage.getItem('recentEmojis')) || [];

// 2. Hàm chính để khởi chạy ứng dụng
async function initApp() {
    try {
        // Tải dữ liệu từ file emojis.json
        const response = await fetch('emojis.json');
        if (!response.ok) throw new Error('Không thể tải file emojis.json');
        
        emojiData = await response.json();

        // Sau khi có dữ liệu, mới thực hiện các bước khởi tạo giao diện
        initCategories();
        renderEmojis();
        renderRecent();
    } catch (error) {
        console.error('Lỗi:', error);
        alert('Có lỗi xảy ra khi tải dữ liệu emoji!');
    }
}

// Chạy hàm khởi tạo khi trang web load xong
document.addEventListener('DOMContentLoaded', initApp);

// --- CÁC HÀM CÒN LẠI GIỮ NGUYÊN NHƯ BẢN TRƯỚC ---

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

function copyEmoji(char) {
    navigator.clipboard.writeText(char).then(() => {
        showToast();
        addToRecent(char);
    });
}

function addToRecent(char) {
    recentEmojis = recentEmojis.filter(item => item !== char);
    recentEmojis.unshift(char);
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

function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
}
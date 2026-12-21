let emojiData = []; 
let currentCategory = 'All';
let recentEmojis = JSON.parse(localStorage.getItem('recentEmojis')) || [];

async function initApp() {
    try {
        const response = await fetch('emojis.json');
        if (!response.ok) throw new Error('Không thể tải file emojis.json');
        
        const data = await response.json();

        // Lấy mảng nằm trong trường "emojis" của file JSON
        emojiData = data.emojis || [];

        if (emojiData.length === 0) {
            throw new Error('File JSON không chứa dữ liệu emoji hợp lệ.');
        }

        initCategories();
        renderEmojis();
        renderRecent();
    } catch (error) {
        console.error('Lỗi chi tiết:', error);
        alert('Lỗi: ' + error.message);
    }
}

document.addEventListener('DOMContentLoaded', initApp);

// Tạo các nút phân loại dựa trên trường "category" trong JSON
function initCategories() {
    const bar = document.getElementById('category-bar');
    bar.innerHTML = ''; 
    
    // Lấy danh sách category duy nhất (không trùng lặp)
    const categories = ['All', ...new Set(emojiData.map(item => item.category))];
    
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
    
    // Lọc theo category VÀ theo tên (name)
    const filtered = emojiData.filter(item => {
        const matchCat = (currentCategory === 'All' || item.category === currentCategory);
        const matchSearch = item.name.toLowerCase().includes(searchTerm);
        return matchCat && matchSearch;
    });

    filtered.forEach(item => {
        // Sử dụng item.emoji để lấy ký tự emoji
        grid.appendChild(createEmojiElement(item.emoji));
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
// Danh sách emoji mẫu (Bạn có thể thêm nhiều hơn)
const emojiData = [
    { char: "😀", name: "cười" }, { char: "😂", name: "cười ra nước mắt" },
    { char: "🤣", name: "cười lăn lộn" }, { char: "😊", name: "mỉm cười" },
    { char: "😇", name: "thiên thần" }, { char: "🥰", name: "yêu" },
    { char: "😍", name: "mê mẩn" }, { char: "🤩", name: "ngạc nhiên" },
    { char: "😘", name: "hôn" }, { char: "😜", name: "lêu lêu" },
    { char: "😎", name: "ngầu" }, { char: "🥳", name: "tiệc tùng" },
    { char: "😭", name: "khóc" }, { char: "😱", name: "hoảng sợ" },
    { char: "😡", name: "tức giận" }, { char: "😴", name: "ngủ" },
    { char: "❤️", name: "tim đỏ" }, { char: "💖", name: "tim lấp lánh" },
    { char: "✨", name: "lấp lánh" }, { char: "🔥", name: "lửa" },
    { char: "👍", name: "like" }, { char: "👏", name: "vỗ tay" },
    { char: "🙌", name: "ăn mừng" }, { char: "🚀", name: "tên lửa" },
    { char: "💻", name: "máy tính" }, { char: "📱", name: "điện thoại" },
    { char: "🍀", name: "cỏ 4 lá" }, { char: "🌸", name: "hoa" },
];

const grid = document.getElementById('emoji-grid');
const toast = document.getElementById('toast');

// Hàm hiển thị emoji ra màn hình
function displayEmojis(list) {
    grid.innerHTML = '';
    list.forEach(item => {
        const div = document.createElement('div');
        div.classList.add('emoji-item');
        div.innerText = item.char;
        div.setAttribute('title', item.name);
        
        // Sự kiện khi click vào emoji
        div.onclick = () => copyToClipboard(item.char);
        
        grid.appendChild(div);
    });
}

// Hàm copy vào bộ nhớ tạm
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast();
    });
}

// Hàm hiển thị thông báo
function showToast() {
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

// Hàm tìm kiếm/lọc emoji
function filterEmoji() {
    const searchTerm = document.getElementById('search').value.toLowerCase();
    const filtered = emojiData.filter(item => item.name.includes(searchTerm));
    displayEmojis(filtered);
}

// Chạy lần đầu khi load trang
displayEmojis(emojiData);
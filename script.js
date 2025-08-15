document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const canvas = document.getElementById('wheelCanvas'), ctx = canvas.getContext('2d');
    const spinBtn = document.getElementById('spinBtn'), resultDiv = document.getElementById('result');
    const categorySelectionDiv = document.getElementById('category-selection');
    const selectAllCheckbox = document.getElementById('selectAll'), menuCountSpan = document.getElementById('menu-count');
    const newMenuInput = document.getElementById('newMenuInput'), newMenuCategory = document.getElementById('newMenuCategory');
    const addMenuBtn = document.getElementById('addMenuBtn'), customMenuListUl = document.getElementById('customMenuList');
    const searchResultsDiv = document.getElementById('searchResults');
    const editModal = document.getElementById('editModal'), editInput = document.getElementById('editInput'), saveEditBtn = document.getElementById('saveEditBtn');
    const allMenusModal = document.getElementById('allMenusModal'), allMenusListDiv = document.getElementById('allMenusList'), showAllMenusBtn = document.getElementById('showAllMenusBtn');

    // --- Data ---
    const baseMenus = {
        'อาหารตามสั่ง 🍚': ['กะเพราหมูสับไข่ดาว', 'ข้าวผัดปู', 'ข้าวมันไก่', 'ข้าวขาหมู', 'ข้าวหมูแดงหมูกรอบ', 'ราดหน้า', 'ผัดซีอิ๊ว', 'สุกี้แห้ง/น้ำ', 'ก๋วยเตี๋ยวคั่วไก่', 'ข้าวคลุกกะปิ', 'ข้าวไข่เจียว', 'หมูทอดกระเทียมราดข้าว', 'คะน้าหมูกรอบราดข้าว', 'ผัดพริกแกงหมูราดข้าว'],
        'อาหารอีสาน 🌶️': ['ส้มตำไทย/ปู/ปลาร้า', 'ตำซั่ว', 'ตำหลวงพระบาง', 'ตำข้าวโพดไข่เค็ม', 'ลาบหมู/ไก่/เป็ด', 'น้ำตกคอหมูย่าง', 'เสือร้องไห้', 'ไก่ย่าง', 'ต้มแซ่บกระดูกอ่อน', 'อ่อมไก่', 'ซุปหน่อไม้', 'แจ่วฮ้อน', 'ไส้กรอกอีสาน', 'เมี่ยงปลาเผา'],
        'ก๋วยเตี๋ยว/เส้น 🍜': ['ก๋วยเตี๋ยวเรือ', 'ก๋วยเตี๋ยวต้มยำ', 'บะหมี่เกี๊ยวหมูแดง', 'เย็นตาโฟ', 'ก๋วยจั๊บน้ำข้น/ใส', 'ขนมจีนน้ำยา', 'ผัดไทย', 'สปาเก็ตตี้คาโบนาร่า', 'สปาเก็ตตี้ขี้เมาทะเล', 'ราเมน', 'อุด้ง'],
        'อาหารญี่ปุ่น 🍣': ['ซูชิ', 'ซาชิมิ', 'ข้าวหน้าปลาแซลมอน', 'ข้าวหน้าปลาดิบรวม', 'ข้าวหน้าหมูทอด', 'ข้าวหน้าเนื้อ', 'ทาโกะยากิ', 'เกี๊ยวซ่า', 'ไก่คาราเกะ', 'เทมปุระ', 'แกงกะหรี่ญี่ปุ่น'],
        'อาหารเกาหลี 🥘': ['หมูย่างเกาหลี', 'ไก่ทอดเกาหลี', 'ซุปกิมจิ', 'ข้าวยำเกาหลี (บิบิมบับ)', 'ต็อกบกกี', 'จาจังมยอน', 'กุ้งดองซีอิ๊ว', 'ปูดองซีอิ๊ว'],
        'อาหารตะวันตก 🍕': ['พิซซ่า', 'สเต็ก', 'เบอร์เกอร์', 'เฟรนช์ฟรายส์', 'ซีซาร์สลัด', 'ผักโขมอบชีส', 'ซุปเห็ด'],
        'อาหารจีน 🥟': ['ติ่มซำ', 'เป็ดย่าง', 'หมูแดง', 'เสี่ยวหลงเปา', 'ปลานึ่งซีอิ๊ว'],
        'ของกินเล่น/สตรีทฟู้ด 🍟': ['ลูกชิ้นปิ้ง/ทอด', 'ไส้กรอกแดงทอด', 'หมูปิ้ง', 'หอยทอด', 'ขนมครก', 'หม่าล่า', 'ปลาหมึกย่าง', 'ยำรวมมิตร', 'เล้งแซ่บ', 'ไก่ป๊อป', 'ชีสบอล', 'กุ้งถัง'],
        'ของหวาน 🍰': ['ข้าวเหนียวมะม่วง', 'บิงซู', 'ฮันนี่โทสต์', 'เค้ก', 'ชีสเค้ก', 'บราวนี่', 'ครัวซองต์', 'แพนเค้ก', 'วาฟเฟิล', 'ไอศกรีม', 'บัวลอย', 'ทับทิมกรอบ', 'โรตี', 'เครปเย็น'],
        'เครื่องดื่ม 🥤': ['ชานมไข่มุก', 'กาแฟ', 'ชาเขียว', 'ชาไทย', 'โกโก้', 'นมชมพู', 'น้ำผลไม้ปั่น', 'อิตเลียนโซดา', 'เบียร์']
    };
    let customMenus = JSON.parse(localStorage.getItem('customMenus')) || {};
    let activeMenuItems = [], combinedMenus = {};
    let editingItem = { oldName: '', category: '' };
    const colors = ['#FFDAB9', '#FFA07A', '#98FB98', '#87CEFA', '#DDA0DD', '#F0E68C', '#B0E0E6', '#FFC0CB'];
    let currentRotation = 0, isSpinning = false;

    // --- Main Functions ---
    function initializeApp() {
        setupCategoriesAndDropdown();
        renderCustomMenuList();
        combineAllMenus();
        updateActiveMenus();
        addEventListeners();
    }

    function combineAllMenus() {
        combinedMenus = JSON.parse(JSON.stringify(baseMenus)); // Deep copy
        for (const category in customMenus) {
            if (!combinedMenus[category]) combinedMenus[category] = [];
            combinedMenus[category].push(...customMenus[category]);
        }
    }
    
    // --- UI Setup & Updates ---
    function setupCategoriesAndDropdown() { /* ... unchanged ... */ }
    function updateActiveMenus() { /* ... unchanged ... */ }
    function drawWheel() { /* ... unchanged ... */ }
    function spin() { /* ... unchanged ... */ }

    // --- Custom Menu Management ---
    function addCustomMenu() {
        const name = newMenuInput.value.trim();
        const category = newMenuCategory.value;
        if (!name) return;

        // Robust check for duplicates across all categories
        const isDuplicate = Object.values(combinedMenus).flat().some(item => item.toLowerCase() === name.toLowerCase());
        if (isDuplicate) {
            alert('เมนูนี้มีอยู่แล้วในระบบ');
            return;
        }

        if (!customMenus[category]) customMenus[category] = [];
        customMenus[category].push(name);
        saveCustomMenus();
        newMenuInput.value = '';
        searchResultsDiv.style.display = 'none';
        
        renderCustomMenuList();
        combineAllMenus();
        updateActiveMenus();
    }

    function renderCustomMenuList() {
        customMenuListUl.innerHTML = '';
        Object.keys(customMenus).sort().forEach(category => {
            customMenus[category].forEach(itemName => {
                const li = document.createElement('li');
                li.innerHTML = `
                    <div class="menu-item-info">
                        <span class="item-name">${itemName}</span>
                        <div class="item-category">${category}</div>
                    </div>
                    <div class="menu-actions">
                        <button class="edit-btn" data-name="${itemName}" data-category="${category}"><i class="fas fa-edit"></i></button>
                        <button class="delete-btn" data-name="${itemName}" data-category="${category}"><i class="fas fa-trash"></i></button>
                    </div>`;
                customMenuListUl.appendChild(li);
            });
        });
    }

    function handleCustomMenuAction(e) {
        const button = e.target.closest('button');
        if (!button) return;
        const { name, category } = button.dataset;

        if (button.classList.contains('delete-btn')) {
            if (confirm(`คุณแน่ใจหรือไม่ที่จะลบเมนู "${name}"?`)) {
                customMenus[category] = customMenus[category].filter(item => item !== name);
                if (customMenus[category].length === 0) delete customMenus[category];
                saveCustomMenus();
                renderCustomMenuList();
                combineAllMenus();
                updateActiveMenus();
            }
        } else if (button.classList.contains('edit-btn')) {
            editingItem = { oldName: name, category: category };
            editInput.value = name;
            editModal.style.display = 'block';
        }
    }
    
    function saveEditedMenu() { /* ... unchanged ... */ }

    function saveCustomMenus() { localStorage.setItem('customMenus', JSON.stringify(customMenus)); }

    // --- Search & All Menus Modal ---
    function handleSearchInput() {
        const searchTerm = newMenuInput.value.toLowerCase().trim();
        if (searchTerm.length < 2) {
            searchResultsDiv.style.display = 'none';
            return;
        }
        
        const results = Object.values(combinedMenus).flat().filter(item => item.toLowerCase().includes(searchTerm));
        searchResultsDiv.innerHTML = '';
        if (results.length > 0) {
            results.slice(0, 10).forEach(item => {
                const div = document.createElement('div');
                div.innerHTML = `<span class="exists">${item} (มีอยู่แล้ว)</span>`;
                searchResultsDiv.appendChild(div);
            });
            searchResultsDiv.style.display = 'block';
        } else {
            searchResultsDiv.style.display = 'none';
        }
    }

    function showAllMenus() {
        allMenusListDiv.innerHTML = '';
        Object.keys(combinedMenus).sort().forEach(category => {
            let categoryHtml = `<h4>${category}</h4><ul>`;
            combinedMenus[category].forEach(item => {
                categoryHtml += `<li>${item}</li>`;
            });
            categoryHtml += '</ul>';
            allMenusListDiv.innerHTML += categoryHtml;
        });
        allMenusModal.style.display = 'block';
    }

    // --- Event Listeners ---
    function addEventListeners() {
        spinBtn.addEventListener('click', spin);
        selectAllCheckbox.addEventListener('change', toggleSelectAll);
        categorySelectionDiv.addEventListener('change', (e) => { if (e.target.name === 'category') updateActiveMenus(); });
        addMenuBtn.addEventListener('click', addCustomMenu);
        customMenuListUl.addEventListener('click', handleCustomMenuAction);
        saveEditBtn.addEventListener('click', saveEditedMenu);
        showAllMenusBtn.addEventListener('click', showAllMenus);
        newMenuInput.addEventListener('input', handleSearchInput);
        newMenuInput.addEventListener('focus', handleSearchInput);
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search-input-wrapper')) searchResultsDiv.style.display = 'none';
        });
        
        // Close modals
        document.querySelectorAll('.modal .close-button').forEach(btn => {
            btn.onclick = () => {
                btn.closest('.modal').style.display = 'none';
            }
        });
        window.onclick = (event) => {
            if (event.target.classList.contains('modal')) event.target.style.display = 'none';
        };
    }
    
    // --- Helpers ---
    function toggleSelectAll() { /* ... unchanged ... */ }
    function updateSelectAllCheckbox(selectedCount) { /* ... unchanged ... */ }

    // --- Re-pasting unchanged functions for completeness ---
    function setupCategoriesAndDropdown() {
        categorySelectionDiv.innerHTML = '';
        newMenuCategory.innerHTML = '';
        for (const category in baseMenus) {
            const checkboxId = `cat-${category.replace(/\s/g, '')}`;
            const checkboxHTML = `<div><input type="checkbox" id="${checkboxId}" name="category" value="${category}" checked><label for="${checkboxId}">${category}</label></div>`;
            categorySelectionDiv.innerHTML += checkboxHTML;
            const optionHTML = `<option value="${category}">${category}</option>`;
            newMenuCategory.innerHTML += optionHTML;
        }
    }
    function updateActiveMenus() {
        activeMenuItems = [];
        const selectedCategories = document.querySelectorAll('input[name="category"]:checked');
        selectedCategories.forEach(checkbox => {
            const category = checkbox.value;
            if (combinedMenus[category]) activeMenuItems.push(...combinedMenus[category]);
        });
        menuCountSpan.textContent = `จำนวนเมนูที่เลือก: ${activeMenuItems.length}`;
        spinBtn.disabled = activeMenuItems.length < 2;
        updateSelectAllCheckbox(selectedCategories.length);
        drawWheel();
    }
    function drawWheel() {
        const numItems = activeMenuItems.length;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (numItems === 0) {
            ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#888'; ctx.font = '24px Kanit, sans-serif';
            ctx.fillText('กรุณาเลือกหมวดหมู่', canvas.width / 2, canvas.height / 2); ctx.restore(); return;
        }
        const arcSize = 2 * Math.PI / numItems;
        let fontSize = numItems > 100 ? 9 : numItems > 50 ? 11 : 14;
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 1; ctx.font = `${fontSize}px Kanit, sans-serif`;
        activeMenuItems.forEach((item, i) => {
            const angle = i * arcSize;
            ctx.fillStyle = colors[i % colors.length];
            ctx.beginPath(); ctx.arc(200, 200, 200, angle, angle + arcSize, false); ctx.lineTo(200, 200); ctx.closePath();
            ctx.fill(); if (numItems < 150) ctx.stroke();
            ctx.save(); ctx.fillStyle = '#333'; ctx.translate(200, 200); ctx.rotate(angle + arcSize / 2);
            let text = item; let maxLength = numItems > 100 ? 18 : 22;
            if (text.length > maxLength) text = text.substring(0, maxLength - 2) + '..';
            ctx.textAlign = "center"; ctx.fillText(text, 130, 5); ctx.restore();
        });
    }
    function spin() { 
        if (isSpinning || activeMenuItems.length < 2) return;
        isSpinning = true; spinBtn.disabled = true; resultDiv.textContent = 'กำลังคิดเมนูเด็ด...';
        const randomExtraRotation = Math.random() * 360, totalRotations = 360 * 10 + randomExtraRotation;
        const spinDuration = 7000, startRotation = currentRotation % 360; let startTime = null;
        function easeOutQuint(t) { return 1 + (--t) * t * t * t * t; }
        function animateSpin(timestamp) {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime, timeFraction = Math.min(progress / spinDuration, 1);
            const easeProgress = easeOutQuint(timeFraction), rotation = startRotation + totalRotations * easeProgress;
            canvas.style.transform = `rotate(${rotation}deg)`;
            if (timeFraction < 1) { requestAnimationFrame(animateSpin); } 
            else {
                currentRotation = rotation;
                const degrees = currentRotation % 360, arcSizeDegrees = 360 / activeMenuItems.length;
                const finalAngle = (360 - degrees + 270) % 360, winningIndex = Math.floor(finalAngle / arcSizeDegrees);
                const winner = activeMenuItems[winningIndex] || '...ลองใหม่นะ';
                resultDiv.innerHTML = `มื้อนี้จัดไป: <span style="color: #ff6347; font-weight: bold;">${winner}</span>`;
                isSpinning = false; spinBtn.disabled = false;
            }
        }
        requestAnimationFrame(animateSpin);
    }
    function saveEditedMenu() {
        const newName = editInput.value.trim();
        if (!newName) { alert('กรุณาใส่ชื่อเมนู'); return; }
        const { oldName, category } = editingItem;
        const itemIndex = customMenus[category].indexOf(oldName);
        if (itemIndex > -1) {
            customMenus[category][itemIndex] = newName;
            saveCustomMenus(); renderCustomMenuList(); combineAllMenus(); updateActiveMenus();
            editModal.style.display = 'none';
        }
    }
    function toggleSelectAll() {
        const isChecked = selectAllCheckbox.checked;
        document.querySelectorAll('input[name="category"]').forEach(checkbox => checkbox.checked = isChecked);
        updateActiveMenus();
    }
    function updateSelectAllCheckbox(selectedCount) {
        const totalCategories = Object.keys(baseMenus).length;
        if (selectedCount === 0) { selectAllCheckbox.checked = false; selectAllCheckbox.indeterminate = false; } 
        else if (selectedCount === totalCategories) { selectAllCheckbox.checked = true; selectAllCheckbox.indeterminate = false; }
        else { selectAllCheckbox.indeterminate = true; }
    }

    // --- Run App ---
    initializeApp();
});
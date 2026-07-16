document.addEventListener('DOMContentLoaded', () => {
    // Nav Selection Logic
    const navItems = document.querySelectorAll('.nav-links li');
    const sections = document.querySelectorAll('.content-section');
    const sectionTitle = document.getElementById('section-title');

    function switchSection(sectionId) {
        sections.forEach(sec => {
            sec.classList.remove('active');
            if (sec.id === sectionId) sec.classList.add('active');
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-section') === sectionId) item.classList.add('active');
        });

        sectionTitle.textContent = `[ WINDOW: ${sectionId.toUpperCase()} ]`;
    }

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            switchSection(item.getAttribute('data-section'));
        });
    });

    // Gallery Selection Logic
    const galleryItems = document.querySelectorAll('.gallery-item');
    const artDisplay = document.getElementById('artwork-display');
    const metaFile = document.getElementById('meta-file');
    const metaTitle = document.getElementById('meta-title');
    const metaDate = document.getElementById('meta-date');
    const metaTags = document.getElementById('meta-tags');

    // Simulated local mock image files placeholder URLs
    const artImages = {
        "1": "images/1.jpg", // Replace with local paths like 'assets/01.png'
        "2": "images/2.jpg",
        "3": "images/3.jpg",
        "4": "images/4.jpg",
        "5": "images/5.jpg",
        "6": "images/6.jpg",
        "7": "images/7.jpg",
        "8": "images/8.jpg",
        "9": "images/9.jpg",
        "10": "images/10.jpg",
        "11": "images/11.jpg",
        "12": "images/12.jpg",
        "13": "images/13.jpg",
        "14": "images/14.jpg",
    };

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            galleryItems.forEach(i => {
                i.classList.remove('active');
                i.querySelector('.item-status').textContent = '[ ]';
            });

            item.classList.add('active');
            item.querySelector('.item-status').textContent = '[x]';

            // Extract metadata data attributes
            const id = item.getAttribute('data-id');
            metaFile.textContent = item.textContent.replace('[x]', '').trim();
            metaTitle.textContent = item.getAttribute('data-title');
            metaDate.textContent = item.getAttribute('data-date');
            metaTags.textContent = item.getAttribute('data-tags');

            // Switch current visible preview image source
            if(artImages[id]) {
                artDisplay.src = artImages[id];
            }
        });
    });

    // Keyboard Hotkeys Listener (1, 2, 3 numbers shortcut navigation)
    window.addEventListener('keydown', (e) => {
        if (document.activeElement.tagName === 'INPUT') return; // Skip if typing in command bar

        if (e.key === '1') switchSection('gallery');
        if (e.key === '2') switchSection('about');
        if (e.key === '3') switchSection('contact');
    });

    // Simple Interactive Command Line Bar Logic
    const terminalInput = document.getElementById('terminal-input');
    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const command = terminalInput.value.trim().toLowerCase();
            terminalInput.value = ''; // Clean buffer

            switch(command) {
                case 'help':
                    alert('Available commands: gallery, about, contact, clear');
                    break;
                case 'gallery':
                case '1':
                    switchSection('gallery');
                    break;
                case 'about':
                case '2':
                    switchSection('about');
                    break;
                case 'contact':
                case '3':
                    switchSection('contact');
                    break;
                case 'clear':
                    console.clear();
                    break;
                default:
                    if (command !== '') {
                        alert(`Unknown execution: "${command}". Type "help" for options.`);
                    }
            }
        }
    });
});

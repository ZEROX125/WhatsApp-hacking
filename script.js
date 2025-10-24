// ========== NAVIGATION HIGHLIGHTING ==========
document.addEventListener('DOMContentLoaded', function() {
    const currentLocation = location.pathname;
    const menuItems = document.querySelectorAll('nav ul li a');
    
    menuItems.forEach(item => {
        if (item.getAttribute('href') === currentLocation || 
            (currentLocation === '/' && item.getAttribute('href') === 'index.html')) {
            item.style.color = 'var(--accent-color)';
            item.style.borderBottom = '2px solid var(--accent-color)';
        }
    });
});

// ========== COPY TO CLIPBOARD ==========
function copyToClipboard(button) {
    const codeContainer = button.previousElementSibling;
    const code = codeContainer.textContent;
    
    navigator.clipboard.writeText(code).then(() => {
        const originalText = button.textContent;
        button.textContent = '✓ تم النسخ!';
        button.classList.add('copied');
        
        setTimeout(() => {
            button.textContent = originalText;
            button.classList.remove('copied');
        }, 2000);
    }).catch(err => {
        console.error('خطأ في النسخ:', err);
        alert('فشل نسخ النص');
    });
}

// ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== SEARCH FUNCTIONALITY ==========
function searchContent(query) {
    const posts = document.querySelectorAll('.post');
    const searchQuery = query.toLowerCase();
    let found = 0;

    posts.forEach(post => {
        const title = post.querySelector('.post-content h3').textContent.toLowerCase();
        const description = post.querySelector('.post-content p').textContent.toLowerCase();
        
        if (title.includes(searchQuery) || description.includes(searchQuery)) {
            post.style.display = 'block';
            found++;
        } else {
            post.style.display = 'none';
        }
    });

    return found;
}

// ========== FILTER BY CATEGORY ==========
function filterByCategory(category) {
    const posts = document.querySelectorAll('.post');
    
    if (category === 'all') {
        posts.forEach(post => post.style.display = 'block');
    } else {
        posts.forEach(post => {
            const postCategory = post.getAttribute('data-category');
            if (postCategory === category) {
                post.style.display = 'block';
            } else {
                post.style.display = 'none';
            }
        });
    }
}

// ========== SCROLL TO TOP BUTTON ==========
const scrollToTopBtn = document.getElementById('scrollToTopBtn');

if (scrollToTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.display = 'block';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========== LAZY LOADING FOR IMAGES ==========
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ========== FORM VALIDATION ==========
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;

    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = 'red';
            isValid = false;
        } else {
            input.style.borderColor = '';
        }
    });

    return isValid;
}

// ========== NOTIFICATION SYSTEM ==========
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background-color: ${type === 'success' ? '#00aa00' : type === 'error' ? '#ff0000' : '#0066ff'};
        color: white;
        border-radius: 5px;
        z-index: 10000;
        animation: slideInUp 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ========== DARK MODE TOGGLE ==========
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Load dark mode preference
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}

// ========== MOBILE MENU TOGGLE ==========
function toggleMobileMenu() {
    const nav = document.querySelector('nav');
    if (nav) {
        nav.classList.toggle('active');
    }
}

// ========== DOWNLOAD COUNTER ==========
function incrementDownloadCount(softwareId) {
    let counts = JSON.parse(localStorage.getItem('downloadCounts') || '{}');
    counts[softwareId] = (counts[softwareId] || 0) + 1;
    localStorage.setItem('downloadCounts', JSON.stringify(counts));
    
    const counter = document.getElementById(`download-count-${softwareId}`);
    if (counter) {
        counter.textContent = counts[softwareId];
    }
    
    showNotification('شكراً لتحميلك! تم تسجيل التحميل.', 'success');
}

// Load download counts on page load
window.addEventListener('load', () => {
    const counts = JSON.parse(localStorage.getItem('downloadCounts') || '{}');
    Object.keys(counts).forEach(softwareId => {
        const counter = document.getElementById(`download-count-${softwareId}`);
        if (counter) {
            counter.textContent = counts[softwareId];
        }
    });
});

// ========== SHARE FUNCTIONALITY ==========
function shareContent(title, url) {
    if (navigator.share) {
        navigator.share({
            title: title,
            url: url
        }).catch(err => console.log('خطأ في المشاركة:', err));
    } else {
        // Fallback for browsers that don't support Web Share API
        const text = `${title}\n${url}`;
        navigator.clipboard.writeText(text);
        showNotification('تم نسخ رابط المشاركة!', 'success');
    }
}

// ========== RATING SYSTEM ==========
function rateContent(contentId, rating) {
    let ratings = JSON.parse(localStorage.getItem('ratings') || '{}');
    ratings[contentId] = rating;
    localStorage.setItem('ratings', JSON.stringify(ratings));
    
    const stars = document.querySelectorAll(`#rating-${contentId} .star`);
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
    
    showNotification('شكراً على تقييمك!', 'success');
}

// ========== LOAD RATINGS ON PAGE LOAD ==========
window.addEventListener('load', () => {
    const ratings = JSON.parse(localStorage.getItem('ratings') || '{}');
    Object.keys(ratings).forEach(contentId => {
        const rating = ratings[contentId];
        const stars = document.querySelectorAll(`#rating-${contentId} .star`);
        stars.forEach((star, index) => {
            if (index < rating) {
                star.classList.add('active');
            }
        });
    });
});

// ========== PARALLAX EFFECT ==========
window.addEventListener('scroll', () => {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    parallaxElements.forEach(element => {
        const scrollPosition = window.pageYOffset;
        const elementOffset = element.offsetTop;
        const distance = scrollPosition - elementOffset;
        element.style.transform = `translateY(${distance * 0.5}px)`;
    });
});

// ========== INTERSECTION OBSERVER FOR ANIMATIONS ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.post, .category, .content-section').forEach(el => {
    observer.observe(el);
});

// ========== KEYBOARD SHORTCUTS ==========
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.focus();
        }
    }
    
    // Escape to close modals
    if (e.key === 'Escape') {
        const modals = document.querySelectorAll('.modal.active');
        modals.forEach(modal => modal.classList.remove('active'));
    }
});

// ========== PRINT FUNCTIONALITY ==========
function printPage() {
    window.print();
}

// ========== EXPORT TO PDF ==========
function exportToPDF(elementId, filename) {
    const element = document.getElementById(elementId);
    if (!element) {
        showNotification('لم يتم العثور على العنصر', 'error');
        return;
    }
    
    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.document.write('<html><head><title>' + filename + '</title>');
    printWindow.document.write('<link rel="stylesheet" href="css/style.css">');
    printWindow.document.write('</head><body>');
    printWindow.document.write(element.innerHTML);
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.print();
}

console.log('✓ جميع السكريبتات تم تحميلها بنجاح');


// Loading screen
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loadingScreen').classList.add('hidden');
    }, 1000);
});

// Particles background
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.width = Math.random() * 10 + 5 + 'px';
        particle.style.height = particle.style.width;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
        particlesContainer.appendChild(particle);
    }
}

createParticles();

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            mobileMenu.classList.add('hidden');
        }
    });
});

// Scroll reveal animation
function handleScrollReveal() {
    const reveals = document.querySelectorAll('.scroll-reveal');
    
    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('active');
        }
    });
}

window.addEventListener('scroll', handleScrollReveal);
handleScrollReveal(); // Initial check

// Counter animation
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200;
    
    counters.forEach(counter => {
        const animate = () => {
            const value = +counter.getAttribute('data-target');
            const data = +counter.innerText;
            const time = value / speed;
            
            if (data < value) {
                counter.innerText = Math.ceil(data + time);
                setTimeout(animate, 1);
            } else {
                counter.innerText = value + '+';
            }
        }
        
        // Start animation when element is in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animate();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
}

animateCounters();

// Parallax effect
function handleParallax() {
    const parallaxElements = document.querySelectorAll('.parallax');
    const scrolled = window.pageYOffset;
    
    parallaxElements.forEach(element => {
        const speed = element.dataset.speed || 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
}

window.addEventListener('scroll', handleParallax);

// Lightbox functionality
const lightbox = document.getElementById('lightbox');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxImage = document.getElementById('lightboxImage');
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        // Use the clicked image for lightbox
        const img = item.querySelector('img');
        lightboxImage.src = img.src.replace('w=400', 'w=800');
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

lightboxClose.addEventListener('click', () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// File upload functionality
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const fileList = document.getElementById('fileList');
let uploadedFiles = [];

if (uploadArea && fileInput && fileList) {
    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });
    
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('border-blue-500', 'bg-blue-50');
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('border-blue-500', 'bg-blue-50');
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('border-blue-500', 'bg-blue-50');
        handleFiles(e.dataTransfer.files);
    });
    
    fileInput.addEventListener('change', (e) => {
        handleFiles(e.target.files);
    });
    
    function handleFiles(files) {
        Array.from(files).forEach(file => {
            if (file.type.startsWith('image/') && file.size <= 10 * 1024 * 1024) {
                uploadedFiles.push(file);
                displayFile(file);
            } else {
                alert('Please upload only image files under 10MB');
            }
        });
    }
    
    function displayFile(file) {
        const fileItem = document.createElement('div');
        fileItem.className = 'flex items-center justify-between bg-gray-50 p-2 rounded';
        
        const fileName = document.createElement('span');
        fileName.className = 'text-sm text-gray-600 truncate';
        fileName.textContent = file.name;
        
        const removeBtn = document.createElement('button');
        removeBtn.className = 'text-red-500 hover:text-red-700';
        removeBtn.innerHTML = '×';
        removeBtn.onclick = () => {
            uploadedFiles = uploadedFiles.filter(f => f !== file);
            fileItem.remove();
        };
        
        fileItem.appendChild(fileName);
        fileItem.appendChild(removeBtn);
        fileList.appendChild(fileItem);
    }
}

// Enhanced form submission with WhatsApp integration
const inquiryForm = document.getElementById('inquiryForm');

if (inquiryForm) {
    const formInputs = inquiryForm.querySelectorAll('input, textarea, select');
    
    // Add validation styling
    formInputs.forEach(input => {
        input.addEventListener('blur', () => {
            if (input.hasAttribute('required') && input.value.trim() === '') {
                input.classList.add('border-red-500');
                input.classList.remove('border-green-500');
            } else if (input.value.trim() !== '') {
                input.classList.add('border-green-500');
                input.classList.remove('border-red-500');
            }
        });
        
        input.addEventListener('focus', () => {
            input.classList.remove('border-red-500', 'border-green-500');
        });
    });
    
    inquiryForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        formInputs.forEach(input => {
            if (input.hasAttribute('required') && input.value.trim() === '') {
                input.classList.add('border-red-500');
                isValid = false;
            }
        });
        
        if (isValid) {
            const formData = new FormData(inquiryForm);
            const name = formData.get('name');
            const phone = formData.get('phone');
            const service = formData.get('service');
            const message = formData.get('message');
            const useWhatsapp = formData.get('whatsapp');
            
            // Format WhatsApp message
            let whatsappMessage = `🧵 *Gman Fashion - New Design Inquiry*\n\n`;
            whatsappMessage += `👤 *Name:* ${name}\n`;
            whatsappMessage += `📱 *Phone:* ${phone}\n`;
            if (service) whatsappMessage += `🎯 *Service:* ${service}\n`;
            whatsappMessage += `📝 *Message:* ${message}\n`;
            
            if (uploadedFiles.length > 0) {
                whatsappMessage += `\n📎 *Attachments:* ${uploadedFiles.length} image(s) uploaded via website`;
            }
            
            whatsappMessage += `\n\n---\nSent from Gman Fashion Website`;
            
            // Create WhatsApp URL
            const whatsappNumber = '2348064592261'; // Replace with actual WhatsApp number
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
            
            if (useWhatsapp) {
                // Open WhatsApp
                window.open(whatsappUrl, '_blank');
                
                // Show success message
                const successMessage = document.createElement('div');
                successMessage.className = 'fixed top-20 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slideInRight';
                successMessage.innerHTML = `
                    <div class="flex items-center space-x-2">
                        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.149-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.05-.521-.099-.149-.446-1.077-.612-1.471-.166-.395-.331-.342-.446-.342-.114 0-.247-.017-.38-.017-.133 0-.349.05-.532.247-.182.197-.697.678-.697 1.653s.716 1.912.816 2.048c.099.136 1.414 2.151 3.422 3.012.478.207.852.331 1.143.425.479.149.916.128 1.262.078.385-.055 1.183-.482 1.351-.948.168-.467.168-.866.119-1.014-.05-.149-.174-.223-.372-.372z M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2z"/>
                        </svg>
                        <span>Opening WhatsApp... Your inquiry has been prepared!</span>
                    </div>
                `;
                document.body.appendChild(successMessage);
                
                // Remove message after 5 seconds
                setTimeout(() => {
                    successMessage.remove();
                }, 5000);
                
                // Reset form
                inquiryForm.reset();
                uploadedFiles = [];
                if (fileList) fileList.innerHTML = '';
                formInputs.forEach(input => {
                    input.classList.remove('border-green-500', 'border-red-500');
                });
            }
        }
    });
}

// Add hover sound effect (optional)
const hoverElements = document.querySelectorAll('.hover-lift, .hover-scale');

hoverElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
        // Add a subtle visual feedback
        element.style.transition = 'all 0.3s ease';
    });
});

// Dynamic header background on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.classList.add('bg-white', 'shadow-lg');
        header.classList.remove('bg-opacity-90');
    } else {
        header.classList.add('bg-opacity-90');
        header.classList.remove('shadow-lg');
    }
});

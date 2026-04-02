// ========================================
// 个人网站核心脚本 - 优化版
// ========================================

// DOM 元素缓存（减少重复查询）
const elements = {
    mobileMenu: document.getElementById('mobile-menu'),
    navMenu: document.querySelector('.nav-menu'),
    navLinks: document.querySelectorAll('.nav-link'),
    navbar: document.querySelector('.navbar'),
    yearElement: document.getElementById('current-year')
};

// ========================================
// 移动端菜单交互优化
// ========================================
const MobileMenu = {
    init() {
        if (!elements.mobileMenu || !elements.navMenu) return;
        
        elements.mobileMenu.addEventListener('click', () => this.toggle());
        elements.navLinks.forEach(link => link.addEventListener('click', () => this.close()));
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && elements.navMenu.classList.contains('active')) {
                this.close();
            }
        });
        
        // 点击菜单外部关闭
        document.addEventListener('click', (e) => {
            if (elements.navMenu.classList.contains('active') && 
                !elements.navMenu.contains(e.target) && 
                !elements.mobileMenu.contains(e.target)) {
                this.close();
            }
        });
    },
    
    toggle() {
        elements.navMenu.classList.toggle('active');
        elements.mobileMenu.classList.toggle('active');
        document.body.style.overflow = elements.navMenu.classList.contains('active') ? 'hidden' : '';
    },
    
    close() {
        elements.navMenu.classList.remove('active');
        elements.mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
};

// ========================================
// 平滑滚动与导航栏优化
// ========================================
const SmoothScroll = {
    offset: 80,
    
    init() {
        elements.navLinks.forEach(link => {
            link.addEventListener('click', (e) => this.handleLinkClick(e));
        });
        
        // 导航栏滚动效果优化
        window.addEventListener('scroll', () => this.handleScroll(), { passive: true });
    },
    
    handleLinkClick(e) {
        const href = link.getAttribute('href');
        if (!href.startsWith('#')) return;
        
        e.preventDefault();
        const targetSection = document.querySelector(href);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - this.offset;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            
            // 更新活动链接状态
            elements.navLinks.forEach(l => l.classList.remove('active-link'));
            link.classList.add('active-link');
        }
    },
    
    handleScroll() {
        const scrolled = window.scrollY > 100;
        elements.navbar.classList.toggle('scrolled', scrolled);
        
        // 高亮当前区块对应的导航链接
        this.highlightNavLink();
    },
    
    highlightNavLink() {
        const sections = document.querySelectorAll('section[id]');
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - this.offset - 100;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        elements.navLinks.forEach(link => {
            link.classList.toggle('active-link', link.getAttribute('href') === `#${current}`);
        });
    }
};

// ========================================
// IntersectionObserver - 滚动动画系统
// ========================================
const ScrollAnimations = {
    observer: null,
    fadeElements: [],
    
    init() {
        // 配置 IntersectionObserver
        const options = {
            threshold: 0.1,
            rootMargin: '0px 0px -80px 0px'
        };
        
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateEntry(entry.target);
                    this.observer.unobserve(entry.target);
                }
            });
        }, options);
        
        // 收集需要动画的元素
        this.collectElements();
        
        // 开始观察
        setTimeout(() => this.startObserving(), 100);
    },
    
    collectElements() {
        // 标题动画
        const titles = document.querySelectorAll('.section-title');
        titles.forEach(title => {
            title.style.opacity = '0';
            title.style.transform = 'translateY(30px)';
            this.fadeElements.push({ el: title, delay: 0 });
        });
        
        // 关于我段落动画
        const aboutParagraphs = document.querySelectorAll('.about-text p');
        aboutParagraphs.forEach((p, index) => {
            p.style.transitionDelay = `${index * 0.1}s`;
            this.fadeElements.push({ el: p, delay: index * 0.1 });
        });
        
        // 技能标题
        const skillsTitle = document.querySelector('.skills-galaxy h3');
        if (skillsTitle) {
            skillsTitle.style.transitionDelay = '0.3s';
            this.fadeElements.push({ el: skillsTitle, delay: 0.3 });
        }
        
        // 技能标签 - 移除 skill-planet，避免与 CSS 轨道动画冲突
        // .skill-planet 已经有 CSS 定义的轨道旋转动画，不需要额外的淡入动画
        
        // 项目卡片
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach((card, index) => {
            card.style.transitionDelay = `${index * 0.15}s`;
            this.fadeElements.push({ el: card, delay: index * 0.15 });
        });
        
        // 联系项
        const contactItems = document.querySelectorAll('.contact-item');
        contactItems.forEach((item, index) => {
            item.style.transitionDelay = `${index * 0.15}s`;
            this.fadeElements.push({ el: item, delay: index * 0.15 });
        });
        
        // 表单
        const form = document.querySelector('.form');
        if (form) {
            form.style.transitionDelay = '0.3s';
            this.fadeElements.push({ el: form, delay: 0.3 });
        }
    },
    
    startObserving() {
        this.fadeElements.forEach(({ el }) => {
            if (el) this.observer.observe(el);
        });
    },
    
    animateEntry(element) {
        element.classList.add('visible');
    }
};

// 打字机效果
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// 页面加载时的打字机效果
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-title');
    
    // 保持原有HTML结构，不应用打字机效果以避免破坏highlight标签
    // 如果需要打字机效果，建议在HTML中直接写完整内容
});

// ========================================
// 表单处理与验证优化
// ========================================
const ContactForm = {
    form: null,
    
    init() {
        this.form = document.querySelector('.form');
        if (!this.form) return;
        
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // 实时验证输入
        const inputs = this.form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearError(input));
        });
    },
    
    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        
        if (!value) {
            this.showError(field, '此字段不能为空');
            isValid = false;
        } else if (field.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                this.showError(field, '请输入有效的邮箱地址');
                isValid = false;
            }
        }
        
        return isValid;
    },
    
    showError(field, message) {
        field.style.borderColor = '#fc8181';
        field.style.boxShadow = '0 0 0 4px rgba(252, 129, 129, 0.2)';
        
        let errorEl = field.parentElement.querySelector('.error-message');
        if (!errorEl) {
            errorEl = document.createElement('div');
            errorEl.className = 'error-message';
            errorEl.style.cssText = 'color: #e53e3e; font-size: 0.85rem; margin-top: 6px; display: none;';
            field.parentElement.appendChild(errorEl);
        }
        errorEl.textContent = message;
        errorEl.style.display = 'block';
    },
    
    clearError(field) {
        field.style.borderColor = '#e2e8f0';
        field.style.boxShadow = 'none';
        const errorEl = field.parentElement.querySelector('.error-message');
        if (errorEl) errorEl.style.display = 'none';
    },
    
    async handleSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(this.form);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');
        
        // 验证所有字段
        let isValid = true;
        this.form.querySelectorAll('input, textarea').forEach(field => {
            if (!this.validateField(field)) isValid = false;
        });
        
        if (!isValid) return;
        
        // 显示加载状态
        const submitBtn = this.form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '发送中...';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';
        
        try {
            // 模拟发送（实际应用中替换为真实的 API 调用）
            await this.simulateSend();
            Notification.show('消息发送成功！我会尽快回复您。', 'success');
            this.form.reset();
        } catch (error) {
            Notification.show('发送失败，请稍后重试。', 'error');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            submitBtn.style.opacity = '1';
        }
    },
    
    simulateSend() {
        return new Promise(resolve => setTimeout(resolve, 1500));
    }
};

// ========================================
// 通知系统优化
// ========================================
const Notification = {
    show(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        Object.assign(notification.style, {
            position: 'fixed',
            top: '100px',
            right: '30px',
            padding: '16px 24px',
            borderRadius: '12px',
            color: 'white',
            fontWeight: '600',
            fontSize: '0.95rem',
            zIndex: '10001',
            transform: 'translateX(120%)',
            transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
            maxWidth: '400px',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)'
        });
        
        // 设置背景颜色
        const colors = {
            success: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
            error: 'linear-gradient(135deg, #f56565 0%, #e53e3e 100%)',
            info: 'linear-gradient(135deg, #4299e1 0%, #3182ce 100%)'
        };
        notification.style.background = colors[type] || colors.info;
        
        document.body.appendChild(notification);
        
        // 显示动画
        requestAnimationFrame(() => {
            notification.style.transform = 'translateX(0)';
        });
        
        // 自动隐藏
        setTimeout(() => {
            notification.style.transform = 'translateX(120%)';
            setTimeout(() => document.body.removeChild(notification), 400);
        }, 3500);
    }
};

// ========================================
// 主题切换功能（可选）
// ========================================
const ThemeToggle = {
    isDarkMode: false,
    
    init() {
        this.loadTheme();
        this.createToggleButton();
    },
    
    loadTheme() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            this.isDarkMode = true;
            document.body.classList.add('dark-mode');
        }
    },
    
    toggle() {
        this.isDarkMode = !this.isDarkMode;
        document.body.classList.toggle('dark-mode', this.isDarkMode);
        localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
    },
    
    createToggleButton() {
        const button = document.createElement('button');
        button.id = 'theme-toggle';
        button.innerHTML = '<i class="fas fa-moon"></i>';
        button.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            cursor: pointer;
            z-index: 999;
            box-shadow: 0 4px 20px rgba(102, 126, 234, 0.4);
            transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            font-size: 1.2rem;
        `;
        
        button.addEventListener('click', () => {
            this.toggle();
            button.innerHTML = this.isDarkMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
            button.style.transform = 'rotate(360deg) scale(1.1)';
            setTimeout(() => button.style.transform = 'rotate(0deg) scale(1)', 300);
        });
        
        document.body.appendChild(button);
    }
};

// ========================================
// 性能优化工具函数
// ========================================
const Utils = {
    // 防抖函数
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    // 节流函数
    throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },
    
    // 图片懒加载
    lazyLoadImages() {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
};

// ========================================
// 页面初始化
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // 初始化所有模块
    MobileMenu.init();
    SmoothScroll.init();
    ScrollAnimations.init();
    ContactForm.init();
    ThemeToggle.init();
    Utils.lazyLoadImages();
    
    // 设置当前年份
    if (elements.yearElement) {
        elements.yearElement.textContent = new Date().getFullYear();
    }
    
    // 页面加载完成标记
    document.body.classList.add('loaded');
    
    // 控制台输出信息
    console.log('%c欢迎访问胡黄成霖的个人网站 🎉', 
        'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 10px 20px; font-size: 16px; border-radius: 5px; font-weight: bold;');
    console.log('%c如有合作意向，欢迎通过网站联系我！', 
        'background: #f0f0f0; color: #333; padding: 8px 16px; font-size: 14px; border-radius: 3px;');
});

// ========================================
// 动态注入 CSS 动画
// ========================================
const style = document.createElement('style');
style.textContent = `
    /* 深色模式样式 - 重新设计 */
    .dark-mode {
        --text-dark: #e2e8f0;
        --text-light: #a0aec0;
        --bg-light: #0f172a;
        --bg-white: #1e293b;
        --bg-card: #334155;
        --border-color: rgba(148, 163, 184, 0.1);
        --glow-primary: 0 0 30px rgba(139, 92, 246, 0.3);
    }
    
    .dark-mode body {
        background: var(--bg-light);
        color: var(--text-dark);
    }
    
    .dark-mode .navbar {
        background: rgba(15, 23, 42, 0.98);
        backdrop-filter: blur(20px) saturate(180%);
        border-bottom: 1px solid var(--border-color);
        box-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);
    }
    
    .dark-mode .nav-logo h3 {
        background: linear-gradient(135deg, #a78bfa 0%, #c084fc 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        filter: drop-shadow(0 0 20px rgba(167, 139, 250, 0.5));
    }
    
    .dark-mode .nav-link {
        color: var(--text-dark);
    }
    
    .dark-mode .nav-link::before {
        background: linear-gradient(135deg, rgba(167, 139, 250, 0.15), rgba(192, 132, 252, 0.15));
    }
    
    .dark-mode .nav-link:hover,
    .dark-mode .nav-link.active-link {
        color: #c084fc;
        background: linear-gradient(135deg, rgba(167, 139, 250, 0.2), rgba(192, 132, 252, 0.2));
    }
    
    .dark-mode .nav-link::after {
        background: linear-gradient(135deg, #a78bfa, #c084fc);
        box-shadow: 0 0 15px rgba(167, 139, 250, 0.6);
    }
    
    .dark-mode .hero {
        background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%);
        position: relative;
    }
    
    .dark-mode .hero::before {
        background: 
            radial-gradient(circle at 20% 50%, rgba(167, 139, 250, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(192, 132, 252, 0.12) 0%, transparent 50%);
    }
    
    .dark-mode .highlight {
        background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        filter: drop-shadow(0 0 20px rgba(251, 191, 36, 0.5));
    }
    
    .dark-mode .avatar {
        background: rgba(167, 139, 250, 0.2);
        backdrop-filter: blur(20px);
        border: 4px solid rgba(167, 139, 250, 0.5);
        box-shadow: 
            0 20px 60px rgba(0, 0, 0, 0.4),
            inset 0 0 40px rgba(167, 139, 250, 0.2),
            0 0 40px rgba(167, 139, 250, 0.3);
    }
    
    .dark-mode .about,
    .dark-mode .contact {
        background: var(--bg-white);
        border-top: 1px solid var(--border-color);
        border-bottom: 1px solid var(--border-color);
    }
    
    .dark-mode .projects {
        background: linear-gradient(180deg, var(--bg-light) 0%, #1e293b 100%);
    }
    
    .dark-mode .project-card {
        background: var(--bg-card);
        border: 1px solid var(--border-color);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
    }
    
    .dark-mode .project-card:hover {
        box-shadow: 
            0 10px 40px rgba(0, 0, 0, 0.5),
            0 0 30px rgba(167, 139, 250, 0.2);
    }
    
    .dark-mode .project-card::before {
        background: linear-gradient(135deg, #a78bfa, #c084fc);
    }
    
    .dark-mode .project-icon {
        background: linear-gradient(135deg, #a78bfa 0%, #c084fc 100%);
        box-shadow: 0 10px 30px rgba(167, 139, 250, 0.4);
    }
    
    .dark-mode .project-card:hover .project-icon {
        box-shadow: 0 15px 40px rgba(167, 139, 250, 0.6);
    }
    
    .dark-mode .project-card h3 {
        color: var(--text-dark);
    }
    
    .dark-mode .project-card:hover h3 {
        color: #c084fc;
    }
    
    .dark-mode .project-card p {
        color: var(--text-light);
    }
    
    .dark-mode .section-title {
        color: var(--text-dark);
    }
    
    .dark-mode .section-title::after {
        background: linear-gradient(135deg, #a78bfa, #c084fc);
        box-shadow: 0 0 20px rgba(167, 139, 250, 0.5);
    }
    
    .dark-mode .about-text p {
        color: var(--text-light);
    }
    
    .dark-mode .skills h3 {
        color: var(--text-dark);
    }
    
    .dark-mode .skill-tag {
        background: linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%);
        box-shadow: 0 4px 15px rgba(96, 165, 250, 0.3);
        color: white;
    }
    
    .dark-mode .skill-tag:hover {
        box-shadow: 0 8px 25px rgba(96, 165, 250, 0.5);
    }
    
    /* 深色模式下保留各技能的独特色彩 */
    .dark-mode .skill-tag:nth-child(1) { /* HTML/CSS - 粉红色 */
        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        box-shadow: 0 4px 15px rgba(245, 87, 108, 0.3);
    }
    .dark-mode .skill-tag:nth-child(1):hover {
        box-shadow: 0 8px 25px rgba(245, 87, 108, 0.5),
                    0 0 20px rgba(245, 87, 108, 0.3);
    }
    
    .dark-mode .skill-tag:nth-child(2) { /* JavaScript - 橙黄色 */
        background: linear-gradient(135deg, #f6d365 0%, #fda085 100%);
        box-shadow: 0 4px 15px rgba(253, 160, 133, 0.3);
    }
    .dark-mode .skill-tag:nth-child(2):hover {
        box-shadow: 0 8px 25px rgba(253, 160, 133, 0.5),
                    0 0 20px rgba(253, 160, 133, 0.3);
    }
    
    .dark-mode .skill-tag:nth-child(3) { /* PHP - 紫色 */
        background: linear-gradient(135deg, #a78bfa 0%, #c084fc 100%);
        box-shadow: 0 4px 15px rgba(167, 139, 250, 0.3);
    }
    .dark-mode .skill-tag:nth-child(3):hover {
        box-shadow: 0 8px 25px rgba(167, 139, 250, 0.5),
                    0 0 20px rgba(167, 139, 250, 0.3);
    }
    
    .dark-mode .skill-tag:nth-child(4) { /* MySQL - 蓝色 */
        background: linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%);
        box-shadow: 0 4px 15px rgba(96, 165, 250, 0.3);
    }
    .dark-mode .skill-tag:nth-child(4):hover {
        box-shadow: 0 8px 25px rgba(96, 165, 250, 0.5),
                    0 0 20px rgba(96, 165, 250, 0.3);
    }
    
    .dark-mode .skill-tag:nth-child(5) { /* Linux - 绿色 */
        background: linear-gradient(135deg, #4ade80 0%, #22d3ee 100%);
        box-shadow: 0 4px 15px rgba(74, 222, 128, 0.3);
    }
    .dark-mode .skill-tag:nth-child(5):hover {
        box-shadow: 0 8px 25px rgba(74, 222, 128, 0.5),
                    0 0 20px rgba(74, 222, 128, 0.3);
    }
    
    .dark-mode .skill-tag:nth-child(6) { /* C++ - 粉黄色 */
        background: linear-gradient(135deg, #fb7185 0%, #fde047 100%);
        box-shadow: 0 4px 15px rgba(251, 113, 133, 0.3);
    }
    .dark-mode .skill-tag:nth-child(6):hover {
        box-shadow: 0 8px 25px rgba(251, 113, 133, 0.5),
                    0 0 20px rgba(251, 113, 133, 0.3);
    }
    
    .dark-mode .contact-item {
        background: linear-gradient(135deg, rgba(167, 139, 250, 0.1), rgba(192, 132, 252, 0.1));
        color: var(--text-dark);
    }
    
    .dark-mode .contact-item:hover {
        background: linear-gradient(135deg, rgba(167, 139, 250, 0.2), rgba(192, 132, 252, 0.2));
    }
    
    .dark-mode .contact-item i {
        background: linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%);
        box-shadow: 0 8px 25px rgba(96, 165, 250, 0.4);
    }
    
    .dark-mode .contact-item:hover i {
        box-shadow: 0 12px 35px rgba(96, 165, 250, 0.6);
    }
    
    .dark-mode .form-group input,
    .dark-mode .form-group textarea {
        background: var(--bg-card);
        border-color: var(--border-color);
        color: var(--text-dark);
    }
    
    .dark-mode .form-group input:focus,
    .dark-mode .form-group textarea:focus {
        border-color: #a78bfa;
        box-shadow: 0 0 0 4px rgba(167, 139, 250, 0.2);
    }
    
    .dark-mode .form-group input::placeholder,
    .dark-mode .form-group textarea::placeholder {
        color: var(--text-light);
    }
    
    .dark-mode .btn-primary {
        background: linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%);
        box-shadow: 0 8px 20px rgba(139, 92, 246, 0.4);
    }
    
    .dark-mode .btn-primary:hover {
        box-shadow: 0 12px 30px rgba(139, 92, 246, 0.6);
    }
    
    .dark-mode .btn-secondary {
        background: rgba(167, 139, 250, 0.15);
        backdrop-filter: blur(10px);
        border: 2px solid rgba(167, 139, 250, 0.5);
    }
    
    .dark-mode .btn-secondary:hover {
        background: rgba(167, 139, 250, 0.25);
        border-color: rgba(167, 139, 250, 0.8);
    }
    
    .dark-mode .footer {
        background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
        border-top: 1px solid var(--border-color);
    }
    
    .dark-mode .beian-info a {
        color: #cbd5e0;
    }
    
    .dark-mode .beian-info a:hover {
        color: #a78bfa;
        background: rgba(167, 139, 250, 0.1);
    }
    
    .dark-mode #theme-toggle {
        background: linear-gradient(135deg, #a78bfa 0%, #c084fc 100%);
        box-shadow: 0 4px 20px rgba(167, 139, 250, 0.5);
    }
    
    /* 错误提示样式 */
    .error-message {
        animation: shake 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-8px); }
        75% { transform: translateX(8px); }
    }
    
    /* 加载状态 */
    body {
        opacity: 0;
        transition: opacity 0.6s ease;
    }
    
    body.loaded {
        opacity: 1;
    }
    
    /* 按钮按压效果 */
    .btn:active {
        transform: translateY(-2px) scale(0.98);
    }
    
    /* 技能标签脉冲效果 */
    .skill-tag:hover {
        animation: skillPulse 1.5s infinite;
    }
    
    @keyframes skillPulse {
        0%, 100% { box-shadow: 0 4px 15px rgba(79, 172, 254, 0.3); }
        50% { box-shadow: 0 8px 25px rgba(79, 172, 254, 0.6); }
    }
    
    /* 深色模式下的光晕效果增强 */
    .dark-mode .project-icon::before {
        background: radial-gradient(circle, rgba(167, 139, 250, 0.3), transparent 70%);
    }
    
    .dark-mode .avatar::before {
        background: radial-gradient(circle, rgba(167, 139, 250, 0.4), transparent 70%);
    }
`;

document.head.appendChild(style);
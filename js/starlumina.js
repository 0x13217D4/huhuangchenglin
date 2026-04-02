/**
 * ========================================
 * 星芒主题 - 宇宙级交互系统
 * StarLumina Theme - Cosmic Interaction System
 * ========================================
 * Version: 1.0.0
 * Author: StarLumina Studio
 */

// ========================================
// 1. 星芒背景 Canvas 动画
// ========================================
const StarfieldBackground = {
    canvas: null,
    ctx: null,
    stars: [],
    meteors: [],
    
    init() {
        this.canvas = document.getElementById('stars-canvas');
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.resize();
        this.createStars();
        this.createMeteors();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
    },
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    },
    
    createStars() {
        const starCount = Math.floor((this.canvas.width * this.canvas.height) / 5000);
        
        for (let i = 0; i < starCount; i++) {
            this.stars.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2 + 0.5,
                brightness: Math.random(),
                twinkleSpeed: Math.random() * 0.02 + 0.01
            });
        }
    },
    
    createMeteors() {
        setInterval(() => {
            if (Math.random() > 0.7) {
                this.meteors.push({
                    x: Math.random() * this.canvas.width,
                    y: 0,
                    length: Math.random() * 80 + 40,
                    speed: Math.random() * 3 + 2,
                    angle: Math.PI / 4
                });
            }
        }, 2000);
    },
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 绘制星星
        this.stars.forEach(star => {
            star.brightness += star.twinkleSpeed;
            if (star.brightness > 1 || star.brightness < 0.3) {
                star.twinkleSpeed *= -1;
            }
            
            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 255, 255, ${star.brightness})`;
            this.ctx.fill();
        });
        
        // 绘制流星
        this.meteors = this.meteors.filter(meteor => meteor.y < this.canvas.height);
        
        this.meteors.forEach(meteor => {
            meteor.x += meteor.speed;
            meteor.y += meteor.speed;
            
            const gradient = this.ctx.createLinearGradient(
                meteor.x, meteor.y,
                meteor.x - meteor.length * Math.cos(meteor.angle),
                meteor.y - meteor.length * Math.sin(meteor.angle)
            );
            gradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
            gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
            
            this.ctx.beginPath();
            this.ctx.moveTo(meteor.x, meteor.y);
            this.ctx.lineTo(
                meteor.x - meteor.length * Math.cos(meteor.angle),
                meteor.y - meteor.length * Math.sin(meteor.angle)
            );
            this.ctx.strokeStyle = gradient;
            this.ctx.lineWidth = 2;
            this.ctx.stroke();
        });
        
        requestAnimationFrame(() => this.animate());
    }
};

// ========================================
// 2. 打字机效果
// ========================================
const TypewriterEffect = {
    texts: [
        '全栈开发者',
        'UI/UX 设计师',
        '开源贡献者',
        '技术探索者'
    ],
    element: null,
    textIndex: 0,
    charIndex: 0,
    isDeleting: false,
    
    init() {
        this.element = document.querySelector('.typing-text');
        if (!this.element) return;
        
        this.type();
    },
    
    type() {
        const currentText = this.texts[this.textIndex];
        
        if (this.isDeleting) {
            this.element.textContent = currentText.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.element.textContent = currentText.substring(0, this.charIndex + 1);
            this.charIndex++;
        }
        
        let typeSpeed = this.isDeleting ? 50 : 100;
        
        if (!this.isDeleting && this.charIndex === currentText.length) {
            typeSpeed = 2000; // 完成一个词后暂停
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex = (this.textIndex + 1) % this.texts.length;
            typeSpeed = 500;
        }
        
        setTimeout(() => this.type(), typeSpeed);
    }
};

// ========================================
// 3. 滚动驱动动画
// ========================================
const ScrollAnimations = {
    observer: null,
    
    init() {
        const options = {
            threshold: 0.1,
            rootMargin: '0px 0px -80px 0px'
        };
        
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    this.observer.unobserve(entry.target);
                }
            });
        }, options);
        
        this.observeElements();
    },
    
    observeElements() {
        // 移除 skill-planet 和 skill-tag，避免与静态布局冲突
        const elements = document.querySelectorAll('.project-card, .contact-card, .about-card');
        elements.forEach((el, index) => {
            // 不设置初始隐藏状态，让 CSS 控制显示
            this.observer.observe(el);
        });
    }
};

// ========================================
// 5. 移动端菜单
// ========================================
const MobileMenu = {
    toggle: null,
    menu: null,
    
    init() {
        this.toggle = document.getElementById('mobile-menu');
        this.menu = document.querySelector('.nav-menu');
        
        if (!this.toggle || !this.menu) return;
        
        this.toggle.addEventListener('click', () => this.toggleMenu());
        
        // 点击链接关闭菜单
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => this.closeMenu());
        });
    },
    
    toggleMenu() {
        this.toggle.classList.toggle('active');
        this.menu.classList.toggle('active');
        document.body.style.overflow = this.menu.classList.contains('active') ? 'hidden' : '';
    },
    
    closeMenu() {
        this.toggle.classList.remove('active');
        this.menu.classList.remove('active');
        document.body.style.overflow = '';
    }
};

// ========================================
// 6. 导航栏滚动效果
// ========================================
const NavbarScroll = {
    navbar: null,
    
    init() {
        this.navbar = document.querySelector('.navbar');
        if (!this.navbar) return;
        
        window.addEventListener('scroll', () => this.handleScroll(), { passive: true });
    },
    
    handleScroll() {
        const scrolled = window.scrollY > 100;
        this.navbar.classList.toggle('scrolled', scrolled);
    }
};

// ========================================
// 7. 表单验证与提交
// ========================================
const ContactForm = {
    form: null,
    submitBtn: null,
    isSubmitting: false,
    
    // 验证规则 - 增强安全性
    validationRules: {
        name: {
            required: true,
            minLength: 1,
            maxLength: 100,
            // 只阻止明显的攻击性输入，允许所有正常字符
            pattern: /^[^<>"'\x00-\x1F\x7F]+$/,
            messages: {
                required: '请输入您的姓名',
                minLength: '请输入您的姓名',
                maxLength: '姓名不能超过 100 个字符',
                pattern: '姓名包含非法字符'
            }
        },
        email: {
            required: true,
            // 严格的邮箱格式验证
            pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            messages: {
                required: '请输入您的邮箱地址',
                pattern: '请输入有效的邮箱地址（例如：example@email.com）'
            }
        },
        message: {
            required: true,
            maxLength: 1000,
            messages: {
                required: '请输入消息内容',
                maxLength: '消息内容不能超过 1000 个字符'
            }
        }
    },
    
    init() {
        this.form = document.querySelector('.form');
        this.submitBtn = this.form?.querySelector('.submit-btn');
        
        if (!this.form || !this.submitBtn) return;
        
        // 绑定事件监听器
        this.attachEventListeners();
        
        // 初始化所有输入字段的验证状态
        this.initializeValidation();
    },
    
    attachEventListeners() {
        // 表单提交事件
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // 实时验证 - input 和 change 事件
        this.form.querySelectorAll('input, textarea').forEach(input => {
            input.addEventListener('input', () => this.validateField(input));
            input.addEventListener('change', () => this.validateField(input));
            input.addEventListener('blur', () => this.validateField(input));
        });
    },
    
    initializeValidation() {
        const inputs = this.form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            // 移除旧的验证状态
            input.classList.remove('valid', 'invalid');
            const errorEl = input.parentElement.querySelector('.error-message');
            if (errorEl) errorEl.remove();
        });
    },
    
    // 验证单个字段
    validateField(field) {
        const fieldName = field.name;
        const rules = this.validationRules[fieldName];
        
        if (!rules) return true;
        
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';
        
        // 必填验证
        if (rules.required && !value) {
            isValid = false;
            errorMessage = rules.messages.required;
        }
        // 最小长度验证
        else if (rules.minLength && value.length < rules.minLength) {
            isValid = false;
            errorMessage = rules.messages.minLength;
        }
        // 最大长度验证
        else if (rules.maxLength && value.length > rules.maxLength) {
            isValid = false;
            errorMessage = rules.messages.maxLength;
        }
        // 正则表达式验证
        else if (rules.pattern && !rules.pattern.test(value)) {
            isValid = false;
            errorMessage = rules.messages.pattern;
        }
        
        // 更新字段状态
        this.updateFieldStatus(field, isValid, errorMessage);
        
        return isValid;
    },
    
    // 更新字段状态
    updateFieldStatus(field, isValid, errorMessage) {
        const formGroup = field.closest('.form-group');
        if (!formGroup) return;
        
        // 移除旧的状态
        field.classList.remove('valid', 'invalid');
        
        // 移除错误消息
        const oldError = formGroup.querySelector('.error-message');
        if (oldError) oldError.remove();
        
        // 只在有错误或已输入内容时显示状态
        if (!isValid || field.value.trim()) {
            if (isValid && field.value.trim()) {
                field.classList.add('valid');
            } else if (!isValid) {
                field.classList.add('invalid');
                
                // 创建错误消息元素
                const errorEl = document.createElement('div');
                errorEl.className = 'error-message';
                errorEl.textContent = errorMessage;
                formGroup.appendChild(errorEl);
            }
        }
    },
    
    // 验证整个表单
    validateForm() {
        const inputs = this.form.querySelectorAll('input, textarea');
        let isFormValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isFormValid = false;
            }
        });
        
        return isFormValid;
    },
    
    async handleSubmit(e) {
        e.preventDefault();
        
        // 防止重复提交
        if (this.isSubmitting) return;
        
        // 验证表单
        if (!this.validateForm()) {
            this.showNotification('❌ 请检查并修正表单中的错误', 'error');
            return;
        }
        
        this.isSubmitting = true;
        const originalText = this.submitBtn.innerHTML;
        
        // 禁用提交按钮
        this.submitBtn.disabled = true;
        this.submitBtn.style.pointerEvents = 'none';
        this.submitBtn.setAttribute('aria-disabled', 'true');
        
        // 加载状态
        this.submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>发送中...</span>';
        
        try {
            // 获取表单数据
            const formData = new FormData(this.form);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                message: formData.get('message')
            };
            
            // 发送邮件
            await this.simulateSendEmail(data);
            
            // 成功处理
            this.showNotification('✨ 消息已发送！我会尽快回复您。', 'success');
            this.form.reset();
            this.initializeValidation();
            
        } catch (error) {
            console.error('发送失败:', error);
            // 显示详细的错误信息
            let errorMsg = '❌ 发送失败，请稍后重试。';
            
            // 处理频率限制错误
            if (error.message && error.message.includes('HTTP 429')) {
                try {
                    const errorData = JSON.parse(error.message.substring(error.message.indexOf('{')));
                    if (errorData.retryAfter) {
                        const seconds = errorData.retryAfter;
                        errorMsg = `⏱️ 提交过于频繁，请 ${seconds} 秒后再试`;
                    } else {
                        errorMsg = '⏱️ 提交过于频繁，请稍后再试';
                    }
                } catch (e) {
                    errorMsg = '⏱️ 提交过于频繁，请稍后再试';
                }
            } else if (error.message && error.message.includes('表单验证失败')) {
                try {
                    const errorData = JSON.parse(error.message.substring(error.message.indexOf('{')));
                    if (errorData.errors && Array.isArray(errorData.errors)) {
                        // 合并所有错误信息
                        errorMsg = '❌ ' + errorData.errors.join('\n');
                    }
                } catch (e) {
                    // 解析失败，使用默认消息
                    console.error('解析错误数据失败:', e);
                }
            } else if (error.message && error.message.includes('HTTP 400')) {
                // 其他 400 错误
                try {
                    const errorData = JSON.parse(error.message.substring(error.message.indexOf('{')));
                    if (errorData.errors && Array.isArray(errorData.errors)) {
                        errorMsg = '❌ ' + errorData.errors.join('\n');
                    } else if (errorData.message) {
                        errorMsg = '❌ ' + errorData.message;
                    }
                } catch (e) {
                    console.error('解析错误数据失败:', e);
                }
            }
            this.showNotification(errorMsg, 'error');
        } finally {
            // 恢复按钮状态
            this.submitBtn.innerHTML = originalText;
            this.submitBtn.disabled = false;
            this.submitBtn.style.pointerEvents = '';
            this.submitBtn.removeAttribute('aria-disabled');
            this.isSubmitting = false;
        }
    },
    
    // 模拟发送邮件（实际项目中替换为真实的 API 调用）
    simulateSendEmail(data) {
        return new Promise((resolve, reject) => {
            // 使用绝对路径确保正确访问 API
            const apiPath = 'api/submit-contact.php';
            console.log('正在提交表单到:', apiPath);
            console.log('提交数据:', data);
            
            fetch(apiPath, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: new URLSearchParams({
                    name: data.name,
                    email: data.email,
                    message: data.message
                })
            })
            .then(response => {
                console.log('API 响应状态:', response.status);
                
                // 检查响应状态
                if (!response.ok) {
                    return response.text().then(text => {
                        console.error('API 返回错误:', text);
                        throw new Error(`HTTP ${response.status}: ${text}`);
                    });
                }
                return response.json();
            })
            .then(result => {
                if (result.success) {
                    console.log('✅ 提交成功:', result);
                    resolve(result);
                } else {
                    console.error('❌ 提交失败:', result.message);
                    reject(new Error(result.message || '提交失败'));
                }
            })
            .catch(error => {
                console.error('网络错误:', error);
                console.error('错误堆栈:', error.stack);
                reject(error);
            });
        });
    },
    
    showNotification(message, type) {
        // 移除已存在的通知
        const existingNotification = document.querySelector('.form-notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        const notification = document.createElement('div');
        notification.className = `form-notification notification-${type}`;
        
        // 使用 textContent 而不是 innerHTML 防止 XSS
        const content = document.createElement('div');
        content.className = 'notification-content';
        
        const icon = document.createElement('i');
        icon.className = type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle';
        
        const textSpan = document.createElement('span');
        textSpan.textContent = message; // 使用 textContent 安全地设置文本
        
        content.appendChild(icon);
        content.appendChild(textSpan);
        notification.appendChild(content);
        
        // 设置样式
        Object.assign(notification.style, {
            position: 'fixed',
            top: '100px',
            right: '30px',
            padding: '16px 24px',
            background: type === 'success' 
                ? 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)'
                : 'linear-gradient(135deg, #f56565 0%, #e53e3e 100%)',
            color: 'white',
            borderRadius: '12px',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
            zIndex: '10001',
            animation: 'slideInRight 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            minWidth: '280px',
            maxWidth: '400px'
        });
        
        document.body.appendChild(notification);
        
        // 自动关闭
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.4s ease forwards';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 400);
        }, 3500);
    }
};

// ========================================
// 8. 页面初始化
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // 初始化所有模块
    StarfieldBackground.init();
    TypewriterEffect.init();
    ScrollAnimations.init();
    MobileMenu.init();
    NavbarScroll.init();
    ContactForm.init();
    
    // 设置当前年份
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
    
    // 控制台信息
    console.log('%c🌟 欢迎访问胡黄成霖的星芒空间！', 
        'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 12px 24px; font-size: 16px; border-radius: 8px; font-weight: bold;');
    console.log('%c✨ 探索宇宙的无限可能...', 
        'background: rgba(255, 255, 255, 0.1); color: #cbd5e0; padding: 8px 16px; font-size: 14px; border-radius: 4px;');
});

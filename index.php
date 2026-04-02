<?php
/**
 * ========================================
 * 星芒云网络工作室 - 主页
 * StarLumina Studio - Homepage
 * Version: 1.0.0
 * ========================================
 */

// 页面配置
$page_title = "胡黄成霖 - 星芒云网络工作室";
$page_description = "专注于高质量 Web 应用开发，用技术实现创意，用代码创造价值";
$current_year = date('Y');
?>
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo $page_title; ?></title>
    <meta name="description" content="<?php echo $page_description; ?>">
    <link rel="stylesheet" href="css/starlumina.css">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
</head>
<body class="stardust-theme">
    <!-- 星空背景 -->
    <div class="universe-bg">
        <canvas id="stars-canvas"></canvas>
        <div class="nebula nebula-1"></div>
        <div class="nebula nebula-2"></div>
        <div class="meteor-shower"></div>
    </div>

    <!-- 导航栏 - 玻璃态设计 -->
    <nav class="navbar glass-effect">
        <div class="nav-container">
            <div class="nav-logo">
                <div class="logo-symbol">
                    <i class="fas fa-star"></i>
                </div>
                <h3>
                    <span class="main-title">胡黄成霖</span>
                    <span class="subtitle">StarLumina Developer</span>
                </h3>
            </div>
            <ul class="nav-menu">
                <li class="nav-item">
                    <a href="#home" class="nav-link">
                        <i class="fas fa-home"></i>
                        <span>首页</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="#about" class="nav-link">
                        <i class="fas fa-user-astronaut"></i>
                        <span>关于我</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="#projects" class="nav-link">
                        <i class="fas fa-rocket"></i>
                        <span>项目</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="#contact" class="nav-link">
                        <i class="fas fa-envelope"></i>
                        <span>联系我</span>
                    </a>
                </li>
            </ul>
            <div class="nav-toggle" id="mobile-menu">
                <span class="bar"></span>
                <span class="bar"></span>
                <span class="bar"></span>
            </div>
        </div>
    </nav>

    <!-- 主页部分 - 宇宙英雄区域 -->
    <section id="home" class="hero cosmic-hero">
        <div class="hero-container">
            <div class="hero-content">
                <div class="hero-badge">
                    <i class="fas fa-meteor"></i>
                    <span>探索技术的可能性</span>
                </div>
                <h1 class="hero-title">你好，我是<span class="highlight stardust-text">胡黄成霖</span></h1>
                <p class="hero-subtitle">
                    <span class="typing-text"></span>
                    <span class="cursor">|</span>
                </p>
                <p class="hero-description">
                    专注于高质量 Web 应用开发<br>
                    用技术实现创意，用代码创造价值
                </p>
                <div class="hero-buttons">
                    <a href="#projects" class="btn btn-primary galaxy-btn">
                        <i class="fas fa-rocket"></i>
                        <span>查看项目</span>
                    </a>
                    <a href="#contact" class="btn btn-secondary quantum-btn">
                        <i class="fas fa-paper-plane"></i>
                        <span>联系我</span>
                    </a>
                </div>
                <!-- 轨道装饰 -->
                <div class="orbit-decoration">
                    <div class="orbit-ring ring-1"></div>
                    <div class="orbit-ring ring-2"></div>
                    <div class="orbit-ring ring-3"></div>
                </div>
            </div>
            <div class="hero-image">
                <div class="avatar-container">
                    <div class="avatar-glow"></div>
                    <div class="avatar-ring"></div>
                    <div class="avatar">
                        <i class="fas fa-user-astronaut"></i>
                    </div>
                    <div class="floating-stars">
                        <i class="fas fa-star star-1"></i>
                        <i class="fas fa-star star-2"></i>
                        <i class="fas fa-star star-3"></i>
                        <i class="fas fa-star star-4"></i>
                    </div>
                </div>
            </div>
        </div>
        <!-- 滚动提示 -->
        <div class="scroll-indicator">
            <div class="mouse">
                <div class="wheel"></div>
            </div>
            <p>向下滚动</p>
        </div>
    </section>

    <!-- 关于我部分 -->
    <section id="about" class="about cosmic-section">
        <div class="container">
            <h2 class="section-title stardust-title">
                <i class="fas fa-user-astronaut"></i>
                <span>关于我</span>
                <div class="title-glow"></div>
            </h2>
            <div class="about-content">
                <div class="about-card glass-effect">
                    <div class="card-header">
                        <div class="planet-icon">
                            <i class="fas fa-globe"></i>
                        </div>
                        <h3>开发者的故事</h3>
                    </div>
                    <div class="about-text">
                        <p>我是一名全栈开发者，专注于构建高性能、用户友好的 Web 应用。拥有扎实的技术基础，熟悉从前端到后端的完整开发流程。</p>
                        <p>我热爱探索新技术，享受解决复杂的技术挑战，致力于将创意转化为实际的数字产品。在多个技术领域都有丰富的实践经验，能够提供全方位的技术解决方案。</p>
                        
                        <!-- 技能星系 -->
                        <div class="skills-galaxy">
                            <h3><i class="fas fa-star"></i> 技能专长</h3>
                            <div class="skill-orbits">
                                <!-- 前端开发技能卡片 -->
                                <div class="skill-card">
                                    <div class="skill-card-icon">
                                        <i class="fas fa-code"></i>
                                        <div class="icon-glow-ring"></div>
                                    </div>
                                    <h4 class="skill-card-title">前端开发</h4>
                                    <div class="skill-tags">
                                        <span class="skill-tag" data-tooltip="网页结构与样式"><i class="fab fa-html5"></i> HTML/CSS</span>
                                        <span class="skill-tag" data-tooltip="交互与动态效果"><i class="fab fa-js-square"></i> JavaScript</span>
                                    </div>
                                </div>
                                
                                <!-- 后端开发技能卡片 -->
                                <div class="skill-card">
                                    <div class="skill-card-icon">
                                        <i class="fas fa-server"></i>
                                        <div class="icon-glow-ring"></div>
                                    </div>
                                    <h4 class="skill-card-title">后端开发</h4>
                                    <div class="skill-tags">
                                        <span class="skill-tag" data-tooltip="后端开发"><i class="fab fa-php"></i> PHP</span>
                                        <span class="skill-tag" data-tooltip="数据库管理"><i class="fas fa-database"></i> MySQL</span>
                                    </div>
                                </div>
                                
                                <!-- 系统运维技能卡片 -->
                                <div class="skill-card">
                                    <div class="skill-card-icon">
                                        <i class="fas fa-terminal"></i>
                                        <div class="icon-glow-ring"></div>
                                    </div>
                                    <h4 class="skill-card-title">系统运维</h4>
                                    <div class="skill-tags">
                                        <span class="skill-tag" data-tooltip="系统运维"><i class="fab fa-linux"></i> Linux</span>
                                        <span class="skill-tag" data-tooltip="系统编程"><i class="fas fa-code"></i> C++</span>
                                    </div>
                                </div>
                                
                                <!-- 软件开发技能卡片 -->
                                <div class="skill-card">
                                    <div class="skill-card-icon">
                                        <i class="fas fa-laptop-code"></i>
                                        <div class="icon-glow-ring"></div>
                                    </div>
                                    <h4 class="skill-card-title">软件开发</h4>
                                    <div class="skill-tags">
                                        <span class="skill-tag" data-tooltip="鸿蒙应用开发"><i class="fas fa-mobile-alt"></i> ArkTS</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 项目展示部分 -->
    <section id="projects" class="projects cosmic-section">
        <div class="container">
            <h2 class="section-title stardust-title">
                <i class="fas fa-rocket"></i>
                <span>项目作品</span>
                <div class="title-glow"></div>
            </h2>
            <div class="projects-grid">
                <div class="project-card glass-effect" data-aos="fade-up">
                    <div class="card-glow"></div>
                    <div class="project-icon">
                        <i class="fas fa-home"></i>
                        <div class="icon-glow"></div>
                    </div>
                    <h3>星芒起始页</h3>
                    <p>简洁美观的个人起始页，提供快速访问常用网站的入口</p>
                    <a href="https://www.starlumina.com/" target="_blank" class="project-link">
                        <i class="fas fa-external-link-alt"></i>
                        <span>访问网站</span>
                        <i class="fas fa-arrow-right arrow"></i>
                    </a>
                </div>

                <div class="project-card glass-effect" data-aos="fade-up">
                    <div class="card-glow"></div>
                    <div class="project-icon">
                        <i class="fas fa-blog"></i>
                        <div class="icon-glow"></div>
                    </div>
                    <h3>星芒博客</h3>
                    <p>个人技术博客，分享开发经验和学习心得</p>
                    <a href="https://blog.starlumina.com/" target="_blank" class="project-link">
                        <i class="fas fa-external-link-alt"></i>
                        <span>访问网站</span>
                        <i class="fas fa-arrow-right arrow"></i>
                    </a>
                </div>

                <div class="project-card glass-effect" data-aos="fade-up">
                    <div class="card-glow"></div>
                    <div class="project-icon">
                        <i class="fas fa-download"></i>
                        <div class="icon-glow"></div>
                    </div>
                    <h3>星芒下载站</h3>
                    <p>文件下载服务平台，提供安全快速的文件分享</p>
                    <a href="https://pan.starlumina.com/" target="_blank" class="project-link">
                        <i class="fas fa-external-link-alt"></i>
                        <span>访问网站</span>
                        <i class="fas fa-arrow-right arrow"></i>
                    </a>
                </div>

                <div class="project-card glass-effect" data-aos="fade-up">
                    <div class="card-glow"></div>
                    <div class="project-icon">
                        <i class="fas fa-tools"></i>
                        <div class="icon-glow"></div>
                    </div>
                    <h3>星芒工具箱</h3>
                    <p>在线工具集合，提供各种实用的小工具</p>
                    <a href="https://tool.starlumina.com/" target="_blank" class="project-link">
                        <i class="fas fa-external-link-alt"></i>
                        <span>访问网站</span>
                        <i class="fas fa-arrow-right arrow"></i>
                    </a>
                </div>

                <div class="project-card glass-effect" data-aos="fade-up">
                    <div class="card-glow"></div>
                    <div class="project-icon">
                        <i class="fas fa-box"></i>
                        <div class="icon-glow"></div>
                    </div>
                    <h3>星芒集盒</h3>
                    <p>应用聚合平台，整合多种实用应用服务</p>
                    <a href="https://app.starlumina.com/" target="_blank" class="project-link">
                        <i class="fas fa-external-link-alt"></i>
                        <span>访问网站</span>
                        <i class="fas fa-arrow-right arrow"></i>
                    </a>
                </div>
            </div>
        </div>
    </section>

    <!-- 联系我部分 -->
    <section id="contact" class="contact cosmic-section">
        <div class="container">
            <h2 class="section-title stardust-title">
                <i class="fas fa-satellite-dish"></i>
                <span>联系方式</span>
                <div class="title-glow"></div>
            </h2>
            <div class="contact-content">
                <div class="contact-info">
                    <div class="contact-card glass-effect">
                        <div class="contact-item">
                            <div class="contact-icon">
                                <i class="fas fa-envelope"></i>
                                <div class="icon-pulse"></div>
                            </div>
                            <div class="contact-details">
                                <h4>邮箱联系</h4>
                                <span>huhuangchenglin@petalmail.com</span>
                            </div>
                        </div>
                        <div class="contact-item">
                            <div class="contact-icon">
                                <i class="fas fa-code"></i>
                                <div class="icon-pulse"></div>
                            </div>
                            <div class="contact-details">
                                <h4>专业领域</h4>
                                <span>全栈开发者</span>
                            </div>
                        </div>
                    </div>
                    <!-- 引力波装饰 -->
                    <div class="gravity-wave wave-1"></div>
                    <div class="gravity-wave wave-2"></div>
                </div>
                
                <div class="contact-form-wrapper">
                    <form class="form glass-effect" action="api/submit-contact.php" method="POST">
                        <div class="form-header">
                            <i class="fas fa-paper-plane"></i>
                            <h3>发送消息</h3>
                        </div>
                        <div class="form-group">
                            <input type="text" name="name" placeholder=" " required>
                            <label>你的名字</label>
                            <div class="input-border"></div>
                        </div>
                        <div class="form-group">
                            <input type="email" name="email" placeholder=" " required>
                            <label>你的邮箱</label>
                            <div class="input-border"></div>
                        </div>
                        <div class="form-group">
                            <textarea name="message" placeholder=" " required></textarea>
                            <label>消息内容</label>
                            <div class="input-border"></div>
                        </div>
                        <button type="submit" class="btn btn-primary submit-btn">
                            <i class="fas fa-rocket"></i>
                            <span>提交</span>
                            <div class="btn-glow"></div>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </section>

    <!-- 页脚 -->
    <footer class="footer cosmic-footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-logo">
                    <i class="fas fa-star"></i>
                    <p>&copy; <span id="current-year"><?php echo $current_year; ?></span> 胡黄成霖 · 成都市天府新区星芒云网络工作室</p>
                </div>
                <div class="footer-links">
                    <a href="#home" class="footer-link"><i class="fas fa-home"></i></a>
                    <a href="#about" class="footer-link"><i class="fas fa-user-astronaut"></i></a>
                    <a href="#projects" class="footer-link"><i class="fas fa-rocket"></i></a>
                    <a href="#contact" class="footer-link"><i class="fas fa-envelope"></i></a>
                </div>
                <div class="beian-info">
                    <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">
                        <i class="fas fa-shield-alt"></i> 蜀 ICP 备 2024095899 号 -3
                    </a>
                    <a href="https://beian.mps.gov.cn/#/query/webSearch?code=51019002007728" target="_blank" rel="noopener noreferrer">
                        <img class="logos" src="https://vip.123pan.cn/1832150722/ymjew503t0l000d7w32xfcwa742s0k5lDIYwDqeyDdUvDpxPAdDxDF==.png" width="15" height="15" alt="公安备案图标">
                        川公网安备 51019002007728 号
                    </a>
                </div>
                <div class="footer-decoration">
                    <div class="footer-star star-1"></div>
                    <div class="footer-star star-2"></div>
                    <div class="footer-star star-3"></div>
                </div>
            </div>
        </div>
    </footer>

    <script src="js/starlumina.js"></script>
</body>
</html>

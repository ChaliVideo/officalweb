// 示例：头部导航栏滚动时背景变化
document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(0, 0, 0, 0.8)'; // 滚动后变深
        } else {
            header.style.backgroundColor = 'rgba(0, 0, 0, 0.4)'; // 顶部时半透明
        }
    });
});
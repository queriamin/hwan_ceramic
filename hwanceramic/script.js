/* 
   hwanceramic.com 자바스크립트
*/

// 스크롤 시 네비게이션 배경 변경
window.addEventListener('scroll', function() {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

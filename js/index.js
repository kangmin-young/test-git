// 연도 자동 표기
document.getElementById('year').textContent = new Date().getFullYear();

// 스크롤 시 헤더 스타일 변경
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  window.scrollY > 50
    ? header.classList.add('scrolled')
    : header.classList.remove('scrolled');
});
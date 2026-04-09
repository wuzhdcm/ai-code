// 作品点击交互
document.addEventListener('DOMContentLoaded', function() {
  const works = document.querySelectorAll('.work');
  works.forEach(work => {
    work.addEventListener('click', function() {
      const title = this.querySelector('h3').textContent;
      alert(`您点击了: ${title}`);
    });
  });
});
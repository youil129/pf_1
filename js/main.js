// 역할: 상단 메뉴에서 지금 보고 있는 구역(프로젝트·소개·연락처)을 표시한다. 없어도 사이트는 동작한다.
// 한계: 구역이 화면 가운데 줄을 지날 때만 바뀌는 단순한 방식이다.
(function () {
  // ✏️ 수정 포인트: 메뉴와 연결할 구역. 키는 메뉴 링크의 #주소, 값은 그 메뉴로 표시할 구역 id 목록
  const groups = {
    "#work": ["work", "chaekin", "feely", "onbam", "naesarang", "milliroom"],
    "#about": ["about"],
    "#contact": ["contact"],
  };
  const links = document.querySelectorAll(".bar nav a");
  if (!("IntersectionObserver" in window) || !links.length) return;

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const key = Object.keys(groups).find((k) => groups[k].includes(e.target.id));
      links.forEach((a) => a.setAttribute("aria-current", String(a.getAttribute("href") === key)));
    }
  }, { rootMargin: "-50% 0px -50% 0px" });

  Object.values(groups).flat().forEach((id) => {
    const el = document.getElementById(id);
    if (el) io.observe(el);
  });
})();

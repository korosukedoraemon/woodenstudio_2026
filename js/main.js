// 処理に必要な要素の取得ーーーーーー

// ハンバーガーメニューの要素をJavaScriptでHTMLから取得する
// モバイルナビゲーションの要素をJavaScriptでHTMLから取得する

//ここまで

// 実際の処理

//ハンバーガーメニューがクリックされた時の処理を設定する 
// モバイルナビゲーションにactiveクラスをつける

const hamburger = document.getElementById("hamburger")
const mobileNav = document.getElementById("mobile-nav")

hamburger.addEventListener('click', function(){
    mobileNav.classList.toggle('active')
    hamburger.classList.toggle('active')
})

document.querySelectorAll('.nav__item').forEach(item => {
    item.addEventListener('click', function() {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('active');
    });
});

// GSAPアニメーション
window.addEventListener("DOMContentLoaded", () => {

  const tl = gsap.timeline();

  // 背景フェードイン（0.5秒）
  tl.to(".hero-container", {
    opacity: 1,
    duration: 0.5,
    ease: "power2.out"
  });

  // h1 拡大しながらフェードイン（1秒）
  tl.to(".hero__title", {
    opacity: 1,
    scale: 1,
    duration: 3,
    ease: "power3.out"
  }, "+=0.1");

});

// 商品ラインナップ
gsap.from(".product-link", {
    scrollTrigger:{
        trigger: ".product",
        start: "top 20%",
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out"
    })

    gsap.registerPlugin(ScrollTrigger);

// ふわっと出す前提の初期値（CSSに書かなくてもOKにする）
gsap.set(".about__headline, .about__text", { opacity: 0, y: 24 });
gsap.set(".about__img", { opacity: 0, scale: 0.98 });

document.querySelectorAll(".about-contents").forEach((block, i) => {
  const headline = block.querySelector(".about__headline");
  const text = block.querySelector(".about__text");
  const img = block.querySelector(".about__img");

  // 1段目：画像は右側→右から。2段目：画像は左側→左から。
  const imgFromX = (i % 2 === 0) ? 48 : -48;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: block,
      start: "top 75%",   // ここは好みで調整
      end: "bottom 30%",
      toggleActions: "play none none none",
      // markers: true,   // 調整中だけON
    }
  });

  tl.to(headline, {
    opacity: 1,
    y: 0,
    duration: 0.6,
    ease: "power2.out"
  })
  .to(text, {
    opacity: 1,
    y: 0,
    duration: 0.7,
    ease: "power2.out"
  }, "-=0.35")
  .fromTo(img,
    { opacity: 0, x: imgFromX, scale: 0.98 },
    { opacity: 1, x: 0, scale: 1, duration: 0.9, ease: "power2.out" },
    "-=0.45"
  );
});

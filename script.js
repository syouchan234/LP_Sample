// ハンバーガーメニューの制御
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // メニューリンク選択時にメニューを閉じる
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // ウィンドウリサイズ時にメニューをリセット
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            hamburger?.classList.remove('active');
            navMenu?.classList.remove('active');
        }
    });
});

// スムーズスクロール
function scrollToContact() {
    const contactSection = document.getElementById('contact');
    contactSection.scrollIntoView({ behavior: 'smooth' });
}

// フォーム送信処理
function handleSubmit(event) {
    event.preventDefault();
    
    // フォームデータの取得
    const form = event.target;
    const formData = {
        company: form.elements[0].value,
        email: form.elements[1].value,
        message: form.elements[2].value
    };
    
    // 送信完了メッセージ
    alert('お問い合わせありがとうございます。\n' +
          '確認メールをお送りします。\n\n' +
          '会社名: ' + formData.company + '\n' +
          'メール: ' + formData.email);
    
    // フォームをリセット
    form.reset();
}

// ページロード時のアニメーション
document.addEventListener('DOMContentLoaded', function() {
    // サービスカードのアニメーション
    const cards = document.querySelectorAll('.service-card, .case-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });

    // ナビゲーションリンクのアクティブ状態
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.href.includes('#')) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});

// スクロール時のナビゲーション背景効果
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

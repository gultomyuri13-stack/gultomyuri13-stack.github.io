$(function() {
    // 「商品カテゴリ」をクリックしたとき
    $('.accordion-btn').on('click', function(e) {
        e.preventDefault(); // ページが一番上に飛ぶのを防ぐ
        $(this).next('.accordion-content').slideToggle(200);
    });

    // メニュー以外の場所をクリックしたら閉じる
    $(document).on('click', function(e) {
        if (!$(e.target).closest('.dropdown-item').length) {
            $('.accordion-content').slideUp(200);
        }
    });

    // ランキングのカルーセル（スマホ＝768px以下でスライド、769px以上で通常の横並び）
    // 画面の幅が変わるたびに、スライドにするか・戻すかを切り替える
    var $ranking = $('.ranking-list');
    var mobileQuery = window.matchMedia('(max-width: 768px)'); // CSSの @media と同じ条件

    function switchRanking() {
        var isSlick = $ranking.hasClass('slick-initialized');
        if (mobileQuery.matches && !isSlick) {
            // スマホ幅になったらスライドにする
            $ranking.slick({
                infinite: true,         // 無限ループ
                arrows: false,          // 矢印非表示
                dots: false,            // ドット非表示
                centerMode: true,       // 中央寄せモード
                centerPadding: '15%',   // 左右に前後のスライドを少し見せる
                slidesToShow: 1,        // スマホでは基本1枚をメインとして見せる
                slidesToScroll: 1       // 1枚ずつスクロール
            });
        } else if (!mobileQuery.matches && isSlick) {
            // PC幅に戻ったらスライドを解除して、通常の横並びに戻す
            $ranking.slick('unslick');
        }
    }

    switchRanking();                         // 読み込み時に1回
    $(window).on('resize', switchRanking);   // 画面の幅を変えるたびに
});


// ハンバーガーボタンをクリックしたとき（スマホ）
$('.hamburger').on('click', function() {
    $('header').toggleClass('is-open'); // headerに is-open をつけたり外したりして開閉する
});

// メインビジュアルのカルーセル設定
$('.slider').slick({
    autoplay: true,        // 自動再生
    autoplaySpeed: 3000,   // 切り替わるまでの時間（秒）
    speed: 600,             // スライドするスピード（ミリ秒）
    infinite: true,         // 無限ループ
    slidesToShow: 1,        // 1回に1枚表示
    slidesToScroll: 1,      // 1枚ずつスライド
    arrows: true,          // 左右の矢印を表示する
    dots: true             // 下部のドット（ページネーション）を表示する
});

$(function() {
    // Boy/Girlボタンをクリックしたとき
    $('.pop-btn').on('click', function(e) {
        e.preventDefault();
        
        // クリックされたボタンに対応する吹き出し
        var $popBox = $(this).siblings('.pop-box');
        
        // 他が開いていたら閉じる、自分はトグル（開閉）する
        $('.pop-box').not($popBox).fadeOut(150);
        $popBox.fadeToggle(150);
    });

    // 画面のほかの場所をクリックしたら閉じる
    $(document).on('click', function(e) {
        if (!$(e.target).closest('.boy-girl-item').length) {
            $('.pop-box').fadeOut(150);
        }
    });
});

// ページトップへスムーズに戻る動き
$('.go-top').on('click', function(e) {
    e.preventDefault(); // リンク本来のパッと切り替わる動きをストップする
    $('html, body').animate({ scrollTop: 0 }, 500); // 0.5秒（500ミリ秒）かけて一番上へスクロール
});
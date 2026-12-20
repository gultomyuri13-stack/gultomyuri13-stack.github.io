// バナー画像をクリックすると拡大表示する（JavaScriptが使えない場合は画像がそのまま開く）
const lightbox = document.querySelector('.lightbox');
const lightboxImg = lightbox.querySelector('img');

document.querySelectorAll('.banner-zoom').forEach((link) => {
	link.addEventListener('click', (event) => {
		event.preventDefault();
		lightboxImg.src = link.href;
		lightboxImg.alt = link.querySelector('img').alt;
		lightbox.showModal();
	});
});

// 画像・×ボタン・背景のどこをクリックしても閉じる（Escキーでも閉じる）
lightbox.addEventListener('click', () => lightbox.close());

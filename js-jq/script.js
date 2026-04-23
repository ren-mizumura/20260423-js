// 要素の取得
const button = $("#btn");
// console.log(button);

const title = $("#title");
const text = $("#text");

// イベントをまとめて追加（テキスト変更）
button.click(function() {
    title.text("クリックされました");
});

button.click(function() {
    text.hide();
});

button.click(function() {
    button.css("background", "#5e0000");
    button.css("color", "#fff");
    button.css("bordor", "none");
});

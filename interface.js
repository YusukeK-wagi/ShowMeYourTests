'use strict'
// 1行目に記載している 'use strict' は削除しないでください
/**
 * DOMなど画面操作に関わるスクリプト
 * 変数の内部処理などはmodules内の各種jsコードに記載
 */

document.getElementById("text").textContent = "hello";

document.getElementById("sourceCode").addEventListener("keyup", event => {
  document.getElementById("text").innerHTML = setText();
  // console.log(text);
})


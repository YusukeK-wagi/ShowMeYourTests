'use strict'
function setText() {
  const text = compileText(document.getElementById("sourceCode").value);
  return text;
}

/**
 * 入力されたテキストのうち、test関数を動かしている行があればテストしている関数名ごとにトグルリストを作って行数、引数、期待値の表を作る
 * @param 文字列
 * @returns HTML形式の文字列
 */
function compileText(text){
  text = text.split("\n");
  const result = [];
  const head = `<table><thead><tr><th scope="col">index</th><th scope="col">actual</th><th scope="col">expected</th></tr></thead>`
  const tail = `</table></details>`
  //行の中にtestの文字列があれば、トグルリストを追加する
  for(const i in text) {
    if(text[i].includes("test")) {
      //test関数を分解する
      const body = head;
    }
  }
  return text;
}

/**
 * テストケースの文字列から、行数、引数、期待値の３列の表に挿入する行を作る
 * @param 文字列
 * @returns HTML形式のtbody要素の文字列
 */
function makeTable(index, actual, expected){
 let row = `<tr><th scope="row">${index}</th><td>${actual}</td><td>${expected}</td></tr>`
  return row;
}

/**
 * test関数が書かれた行からテストしている関数と期待値を求める関数
 * @param Number: index
 * @param String：test(function(param), expected)
 * @returns Object: {function, [index, param, expected]}
 */
function readTest(index, text){
  const result = {};
  //関数名を割り出す
  let start = text.indexOf("(");
  let end = text.indexOf("(", start + 1);
  result.funcName = text.substring(start+1, end);
  result.info = [index];
  //関数のパラメーターを割り出す
  start = end;
  end = text.indexOf(")");
  result.info.push(text.substring(start+1, end));
  //期待値を割り出す
  start = end;
  text = text.substring(start+1);
  start = text.indexOf(",");
  end = text.indexOf(")");
  result.info.push(text.substring(start+1, end).trim());
  return result;
}
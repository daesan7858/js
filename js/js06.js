// event : 브라우저 특정상황 발생할 때
// on~
    // click, dblclick
    // mouseover, mouseout, mousemove
    // keypress, keydown, keyup : 각각 키보드 누르면, 누르고 있는 동안, 뗀 순간
    // mousedown, mouseup : 각각 마우스 누르고 있는 동안, 뗀 순간
    // load : 페이지가 다 그려진 후
window.onload = function() {
    let menus = [
        '사과', '배', '바나나', '딸기', '수박', '망고', '키위', '포도', '오렌지'
    ]
    let html = '<ul>'
    for( let i=0; i < menus.length; i++ ) {
        let item = menus[i];
        html += '<li>'
        html += '<a href="">' + item + '</a>'
        html += '</li>'
    }
    html += '</ul>'
    const divEl = document.getElementById("output")
    divEl.innerHTML = html
}
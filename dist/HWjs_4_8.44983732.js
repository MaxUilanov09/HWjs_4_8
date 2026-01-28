const list = document.querySelector('#bookmarkList');
const addButton = document.querySelector('#addBookmarkBtn');
const bookmarkInput = document.querySelector('#bookmarkInput');
if (localStorage.getItem('maxId') == null) localStorage.setItem('maxId', 1);
function closeBookmark(id) {
    document.querySelector('#bookmark_' + id).remove();
    localStorage.removeItem('' + id);
}
function restoreBookmark(id, value) {
    let result = `
    <li id="bookmark_${id}">
        <a href="${value}" class="bookmarkLink">${value}</a>
        <button type="button" class="delete" onclick=closeBookmark(${id})>X</button>
    </li>`;
    list.innerHTML += result;
}
function addBookmark(value) {
    let id = Number(localStorage.getItem('maxId'));
    let result = `
    <li id="bookmark_${id}">
        <a href="${value}" class="bookmarkLink">${value}</a>
        <button type="button" class="delete" onclick=closeBookmark(${id})>X</button>
    </li>`;
    localStorage.setItem(id, value);
    list.innerHTML += result;
    bookmarkInput.value = '';
    localStorage.setItem('maxId', Number(localStorage.getItem('maxId')) + 1);
}
window.onload = ()=>{
    for(let i = 0; i < localStorage.length; i++){
        let id_i = localStorage.key(i);
        let value_i = localStorage.getItem(id_i);
        if (id_i !== 'maxId') restoreBookmark(id_i, value_i);
    }
};
addButton.addEventListener('click', ()=>{
    addBookmark(bookmarkInput.value);
});

//# sourceMappingURL=HWjs_4_8.44983732.js.map

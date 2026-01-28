const list = document.querySelector('.product-list');
const searchInput = document.querySelector('.searchInput');
const buttonList = document.querySelector('.filterButtons');
let filterArray = [];
const makeElement = ({ name, price, description })=>{
    list.innerHTML += `
    <li class="product-item"> 
        <h2 class="name">${name}</h2> 
        <p class="price">Price: ${price}</p> 
        <p class="description">${description}</p> 
    </li>
    `;
};
const SearchFilter = (array, searchString)=>{
    if (searchString === '') return array;
    return array.filter((x)=>x.name.includes(searchString));
};
const applyButtonFilters = (array, filterArray)=>{
    let result = [
        ...array
    ];
    for(let i = 0; i < filterArray.length; i++){
        const func = filterArray[i][1];
        result = func(result);
    }
    return result;
};
const AddButtonFilter = (text, filterFunc)=>{
    const button = document.createElement('button');
    button.classList = 'filterButton';
    button.textContent = text;
    button.addEventListener('click', ()=>{
        if (filterArray.map((x)=>x[0]).includes(text)) {
            console.log(filterArray, text);
            filterArray = filterArray.filter((x)=>x[0] !== text);
            console.log(filterArray, text);
            button.style.backgroundColor = '#e9e9e9';
        } else {
            filterArray.push([
                text,
                filterFunc
            ]);
            button.style.backgroundColor = '#6a6a6a';
        }
        while(list.hasChildNodes())list.removeChild(list.firstChild);
        SearchFilter(applyButtonFilters(productArray, filterArray), searchInput.value).forEach((x)=>makeElement(x));
    });
    buttonList.appendChild(button);
};
const productArray = [
    {
        name: 'apple',
        price: "75\xa2",
        description: 'An ordinary apple'
    },
    {
        name: 'golden orange',
        price: '4.99$',
        description: 'A golden orange from Paraguay'
    },
    {
        name: 'glock 19',
        price: '55$',
        description: 'A self-defence weapon'
    },
    {
        name: 'pajamas',
        price: '12.99$',
        description: 'A set of clothes for sleeping'
    },
    {
        name: 'papaya',
        price: "1.25\xa2",
        description: 'A fruit from Mexico'
    },
    {
        name: 'desk',
        price: '199$',
        description: 'A desk made from the finest wood of Ohio'
    },
    {
        name: 'banana',
        price: '0.99$',
        description: 'A radioactive fruit'
    },
    {
        name: 'clock',
        price: '7.99$',
        description: 'A device to keep track of time'
    },
    {
        name: 'USB drive',
        price: "0.99\xa2",
        description: 'A digital storage device'
    },
    {
        name: 'bazooka',
        price: '599$',
        description: 'A bazooka, because why not?'
    },
    {
        name: '.50 BMG',
        price: '255$',
        description: 'An anti-material rifle'
    }
];
AddButtonFilter('fruits', (array)=>{
    return array.filter((x)=>[
            'apple',
            'golden orange',
            'papaya',
            'banana'
        ].includes(x.name));
});
AddButtonFilter('guns', (array)=>{
    return array.filter((x)=>[
            'glock 19',
            'bazooka',
            '.50 BMG'
        ].includes(x.name));
});
AddButtonFilter('household', (array)=>{
    return array.filter((x)=>[
            'pajamas',
            'clock',
            'desk'
        ].includes(x.name));
});
AddButtonFilter('digital', (array)=>{
    return array.filter((x)=>[
            'USB drive'
        ].includes(x.name));
});
productArray.forEach((x)=>makeElement(x));
addEventListener('keyup', ()=>{
    while(list.hasChildNodes())list.removeChild(list.firstChild);
    SearchFilter(applyButtonFilters(productArray, filterArray), searchInput.value).forEach((x)=>makeElement(x));
});

//# sourceMappingURL=ex_2.5f18e6b4.js.map

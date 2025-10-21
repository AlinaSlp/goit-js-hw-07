const ulList = document.querySelector("#categories");
const itemList = ulList.querySelectorAll(".item");

console.log(`Number of categories: ${itemList.length}`);

itemList.forEach(item => {
    const categoryName = item.querySelector('h2').textContent;
    const elementsCount = item.querySelectorAll('li').length;

    console.log(`Category: ${categoryName}`);
    console.log(`Elements: ${elementsCount}`);
});
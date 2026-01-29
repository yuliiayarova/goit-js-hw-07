const itemsEl = document.querySelectorAll('.item');
console.log('🚀 ~ Number of categories:', itemsEl.length);

itemsEl.forEach(item => {
  const heading = item.querySelector('h2').textContent;
  const elements = item.querySelectorAll('ul li').length;
  console.log('🚀 ~ Category:', heading);
  console.log('🚀 ~ Elements:', elements);
});

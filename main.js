function open_telon() {
  let telon = document.getElementById('item_outline_separation');
  let telon2 = document.getElementById('item_outline_separation2');

  telon.style.translate = '-60% 0';
  telon.style.transition = 'all linear 0.5s';
  telon2.style.translate = '60% 0';
  telon2.style.transition = 'all linear 0.5s';
}

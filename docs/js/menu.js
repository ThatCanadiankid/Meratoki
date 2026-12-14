/* Meratoki menu.
   To change a dish, edit its entry in `dishes`: sec (menu section), name, price (euros),
   role, tags (gf, keto, vegan, veganopt, nonalc), veganOption (how the vegan version differs), img (a file in img/food/), desc and ing (main ingredients).
   The rest of this file draws each dish into the matching [data-sec] box on the menu page. */
{
const T = (t)=>`<div class="todo"><b>Still needed</b>${t}</div>`;
const dishes = [
  {sec:'appetizers', name:'Japanese Takoyaki', price:8.5, role:'Appetizer', img:'takoyaki.jpg',
   desc:'Traditional Japanese street-food bites made from a savoury, dashi-seasoned batter filled with tender pieces of octopus, green onions, crispy tempura bits, and pickled ginger. Cooked until golden and lightly crispy on the outside, then drizzled with Japanese mayonnaise and sweet and savoury takoyaki sauce, finished with bonito flakes and dried seaweed.',
   ing:['All-purpose flour','Eggs','Dashi (Japanese soup stock)','Soy sauce','Cooked octopus','Green onions','Tempura bits (tenkasu)','Pickled ginger (beni shoga)','Japanese mayonnaise (Kewpie)','Takoyaki sauce','Bonito flakes','Aonori (dried seaweed flakes)']},
  {sec:'soups', name:'Japanese Miso Soup', price:5.5, role:'House soup', img:'miso-soup.jpg',
   desc:'A warm and comforting Japanese soup made with a savoury miso and dashi broth, featuring soft cubes of silken tofu and delicate wakame seaweed, garnished with freshly chopped green onions. A light and flavourful traditional Japanese starter.',
   ing:['Miso paste','Soft or silken tofu','Dried wakame seaweed','Green onions','Dashi (Japanese soup stock)','Kombu (dried kelp)','Bonito flakes (dried fish flakes)','Water']},
  {sec:'soups', name:'Traditional Greek Salad', price:10.5, role:'Fresh salad', tags:['veganopt'], veganOption:'Made with a vegan feta substitute instead of feta.', img:'greek-salad.jpg',
   desc:'A refreshing Mediterranean salad featuring crisp cucumbers, juicy cherry tomatoes, green bell peppers, red onions, Kalamata olives, and feta cheese. Tossed in a homemade dressing of extra-virgin olive oil, red wine vinegar, garlic, and oregano, then finished with fresh mint leaves.',
   ing:['Cucumber','Cherry tomatoes','Green bell pepper','Red onion','Kalamata olives','Feta cheese','Extra-virgin olive oil','Red wine vinegar','Garlic','Dried oregano','Fresh mint leaves','Salt and black pepper']},
  {sec:'soups', name:'Greek Pasta Salad', price:11, role:'Pasta dish', tags:['veganopt'], veganOption:'Made with a vegan feta substitute instead of feta.', img:'pasta-salad.jpg',
   desc:'A refreshing Mediterranean pasta salad made with bow-tie pasta, crisp cucumbers, juicy cherry tomatoes, Kalamata olives, and red onions. Tossed in a light olive oil and red wine vinegar dressing with oregano and fresh dill, then topped with crumbled feta cheese.',
   ing:['Farfalle (bow-tie) pasta','Feta cheese','Kalamata olives','Cherry tomatoes','Cucumber','Red onion','Extra-virgin olive oil','Red wine vinegar','Dried oregano','Garlic powder','Fresh dill','Salt and black pepper']},
  {sec:'mains', name:'Greek Burger with Feta & Tzatziki', price:15.5, role:'Signature burger', img:'burger.jpg',
   desc:'A juicy, Greek-seasoned beef patty blended with crumbled feta cheese, topped with creamy homemade tzatziki sauce, fresh lettuce, and sliced red onions, served on a toasted burger bun. A delicious combination of Mediterranean flavours.',
   ing:['Ground beef','Feta cheese','Greek yogurt','Cucumber','Fresh dill','Garlic','Oregano','Red onion','Lettuce','Hamburger bun','Black pepper and salt']},
  {sec:'mains', name:'Japanese Chicken Curry', price:14.5, role:'Gluten-free option', tags:['gf'], img:'curry.jpg',
   desc:'A comforting Japanese-style curry featuring tender pieces of chicken breast, potatoes, carrots, onions, and celery simmered in a rich, mildly sweet curry sauce. Seasoned with aromatic Japanese spices, garlic, and ginger, then served over fluffy white rice for a warm and satisfying meal.',
   ing:['Chicken breast','Potatoes','Carrots','Onions','Celery','Garlic','Fresh ginger','Japanese curry powder','Garam masala','Rice flour','Unsalted butter','Chicken stock','Gluten-free soy sauce (or tamari)','Grated sweet apple','Vegetable oil','Cayenne pepper (optional)','Salt and black pepper','White rice (for serving)']},
  {sec:'mains', name:'Greek Stuffed Chicken', price:16.5, role:'Keto option', tags:['keto'], img:'stuffed-chicken.jpg',
   desc:'Tender, oven-baked chicken breasts filled with a savoury Mediterranean mixture of fresh spinach, juicy tomatoes, red onions, garlic, and crumbled feta cheese. Drizzled with olive oil and seasoned with aromatic herbs for a delicious and flavourful Greek-inspired dish.',
   ing:['Boneless, skinless chicken breasts','Fresh spinach','Tomatoes (cherry or regular)','Feta cheese','Red onion','Fresh garlic','Olive oil','Salt','Fresh dill (optional)','Dried oregano (optional)']},
  {sec:'mains', name:'Greek Spanakorizo (Spinach Rice)', price:12, role:'Vegan option', tags:['vegan'], img:'spanakorizo.jpg',
   desc:'A traditional Greek comfort dish made with tender medium-grain rice and fresh spinach, sautéed with garlic, onions, and tomato paste. Seasoned with aromatic dill, mint, and fresh lemon juice, then finished with crumbled vegan feta for a creamy and tangy touch.',
   ing:['Medium-grain rice (such as Arborio)','Fresh baby spinach','Yellow onion','Extra-virgin olive oil','Fresh lemon juice','Garlic','Tomato paste','Dried mint','Dried dill','Vegan feta substitute','Salt and black pepper']},
  {sec:'kids', name:'Japanese Onigiri (Rice Balls)', price:7.5, role:'Kids’ meal', img:'onigiri.jpg',
   desc:'Traditional Japanese rice balls made with tender, lightly salted Japanese short-grain rice, shaped into bite-sized triangles and wrapped in crisp nori seaweed. Filled with your choice of savoury tuna mayonnaise, seasoned salmon, or tangy pickled plum for a delicious and convenient Japanese snack.',
   ing:['Japanese short-grain rice (sushi rice)','Nori (dried seaweed)','Salt','Water','Tuna (optional filling)','Japanese mayonnaise (optional filling)','Salmon (optional filling)','Umeboshi (Japanese pickled plum, optional filling)','Soy sauce (optional seasoning)']},
  {sec:'desserts', name:'Japanese Purin (Custard Pudding)', price:6.5, role:'Dessert', img:'purin.jpg',
   desc:'A traditional Japanese dessert featuring smooth, silky egg custard topped with a rich golden caramel sauce. Gently steamed to create a delicate, creamy texture and served chilled for a light and sweet finish.',
   ing:['Whole milk','Eggs','Granulated white sugar','Vanilla extract','Water (for caramel sauce)','Hot water (for caramel sauce)','Cherry (on top)','Cream (on top)']},
  {sec:'drinks', name:'Greek Vyssinatha (Cherry Cordial)', price:4.5, role:'Signature drink', tags:['nonalc'], img:'vyssinatha.jpg',
   desc:'A refreshing traditional Greek cherry drink made with sweet and tangy sour cherry syrup, blended with cold water and served chilled. Its vibrant red colour and naturally fruity flavour make it a refreshing Mediterranean beverage.',
   ing:['Sour cherry syrup (from cherry spoon sweets)','Cold water','Ice cubes']}
];
const TAG = {gf:'<span class="tag">GF</span>', keto:'<span class="tag keto">Keto</span>', vegan:'<span class="tag vegan">Vegan</span>', veganopt:'<span class="tag vegan">Vegan option</span>', nonalc:'<span class="tag nonalc">Non-alcoholic</span>'};
const priceTag = d => d.price != null ? `<span class="price">€${d.price.toFixed(2)}</span>` : '<span class="price tbc">Price to come</span>';
const row = d => `
  <article class="item">
    ${d.img ? `<div class="ph"><img src="img/food/${d.img}" alt="${d.name}" loading="lazy"></div>` : `<div class="ph nophoto">${d.photoNote} to come</div>`}
    <div>
      <div class="ihead"><h3>${d.name}</h3><i></i>${priceTag(d)}</div>
      ${d.role ? `<p class="role">${d.role}</p>` : '<div style="height:12px"></div>'}
      ${d.tags ? `<div class="tags">${d.tags.map(t=>TAG[t]).join('')}</div>` : ''}
      ${d.desc ? `<p>${d.desc}</p>` : T(d.descNote)}
      ${d.ing ? `<p class="ing"><b>Main ingredients:</b> ${d.ing.join(', ')}</p>` : T(d.ingNote)}
      ${d.veganOption ? `<p class="ing vopt"><b>Vegan option:</b> ${d.veganOption}</p>` : ''}
      ${d.note ? T(d.note) : ''}
    </div>
  </article>`;
for (const box of document.querySelectorAll('[data-sec]')) {
  box.innerHTML = dishes.filter(d=>d.sec===box.dataset.sec).map(row).join('');
}

}

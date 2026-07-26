 var tryAnotherBtn = document.getElementById('btn');
 var recipeTitle = document.getElementById('recipe-title');
 var recipeImg = document.getElementById('recipe-img');
 var ingredientsList = document.getElementById('tab-content-list');

var ingredients = document.getElementById('ingredients');
var instructions = document.getElementById('instructions');
var nutrition = document.getElementById('nutrition');
var tips = document.getElementById('tips');

var meals = [
  {
    mName: 'Lasagna Bolognese',
    ingredients: ['1 lb ground beef', '1 jar tomato sauce', '1 onion', '2 cloves garlic', 'Lasagna noodles'],
    instructions: ['Cook ground beef with onion.', 'Layer with sauce and noodles.', 'Bake at 180°C.'],
    nutrition: ['Calories: 650 kcal', 'Protein: 35g', 'Carbs: 45g', 'Fat: 28g'],
    chefTips: ['Make bolognese sauce a day ahead for better flavor', 'Dont skip the resting time after baking'],
    image: 'img/lasagna.jpg'
  },
  {
    mName: 'BBQ Pulled Pork',
    ingredients: ['1kg pork shoulder', '1 cup BBQ sauce', '1/2 cup cider vinegar', 'Burger buns'],
    instructions: ['Slow cook pork shoulder.', 'Shred with forks.', 'Mix with BBQ sauce and serve.'],
    nutrition: ['Calories: 520 kcal', 'Protein: 40g', 'Carbs: 30g', 'Fat: 22g'],
    chefTips: ['Use hickory wood chips for extra smokiness', 'Let meat rest before shredding'],
    image: 'img/Pulled-Pork-3.jpg'
  },
  {
    mName: 'Stuffed Vine Leaves (Mahshi Waraq Enab)',
    ingredients: [
      '500g vine leaves',
      '2 cups short-grain Egyptian rice',
      '1 cup chopped fresh herbs (dill, parsley, cilantro)',
      '1 large onion, finely chopped',
      '2 cups tomato sauce',
      '2 tbsp olive oil',
      '1 tbsp pomegranate molasses',
      'Lemon slices for cooking'
    ],
    instructions: [
      'Sauté onions in olive oil, then mix with tomato sauce, herbs, and rice.',
      'Blanch vine leaves in hot water for 2 minutes until tender.',
      'Place a spoonful of rice mixture on each leaf and roll tightly.',
      'Arrange rolls in a pot over lemon slices, pour hot broth over them, and simmer until cooked.'
    ],
    nutrition: ['Calories: 420 kcal', 'Protein: 8g', 'Carbs: 68g', 'Fat: 14g'],
    chefTips: ['Add a splash of pomegranate molasses to the broth for a delicious tart flavor.'],
    image: '../img/vineLeavesjpg.jpg'
  },
  {
    mName: 'Honey Garlic Salmon',
    ingredients: ['2 salmon fillets', '2 tbsp honey', '3 cloves garlic', '1 tbsp soy sauce'],
    instructions: ['Sear salmon in a hot pan.', 'Add honey, garlic, and soy sauce.', 'Glaze and serve.'],
    nutrition: ['Calories: 410 kcal', 'Protein: 34g', 'Carbs: 18g', 'Fat: 15g'],
    chefTips: ['Pat salmon dry with paper towels before searing for extra crispy skin'],
    image: '../img/salamonjpg.jpg'
  },

  {
    mName: 'Egyptian Béchamel Pasta (Macarona Béchamel)',
    ingredients: [
      '500g penne pasta',
      '500g minced beef',
      '1 large onion, chopped',
      '1 tsp allspice',
      '4 tbsp butter',
      '4 tbsp flour',
      '4 cups milk',
      '1/2 cup grated mozzarella or roomi cheese'
    ],
    instructions: [
      'Boil the penne pasta until al dente.',
      'Cook minced beef with onions, allspice, salt, and pepper until browned.',
      'Make the béchamel sauce by cooking butter and flour together, then whisking in milk until thick.',
      'Layer half the pasta, meat filling, remaining pasta, and top with thick béchamel sauce and cheese.',
      'Bake at 200°C for 35–40 minutes until golden brown on top.'
    ],
    nutrition: ['Calories: 720 kcal', 'Protein: 32g', 'Carbs: 65g', 'Fat: 36g'],
    chefTips: ['Let it rest for 15 minutes after baking so the slices hold their shape when serving.'],
    image: 'img/bechamel.jpg'
  },
];

var currIndex =0;
var activeTab = 'ingredients';


function content(){
    var currMeal = meals[currIndex];
    var itemsArr = currMeal[activeTab];
    var list = '';


    for(var i=0; i< itemsArr.length; i++){
        var nextStep = i+1;
        var item = itemsArr[i];

        list += '<li class="list-group-item bg-transparent border-0 d-flex align-items-center gap-3 py-2">' +
      '<span class="ingredient-number rounded-circle d-flex align-items-center justify-content-center fw-bold flex-shrink-0" style="width:30px;height:30px;font-size:13.5px;">' + nextStep + '</span>' +
      '<span>' + item + '</span>' +
      '</li>';
    }

    ingredientsList.innerHTML = list;

}

function showRecipe(){
var currMeal= meals[currIndex];
recipeTitle.innerHTML = currMeal.mName;
recipeImg.src = currMeal.image;
content();
}

function swapTab(tabName, clickedElement){
    activeTab = tabName;
    ingredients.className = 'nav-link recipe-tab fw-semibold d-flex align-items-center gap-2 text-nowrap';
  instructions.className = 'nav-link recipe-tab fw-semibold d-flex align-items-center gap-2 text-nowrap';
  nutrition.className = 'nav-link recipe-tab fw-semibold d-flex align-items-center gap-2 text-nowrap';
  tips.className = 'nav-link recipe-tab fw-semibold d-flex align-items-center gap-2 text-nowrap';

  clickedElement.className = 'nav-link recipe-tab active fw-semibold d-flex align-items-center gap-2 text-nowrap';

  content();
}

ingredients.onclick= function(){
    swapTab('ingredients', ingredients);
}
instructions.onclick= function(){
    swapTab('instructions', instructions);
}
nutrition.onclick= function(){
    swapTab('nutrition', nutrition);
}
tips.onclick= function(){
    swapTab('chefTips', tips);
}

tryAnotherBtn.onclick = function() {
  currIndex++;
  if (currIndex >= meals.length) {
    currIndex = 0;
  }
  showRecipe();
};

showRecipe();
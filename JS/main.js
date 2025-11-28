const recipes = [
 {
   title: "French Onion Soup",
       description: "A rich, comforting soup made with caramelized onions, beef broth, and melted cheese. Perfect for cozy meals and classic French cuisine lovers.",
   img:"./Images/image1.png",
   rating: 3.7,
   reviews: 267,
   prepTime: "15 min",
   cookTime: "60 min",
   servings: 4,
   level: "Intermediate",
   cuisine: "Mediterranean",
   ingredients: [
     "4 large onions, thinly sliced",
     "1/2 cup white wine",
     "1 liter beef broth",
     "4 tablespoons butter"
   ],
     chefTips: [
      "Caramelize onions slowly for deeper flavor.",
      "Use Gruyère cheese for authentic taste.",
      "Toast bread well to prevent sogginess."
    ],
   instruction: [
     "Melt butter in a large pot and caramelize onions for 40 minutes.",
     "Add white wine and deglaze the pot.",
     "Add beef broth, bay leaves, and thyme. Simmer 20 minutes.",
     "Toast baguette slices.",
     "Top soup with bread and cheese, then broil 3-5 minutes."
   ],
   nutrition: {
     calories: 380,
     protein: "18g",
     carbs: "36g",
     fat: "18g",
     fiber: "4g",
     sodium: "980mg"
   }
 },
 {
   title: "Chicken Alfredo Pasta",
       description: "Creamy fettuccine pasta tossed with tender chicken and a rich parmesan Alfredo sauce. A simple, comforting Italian classic ideal for quick meals.",

   rating: 4.8,
   reviews: 421,
   img:"./Images/image2.png",
   prepTime: "20 min",
   cookTime: "30 min",
   servings: 3,
   level: "Easy",
   cuisine: "Italian",
   ingredients: [
     "250g fettuccine pasta",
     "2 chicken breasts, sliced",
     "1 cup heavy cream",
     "1 cup grated parmesan",
     "2 tablespoons butter"
   ],
    chefTips: [
      "Reserve pasta water to thin sauce if needed.",
      "Use freshly grated parmesan for smoother texture.",
      "Don't overcook chicken to keep it juicy."
    ],
   instruction: [
     "Cook pasta until al dente.",
     "Sauté chicken until golden.",
     "Melt butter, add cream and parmesan to form sauce.",
     "Mix pasta with sauce and chicken.",
     "Serve hot with parsley."
   ],
   nutrition: {
     calories: 520,
     protein: "32g",
     carbs: "45g",
     fat: "22g",
     fiber: "3g",
     sodium: "640mg"
   }
 },
 {
   title: "Beef Tacos",
       description: "Flavorful ground beef wrapped in soft tortillas with fresh lettuce and cheese. A quick, delicious Mexican-style meal perfect for any day.",

   rating: 4.2,
   reviews: 310,
   img:"./Images/images3.png",
   prepTime: "10 min",
   cookTime: "15 min",
   servings: 4,
   level: "Easy",
   cuisine: "Mexican",
   chefTips: [
      "Warm tortillas to prevent tearing.",
      "Add lime juice for extra flavor.",
      "Use freshly shredded cheese for better melting."
    ],
   ingredients: [
     "500g ground beef",
     "1 packet taco seasoning",
     "8 small tortillas",
     "1 cup shredded lettuce",
     "1 cup cheddar cheese"
   ],
   instruction: [
     "Brown beef in a skillet.",
     "Add taco seasoning and water; let simmer.",
     "Warm tortillas.",
     "Fill tortillas with beef, lettuce, and cheese.",
     "Serve immediately."
   ],
   nutrition: {
     calories: 290,
     protein: "20g",
     carbs: "28g",
     fat: "12g",
     fiber: "2g",
     sodium: "760mg"
   }
 },
 {
   title: "Vegetable Stir Fry",
       description: "A colorful mix of fresh vegetables stir-fried with soy sauce and sesame oil. Light, healthy, and ready in minutes.",

   rating: 4.6,
   reviews: 189,
   img:"./Images/image4.png",
   prepTime: "15 min",
   cookTime: "10 min",
   servings: 2,
   level: "Easy",
   cuisine: "Asian",
    chefTips: [
      "Cut vegetables evenly for consistent cooking.",
      "Use high heat for best stir-fry flavor.",
      "Add sesame oil at the end to preserve aroma."
    ],
   ingredients: [
     "1 bell pepper, sliced",
     "1 carrot, sliced",
     "1 broccoli head, chopped",
     "2 tablespoons soy sauce",
     "1 tablespoon sesame oil"
   ],
   instruction: [
     "Heat oil in a wok.",
     "Add garlic then vegetables; stir fry 5 minutes.",
     "Add soy sauce and sesame oil.",
     "Cook another 2 minutes.",
     "Serve over rice or noodles."
   ],
   nutrition: {
     calories: 210,
     protein: "8g",
     carbs: "32g",
     fat: "6g",
     fiber: "5g",
     sodium: "540mg"
   }
 },
 {
   title: "Margherita Pizza",
       description: "Classic Italian pizza with tomato sauce, mozzarella, and fresh basil. Simple, flavorful, and perfect for homemade pizza lovers.",

   rating: 4.9,
   reviews: 502,
   img:"./images/family.png",
   prepTime: "25 min",
   cookTime: "15 min",
   servings: 2,
   level: "Intermediate",
   cuisine: "Italian",

 chefTips: [
      "Use fresh mozzarella for best melt.",
      "Bake on a preheated tray for crisp crust.",
      "Add basil after baking to prevent wilting."
    ],

   ingredients: [
     "1 pizza dough",
     "1/2 cup tomato sauce",
     "200g fresh mozzarella",
     "Fresh basil leaves",
     "1 tablespoon olive oil"
   ],
   instruction: [
     "Spread pizza dough on a tray.",
     "Add tomato sauce evenly.",
     "Place mozzarella slices and basil.",
     "Bake at high heat for 12–15 minutes.",
     "Drizzle olive oil before serving."
   ],
   nutrition: {
     calories: 430,
     protein: "19g",
     carbs: "50g",
     fat: "14g",
     fiber: "3g",
     sodium: "720mg"
   }
 }
];
function changeRecipe(){
var index = Math.floor(Math.random() * 5) ;
var IngredientHTML="";
var InstructionHTML="";
var chefTipsHTML="";
var alert="";
var totalTime=parseInt((recipes[index].cookTime).split(" ")[0])+parseInt((recipes[index].prepTime).split(" ")[0]);
if(totalTime>45){
alert+=` <div
                class="bg-lightpink rounded-2 d-flex align-items-center mb-3 br-left-semi-orange p-2 justify-content-start gap-2"
              >
                <div class="">
                  <i
                    class="fa-solid fa-triangle-exclamation fs-4"
                    style="color: #f01919"
                  ></i>
                </div>
                <div class="">
                  <h6 class="mb-0 semi-red">Extended Preparation Time</h6>
                  <p class="fs-6 semi-orange">
                    This recipe requires more than 45 minutes to prepare. Plan
                    accordingly!
                  </p>
                </div>
              </div>`
}

for(var i=0;i<recipes[index].ingredients.length;i++){
    IngredientHTML+=`  <div class="d-flex align-items-center py-2">
                      <div
                        class="w-6 h-6 rounded-circle bg-semi-orange text-white p-2 d-flex justify-content-center align-items-center"
                      >
                        ${i+1}
                      </div>
                      <span class="text-secondary px-2">${recipes[index].ingredients[i]}</span>
                    </div>`
}


for(var j=0;j<recipes[index].instruction.length;j++){
    InstructionHTML+=`  <div class="d-flex align-items-center py-2">
                      <div
                        class="w-12 h-12 rounded-4 bg-semi-orange text-white p-2 d-flex justify-content-center align-items-center fw-bold"
                      >
                        ${j+1}
                      </div>
                      <span class="text-secondary px-2"
                        >
                        ${recipes[index].instruction[j]}
                        </span
                      >
                    </div>`
}


for(var j=0;j<recipes[index].chefTips.length;j++){
    chefTipsHTML+=`  <div
                      class="bg-light-orange rounded-2 d-flex align-items-center mb-3 br-left-semi-orange p-2 justify-content-start gap-2"
                    >
                      <div
                        class="d-flex align-items-center w-6 h-6 justify-content-center rounded-circle bg-semi-orange"
                      >
                        <i class="fa-solid fa-check" style="color: #ffffff"></i>
                      </div>
                      <div class="">
                        <p class="fs-6">
${recipes[index].chefTips[j]}                        </p>
                      </div>
                    </div>`
}


document.getElementById('recipe').innerHTML=`
<div class="row rrr row-cols-1 row-cols-lg-2 rounded-4 test bg-white overflow-hidden">
          <div class="col px-0 position-relative h-100">
            <img
              src="${recipes[index].img}"
              class="w-100 object-fit-cover h-100"
              alt="food"
            />
            <div class="position-absolute bg-white rounded-4 rating p-2">
              <i class="fa-solid fa-star" style="color: #ffd43b"></i>
              <span class="fw-semibold">${recipes[index].rating}</span>
              <span class="text-secondary">(${recipes[index].reviews} Reviews)</span>
            </div>
            <div class="timing position-absolute bg-white rounded-4 p-3">
              <div class="container">
                <div class="row">
                  <div class="col-4">
                    <div
                      class="d-flex flex-column justify-content-center align-items-center"
                    >
                      <i
                        class="fa-solid fa-clock fs-4"
                        style="color: #f27c0d"
                      ></i>
                      <span class="text-secondary">Prep Time</span>
                      <span class="fw-bold">${recipes[index].prepTime}</span>
                    </div>
                  </div>
                  <div class="col-4">
                    <div
                      class="d-flex flex-column justify-content-center align-items-center"
                    >
                      <i
                        class="fa-solid fa-fire-burner fs-4"
                        style="color: #d4340c"
                      ></i>
                      <span class="text-secondary">Cook Time</span>
                      <span class="fw-bold">${recipes[index].cookTime}</span>
                    </div>
                  </div>

                  <div class="col-4">
                    <div
                      class="d-flex flex-column justify-content-center align-items-center"
                    >
                      <i
                        class="fa-solid fa-users fs-4"
                        style="color: #729adf"
                      ></i>
                      <span class="text-secondary">serving</span>
                      <span class="fw-bold">${recipes[index].servings} people</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col pt-4 overflow-y-auto h-100">
            <div class="container">
              <div
                class="row row-cols-2 justify-content-between align-items-center"
              >
                <div class="col-8 mb-4">
                  <div
                    class="d-flex gap-2 py-2 justify-content-start align-items-center"
                  >
                    <div
                      class="rounded-3 fw-semibold bg-light-green py-1 px-2 dark-green"
                    >
                      ${recipes[index].level}
                    </div>
                    <div
                      class="rounded-3 py-1 px-2 fw-semibold bg-light-blue dark-blue"
                    >
                      ${recipes[index].cuisine}
                    </div>
                  </div>

                  <h2 class="fw-bold">${recipes[index].title}</h2>
                  <p class="text-secondary">
${recipes[index].description}                  </p>
                </div>
                <div
                  class="col-4 d-flex justify-content-center align-items-center gap-3"
                >
                  <div class="rounded-3 bg-light-orange p-2 icon">
                    <i
                      class="fa-solid fa-bookmark fs-5"
                      style="color: #f2460d"
                    ></i>
                  </div>
                  <div class="rounded-3 bg-light-orange p-2 icon">
                    <i
                      class="fa-solid fa-share-nodes fs-5"
                      style="color: #f2460d"
                    ></i>
                  </div>
                </div>
              </div>
              ${alert}
              <div class="">
                <div class="container" id="myTab" role="tablist">
                  <div
                    class="row row-cols-4 py-2 tabs border-bottom border-1 border-secondary"
                  >
                    <div class="col-3 px-1">
                      <button
                        class="nav-link d-flex justify-content-center align-items-center gap-1 active"
                        id="home-tab"
                        data-bs-toggle="tab"
                        data-bs-target="#home-tab-pane"
                        type="button"
                        role="tab"
                        aria-controls="home-tab-pane"
                        aria-selected="true"
                      >
                        <i class="fa-solid fa-list-check"></i> Ingredient
                      </button>
                    </div>
                    <div class="col-3 px-1">
                      <button
                        class="nav-link d-flex justify-content-center align-items-center gap-1"
                        id="profile-tab"
                        data-bs-toggle="tab"
                        data-bs-target="#profile-tab-pane"
                        type="button"
                        role="tab"
                        aria-controls="profile-tab-pane"
                        aria-selected="false"
                      >
                        <i class="fa-solid fa-book-open"></i>
                        <span>Instructions</span>
                      </button>
                    </div>
                    <div class="col-3 px-1">
                      <button
                        class="nav-link d-flex justify-content-center align-items-center gap-1"
                        id="contact-tab"
                        data-bs-toggle="tab"
                        data-bs-target="#contact-tab-pane"
                        type="button"
                        role="tab"
                        aria-controls="contact-tab-pane"
                        aria-selected="false"
                      >
                        <i class="fa-solid fa-chart-pie"></i> Nutritions
                      </button>
                    </div>
                    <div class="col-3 px-1">
                      <button
                        class="nav-link d-flex justify-content-center align-items-center gap-1"
                        id="tips-tab"
                        data-bs-toggle="tab"
                        data-bs-target="#tips-tab-pane"
                        type="button"
                        role="tab"
                        aria-controls="tips-tab-pane"
                        aria-selected="false"
                      >
                        <i class="fa-solid fa-lightbulb"></i> Chef's Tips
                      </button>
                    </div>
                  </div>
                </div>

                <div
                  class="tab-content testtt overflow-y-auto"
                  id="myTabContent"
                >
                  <div
                    class="tab-pane fade bg-lightpink show active rounded-3 my-3 p-3"
                    id="home-tab-pane"
                    role="tabpanel"
                    aria-labelledby="home-tab"
                    tabindex="0"
                  >
                    ${IngredientHTML}
                      </div>
                  <div
                    class="tab-pane fade my-3 p-3"
                    id="profile-tab-pane"
                    role="tabpanel"
                    aria-labelledby="profile-tab"
                    tabindex="0"
                  >
                   ${InstructionHTML}

                
                  </div>
                  <div
                    class="tab-pane fade"
                    id="contact-tab-pane"
                    role="tabpanel"
                    aria-labelledby="contact-tab"
                    tabindex="0"
                  >
                    <div class="container">
                      <div class="row row-cols-2">
                        <div class="col-6 p-2">
                          <div
                            class="inner-col bg-light-blue rounded-3 p-2 d-flex justify-content-between align-items-center"
                          >
                            <div
                              class="d-flex justify-content-start align-items-center gap-1"
                            >
                              <div
                                class="w-10 h-10 rounded-3 bg-light-orange d-flex justify-content-center align-items-center"
                              >
                                <i
                                  class="fa-solid fa-fire"
                                  style="color: #e7650d"
                                ></i>
                              </div>
                              <p class="fw-bold text-secondary mb-0">
                                Calories
                              </p>
                            </div>
                            <h5>${recipes[index].nutrition.calories} kcal</h5>
                          </div>
                        </div>
                        <div class="col-6 p-2">
                          <div
                            class="inner-col bg-light-blue rounded-3 p-2 d-flex justify-content-between align-items-center"
                          >
                            <div
                              class="d-flex justify-content-start align-items-center gap-1"
                            >
                              <div
                                class="w-10 h-10 rounded-3 bg-light-orange d-flex justify-content-center align-items-center"
                              >
                                <i
                                  class="fa-solid fa-fire"
                                  style="color: #e7650d"
                                ></i>
                              </div>
                              <p class="fw-bold text-secondary mb-0">Protein</p>
                            </div>
                            <h5>${recipes[index].nutrition.protein} </h5>
                          </div>
                        </div>
                        <div class="col-6 p-2">
                          <div
                            class="inner-col bg-light-blue rounded-3 p-2 d-flex justify-content-between align-items-center"
                          >
                            <div
                              class="d-flex justify-content-start align-items-center gap-1"
                            >
                              <div
                                class="w-10 h-10 rounded-3 bg-light-orange d-flex justify-content-center align-items-center"
                              >
                                <i
                                  class="fa-solid fa-fire"
                                  style="color: #e7650d"
                                ></i>
                              </div>
                              <p class="fw-bold text-secondary mb-0">
                                Carbohydrates
                              </p>
                            </div>
                            <h5>${recipes[index].nutrition.carbs}</h5>
                          </div>
                        </div>
                        <div class="col-6 p-2">
                          <div
                            class="inner-col bg-light-blue rounded-3 p-2 d-flex justify-content-between align-items-center"
                          >
                            <div
                              class="d-flex justify-content-start align-items-center gap-1"
                            >
                              <div
                                class="w-10 h-10 rounded-3 bg-light-orange d-flex justify-content-center align-items-center"
                              >
                                <i
                                  class="fa-solid fa-fire"
                                  style="color: #e7650d"
                                ></i>
                              </div>
                              <p class="fw-bold text-secondary mb-0">Fat</p>
                            </div>
                            <h5>${recipes[index].nutrition.fat}   </h5>
                          </div>
                        </div>
                        <div class="col-6 p-2">
                          <div
                            class="inner-col bg-light-blue rounded-3 p-2 d-flex justify-content-between align-items-center"
                          >
                            <div
                              class="d-flex justify-content-start align-items-center gap-1"
                            >
                              <div
                                class="w-10 h-10 rounded-3 bg-light-orange d-flex justify-content-center align-items-center"
                              >
                                <i
                                  class="fa-solid fa-fire"
                                  style="color: #e7650d"
                                ></i>
                              </div>
                              <p class="fw-bold text-secondary mb-0">Fiber</p>
                            </div>
                            <h5>${recipes[index].nutrition.fiber}   </h5>
                          </div>
                        </div>
                        <div class="col-6 p-2">
                          <div
                            class="inner-col bg-light-blue rounded-3 p-2 d-flex justify-content-between align-items-center"
                          >
                            <div
                              class="d-flex justify-content-start align-items-center gap-1"
                            >
                              <div
                                class="w-10 h-10 rounded-3 bg-light-orange d-flex justify-content-center align-items-center"
                              >
                                <i
                                  class="fa-solid fa-fire"
                                  style="color: #e7650d"
                                ></i>
                              </div>
                              <p class="fw-bold text-secondary mb-0">Sodium</p>
                            </div>
                            <h5>${recipes[index].nutrition.sodium} </h5>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    class="tab-pane fade my-3 p-3"
                    id="tips-tab-pane"
                    role="tabpanel"
                    aria-labelledby="tips-tab"
                    tabindex="0"
                  >
                    
                   
                  ${chefTipsHTML}
                  </div>
                </div>
              </div>
              <div class="border-top border-secondary border-1 py-4 mt-4">
                <button
                  onclick="changeRecipe()"
                  class="border-0 rounded-3 bbtn p-2 text-white fw-bold"
                >
                  <i class="fa-solid fa-rotate" style="color: #ffffff"></i> Try
                  Another Recipe
                </button>
              </div>
            </div>
          </div>
        </div>`;}
// [name, file, type, price, ingredients, taste, color, short line]
const DRINKS = [
  ["Vanilla Latte", "vanilla-latte", "hot", 4.75, "Espresso, milk, vanilla syrup.", ["Creamy", "Smooth", "Sweet"], "pink", "Warm, soft and sweet."],
  ["Matcha Latte", "matcha-latte", "hot", 5.00, "Matcha, milk.", ["Fresh", "Earthy", "Smooth"], "green", "Fresh, creamy and full of goodness."],
  ["Strawberry Milk", "strawberry-milk", "hot", 4.50, "Milk, strawberry puree.", ["Fruity", "Creamy", "Fresh"], "pink", "A sweet cup of berry joy."],
  ["Caramel Macchiato", "caramel-macchiato", "hot", 5.00, "Espresso, milk, caramel.", ["Sweet", "Rich", "Smooth"], "orange", "Golden caramel in every sip."],
  ["Hot Chocolate", "hot-chocolate", "hot", 4.50, "Cocoa, milk, whipped cream.", ["Rich", "Creamy", "Cozy"], "orange", "A warm chocolate hug."],
  ["Pistachio Latte", "pistachio-latte", "hot", 5.00, "Espresso, milk, pistachio.", ["Nutty", "Creamy", "Smooth"], "green", "Nutty, silky and special."],
  ["Iced Caramel", "iced-caramel", "cold", 5.00, "Milk, espresso, caramel.", ["Sweet", "Creamy", "Rich"], "orange", "Cool, sweet and energizing."],
  ["Blueberry Breeze", "blueberry-breeze", "cold", 4.50, "Blueberries, lemon, sparkling water.", ["Fruity", "Refreshing", "Light"], "purple", "A cool berry breeze."],
  ["Strawberry Matcha", "strawberry-matcha", "cold", 5.50, "Matcha, milk, strawberry.", ["Creamy", "Fresh", "Unique"], "green", "Two favorites in one glass."],
  ["Mango Paradise", "mango-paradise", "cold", 4.75, "Mango, lemon, ice.", ["Tropical", "Juicy", "Fresh"], "yellow", "Sunshine in a glass."],
  ["Peach Iced Tea", "peach-iced-tea", "cold", 4.25, "Peach, tea, ice.", ["Fruity", "Light", "Refreshing"], "orange", "Light, peachy and cool."],
  ["Raspberry Lemonade", "raspberry-lemonade", "cold", 4.50, "Raspberry, lemon, sparkling water.", ["Tangy", "Fizzy", "Fresh"], "pink", "Bright, fizzy and fun."]
].map(([name, file, type, price, ingredients, taste, color, line]) =>
  ({ name, file, type, price: "$" + price.toFixed(2), ingredients, taste, color, line, img: `images/${file}.png` }));
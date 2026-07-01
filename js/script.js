const translations = {
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.menu': 'Menu',
    'nav.contact': 'Contact',
    'hero.title': 'Authentic Colombian Flavor',
    'hero.subtitle': 'A taste of Colombia in every dish',
    'hero.cta': 'View Menu',
    'about.heading': 'Our Story',
    'about.text': 'Sabor Colombiano brings the warmth and flavor of Colombia to your table. Our recipes are passed down through generations, made with fresh ingredients and a lot of love, just like a Sunday lunch back home.',
    'menu.heading': 'Our Menu',
    'contact.heading': 'Visit Us',
    'contact.addressLabel': 'Address',
    'contact.phoneLabel': 'Phone',
    'contact.hoursLabel': 'Hours',
    'contact.hoursValue': 'Tue - Sun: 11am - 9pm',
    'footer.text': '© 2026 Sabor Colombiano. All rights reserved.'
  },
  es: {
    'nav.home': 'Inicio',
    'nav.about': 'Nosotros',
    'nav.menu': 'Menú',
    'nav.contact': 'Contacto',
    'hero.title': 'Auténtico Sabor Colombiano',
    'hero.subtitle': 'Un pedacito de Colombia en cada plato',
    'hero.cta': 'Ver Menú',
    'about.heading': 'Nuestra Historia',
    'about.text': 'Sabor Colombiano lleva la calidez y el sabor de Colombia a tu mesa. Nuestras recetas pasan de generación en generación, preparadas con ingredientes frescos y mucho cariño, como un almuerzo de domingo en casa.',
    'menu.heading': 'Nuestro Menú',
    'contact.heading': 'Visítanos',
    'contact.addressLabel': 'Dirección',
    'contact.phoneLabel': 'Teléfono',
    'contact.hoursLabel': 'Horario',
    'contact.hoursValue': 'Mar - Dom: 11am - 9pm',
    'footer.text': '© 2026 Sabor Colombiano. Todos los derechos reservados.'
  }
};

const menuData = [
  {
    category: { en: 'Appetizers', es: 'Entradas' },
    items: [
      {
        name: { en: 'Cheese Arepas', es: 'Arepas de Queso' },
        description: {
          en: 'Grilled corn cakes stuffed with melted cheese',
          es: 'Tortas de maíz asadas rellenas de queso derretido'
        },
        price: { en: '$6', es: '$6' }
      },
      {
        name: { en: 'Patacones with Hogao', es: 'Patacones con Hogao' },
        description: {
          en: 'Fried green plantains topped with tomato and onion sauce',
          es: 'Plátano verde frito bañado en salsa de tomate y cebolla'
        },
        price: { en: '$7', es: '$7' }
      }
    ]
  },
  {
    category: { en: 'Main Dishes', es: 'Platos Fuertes' },
    items: [
      {
        name: { en: 'Bandeja Paisa', es: 'Bandeja Paisa' },
        description: {
          en: 'Beans, rice, chicharrón, egg, avocado, arepa, and chorizo',
          es: 'Frijoles, arroz, chicharrón, huevo, aguacate, arepa y chorizo'
        },
        price: { en: '$18', es: '$18' }
      },
      {
        name: { en: 'Ajiaco Santafereño', es: 'Ajiaco Santafereño' },
        description: {
          en: 'Chicken and potato soup with corn and capers',
          es: 'Sopa de pollo y papa con maíz y alcaparras'
        },
        price: { en: '$15', es: '$15' }
      },
      {
        name: { en: 'Sancocho de Gallina', es: 'Sancocho de Gallina' },
        description: {
          en: 'Hen and vegetable stew simmered slowly for deep flavor',
          es: 'Guiso de gallina y verduras cocido a fuego lento'
        },
        price: { en: '$16', es: '$16' }
      }
    ]
  },
  {
    category: { en: 'Desserts', es: 'Postres' },
    items: [
      {
        name: { en: 'Tres Leches', es: 'Tres Leches' },
        description: {
          en: 'Sponge cake soaked in three kinds of milk',
          es: 'Bizcocho bañado en tres tipos de leche'
        },
        price: { en: '$6', es: '$6' }
      },
      {
        name: { en: 'Wafers with Caramel', es: 'Obleas con Arequipe' },
        description: {
          en: 'Thin wafers layered with sweet caramel spread',
          es: 'Obleas delgadas rellenas de arequipe'
        },
        price: { en: '$5', es: '$5' }
      }
    ]
  },
  {
    category: { en: 'Drinks', es: 'Bebidas' },
    items: [
      {
        name: { en: 'Lulo Juice', es: 'Jugo de Lulo' },
        description: {
          en: 'Refreshing juice made from the tropical lulo fruit',
          es: 'Jugo refrescante hecho con la fruta tropical del lulo'
        },
        price: { en: '$4', es: '$4' }
      },
      {
        name: { en: 'Colombian Coffee', es: 'Tinto' },
        description: {
          en: 'Traditional Colombian black coffee',
          es: 'Café negro tradicional colombiano'
        },
        price: { en: '$3', es: '$3' }
      }
    ]
  }
];

let currentLang = 'en';

function applyTranslations(lang) {
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    const key = el.getAttribute('data-i18n');
    const text = translations[lang][key];
    if (text) {
      el.textContent = text;
    }
  });
}

function renderMenu(lang) {
  const menuList = document.getElementById('menu-list');
  menuList.innerHTML = '';

  menuData.forEach(function (category) {
    const categoryEl = document.createElement('div');
    categoryEl.className = 'menu-category';

    const categoryTitle = document.createElement('h3');
    categoryTitle.textContent = category.category[lang];
    categoryEl.appendChild(categoryTitle);

    category.items.forEach(function (item) {
      const itemEl = document.createElement('div');
      itemEl.className = 'menu-item';

      const infoEl = document.createElement('div');
      infoEl.className = 'menu-item-info';

      const nameEl = document.createElement('h4');
      nameEl.textContent = item.name[lang];

      const descEl = document.createElement('p');
      descEl.textContent = item.description[lang];

      infoEl.appendChild(nameEl);
      infoEl.appendChild(descEl);

      const priceEl = document.createElement('div');
      priceEl.className = 'menu-item-price';
      priceEl.textContent = item.price[lang];

      itemEl.appendChild(infoEl);
      itemEl.appendChild(priceEl);
      categoryEl.appendChild(itemEl);
    });

    menuList.appendChild(categoryEl);
  });
}

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  applyTranslations(lang);
  renderMenu(lang);
  document.getElementById('lang-toggle').textContent = lang === 'en' ? 'ES' : 'EN';
}

document.getElementById('lang-toggle').addEventListener('click', function () {
  setLanguage(currentLang === 'en' ? 'es' : 'en');
});

setLanguage('en');

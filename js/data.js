/* Дані сайту. Тут легко підмінити фото (номер N → assets/images/clean/photo_N.jpg) і контакти. */
window.DESSERTY = {
  config: {
    directUrl: 'https://www.instagram.com/desserty_mo.kava/', // куди ведуть кнопки «директ»
    city: 'Хмельницький'
  },
  // Чисті кадри (без інтерфейсу Instagram) лежать в assets/images/clean/; оригінальні скріни залишені в assets/images/ як джерело
  img: function (n) { return 'assets/images/clean/photo_' + n + '.jpg'; },
  locImg: function (id) { return 'assets/images/clean/loc_' + id + '.jpg'; },
  cats: [
    { id: 'all', label: 'Усе' },
    { id: 'drinks', label: 'Кава та напої' },
    { id: 'desserts', label: 'Десерти' },
    { id: 'cakes', label: 'Торти та бокси' }
  ],
  // photo = номер файлу в assets/images/clean/ (кадр 4:5 уже вирізаний без UI); pos = object-position (за потреби); tag = мітка
  items: [
    { cat: 'drinks', photo: 32, title: 'Ice latte', text: 'Холодна кава з молоком', tag: 'Кава' },
    { cat: 'drinks', photo: 33, title: 'Iced matcha', text: 'Освіжаюча матча на льоду', tag: 'Напої' },
    { cat: 'drinks', photo: 34, title: 'Кава з соком', text: 'Яскраве поєднання кави та соку', tag: 'Кава' },
    { cat: 'drinks', photo: 21, title: 'Flat white і капучино', text: 'Зранку flat white, після обіду — капучино без кофеїну', tag: 'Кава' },
    { cat: 'drinks', photo: 7, title: 'Лате', text: 'Кава з молоком і печиво до неї', tag: 'Кава' },
    { cat: 'drinks', photo: 31, title: 'Какао', text: 'Тепле какао з маршмелоу', tag: 'Какао' },
    { cat: 'drinks', photo: 36, title: 'Фільтр і класична кава', text: 'Кава та десерт до неї', tag: 'Кава' },
    { cat: 'drinks', photo: 35, title: 'Альтернативне молоко', text: 'Мигдальне, кокосове, вівсяне, банан, ваніль', tag: 'Альтернатива' },
    { cat: 'drinks', list: ['Раф', 'Дитячі напої', 'Додатки до кави'], title: 'Також у меню', tag: 'Ще' },
    { cat: 'desserts', photo: 2, title: 'Мусові десерти', text: 'Порційні десерти власного виробництва', tag: 'Власне виробництво' },
    { cat: 'desserts', photo: 11, title: 'Десерти-серця', text: 'Ніжні мусові серця', tag: 'Мус' },
    { cat: 'desserts', photo: 4, title: 'Шоколадні десерти', text: 'Порційні десерти з кремом', tag: 'Власне виробництво' },
    { cat: 'desserts', photo: 18, title: 'Макаронс', text: 'Різнокольорові макаронс', tag: 'Макаронс' },
    { cat: 'desserts', photo: 6, title: 'Еклери', text: 'Еклери з білою глазур\'ю', tag: 'Еклери' },
    { cat: 'desserts', photo: 5, title: 'Тропічні десерти', text: 'Кокос, ананас, манго та маракуя', tag: 'Десерти' },
    { cat: 'desserts', photo: 22, title: 'Десерти в глазурі', text: 'Улюблені смаки на кожен день', tag: 'Десерти' },
    { cat: 'desserts', photo: 19, title: 'Вітрина десертів', text: 'Побільше десертів, щоб усім вистачило', tag: 'Вітрина' },
    { cat: 'cakes', photo: 10, title: 'Подарункові бокси', text: 'Бокс із десертами для подарунка', tag: 'Бокс' },
    { cat: 'cakes', photo: 12, title: 'Торт із макаронс', text: 'Святковий торт зі свіжою полуницею', tag: 'Торт' },
    { cat: 'cakes', photo: 3, title: 'Різнокольоровий торт', text: 'Яскравий торт із різними смаками', tag: 'Торт' },
    { cat: 'cakes', photo: 24, title: 'Фісташковий торт', text: 'Ніжні шари та фісташка', tag: 'Торт' },
    { cat: 'cakes', photo: 25, title: 'Шоколадний Наполеон', text: 'Шоколадний торт-наполеон', tag: 'Торт' },
    { cat: 'cakes', photo: 26, title: 'Шоколадний торт', text: 'Із вишеньками зверху', tag: 'Торт' },
    { cat: 'cakes', photo: 8, title: 'Торт у розрізі', text: 'Шматочок торта до кави', tag: 'Тортик' },
    { cat: 'cakes', photo: 20, title: 'Торт із написом', text: 'Приготуємо торт саме таким, як ви уявляли', tag: 'На замовлення' },
    { cat: 'cakes', photo: 27, title: 'Тематичний торт', text: 'Дизайн під ваше свято', tag: 'На замовлення' },
    { cat: 'cakes', photo: 28, title: 'Святкові торти', text: 'Дизайн, смак і бюджет — саме під вас', tag: 'На замовлення' }
  ],
  locations: [
    { id: 'svobody', name: 'вул. Свободи, 20/1' },
    { id: 'prybuzka', name: 'вул. Прибузька, 12/1' }
  ],
  gallery: [
    { photo: 17, alt: 'Вхід у DESSERTY.MO.KAVA', pos: '50% 22%' },
    { photo: 16, alt: 'Вітрина з десертами і квіти' },
    { photo: 6, alt: 'Еклери та квіти' },
    { photo: 8, alt: 'Торт і букет на столі' },
    { photo: 36, alt: 'Кава й десерт на столику' }
  ],
  // Чисті фото без накладених підписів — текст набраний нашим шрифтом під фото
  voices: [
    { photo: 7, text: 'Знати, що вам зранку flat white, а після обіду — капучино без кофеїну' },
    { photo: 12, text: 'Приготувати торт саме таким, як ви уявляли' },
    { photo: 2, text: 'Бути приводом зустрітися, коли давно не бачились' },
    { photo: 4, text: 'Готувати побільше десертів, щоб усім вистачило' },
    { photo: 10, text: 'Зберігати ваші улюблені смаки у пам\'яті' }
  ]
};

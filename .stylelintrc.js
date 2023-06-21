const sortOrderSmacss = require('stylelint-config-property-sort-order-smacss/generate');

module.exports = {
  "extends": [
    "stylelint-config-standard-scss",
    "stylelint-config-property-sort-order-smacss"
  ],
  "plugins": [
    "stylelint-scss"
  ],
  "rules": {
    // Правила именования классов по умолчанию, пока просто сбросил
    "selector-class-pattern": ".+",

    // Отступы перед и после :
    "declaration-colon-space-before": "never",
    "declaration-colon-space-after": "always",

    // Отступ перед {
    "block-opening-brace-space-before": "always",

    // Максимальное количество пустых линий (возможно стоит настроить более гибко)
    "max-empty-lines": 1,

    // Отступы между правилами, правило это .class {}
    "rule-empty-line-before": ["always", {
      "ignore": ["first-nested"] // убрал у первого вложенного
    }],

    // Пустая строка после }
    "block-closing-brace-empty-line-before": "never",

    // Отступы между свойствами и комментами
    "declaration-empty-line-before": ["never", {
      "ignore": [
        "after-declaration" // разрешаю между свойствами, чтобы работал плагин
      ]
    }],

    // Настройка плагина, который устанавливает порядок, задал, обязательные отступы между логическими блоками
    "order/properties-order": [
        sortOrderSmacss({ emptyLineBefore: "always" })
    ]
  }
}

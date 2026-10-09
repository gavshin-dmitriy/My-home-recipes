---
type: продукт
название: Cannelloni
категория: бакалея
бренд: Barilla
полезность: 3
единица: г
вес_единицы: 1
ккал_100г: 364
белки_100г: 12.5
жиры_100г: 2
углеводы_100г: 71.2
фото: "[[cannelloni-barilla.jpeg]]"
---
![[cannelloni-barilla.jpeg]]

`INPUT[inlineSelect(option(бакалея), option(мясо), option(овощи), option(молочка), option(специи), option(рыба), option(соусы)):категория]`

Полезность: `INPUT[inlineSelect(option(5), option(4), option(3), option(2), option(1)):полезность]`
Единица измерения: `INPUT[inlineSelect(option(г), option(мл), option(шт)):единица]`
Вес одной единицы (г): `INPUT[number:вес_единицы]`
Бренд: `INPUT[text:бренд]`
Ккал на 100 г: `INPUT[number:ккал_100г]`
Белки: `INPUT[number:белки_100г]`
Жиры: `INPUT[number:жиры_100г]`
Углеводы: `INPUT[number:углеводы_100г]`
Фото: `INPUT[text:фото]`



## Рецепты с этим продуктом

```dataview
LIST
FROM "Рецепты"
WHERE contains(file.outlinks, this.file.link)
SORT file.name ASC
```

## Заметки
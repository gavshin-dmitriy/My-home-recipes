---
type: продукт
название: Сыр Grunlander лёгкий
категория: молочка
бренд: Hohland
полезность: 4
единица: г
вес_единицы: 1
ккал_100г: 278
белки_100г: 29
жиры_100г: 18
углеводы_100г: 0
фото: 
---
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

![[Фото]]

## Рецепты с этим продуктом

```dataview
LIST
FROM "Рецепты"
WHERE contains(file.outlinks, this.file.link)
SORT file.name ASC
```

## Заметки
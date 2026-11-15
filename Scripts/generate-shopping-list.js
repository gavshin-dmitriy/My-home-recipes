const activeFile = app.workspace.getActiveFile();
if (!activeFile) { new Notice("Ошибка: Файл не найден"); return; }

const cache = app.metadataCache.getFileCache(activeFile);
const links = cache.links || [];
let ingredients = {};

for (let link of links) {
  const dest = app.metadataCache.getFirstLinkpathDest(link.link, activeFile.path);
  if (!dest) continue;
  
  const destCache = app.metadataCache.getFileCache(dest);
  if (!destCache || !destCache.frontmatter || !destCache.frontmatter.ингредиенты) continue;
  
  const ingList = destCache.frontmatter.ингредиенты;
  if (!Array.isArray(ingList)) continue;

  for (let ing of ingList) {
    let prod = ing.продукт ? ing.продукт.toString().replace(/\[\[|\]\]/g, '') : "Неизвестно";
    let unit = ing.единица || "";
    let key = prod + "|" + unit;

    if (!ingredients[key]) {
      ingredients[key] = { prod: prod, unit: unit, qty: 0, recipes: [] };
    }
    ingredients[key].qty += Number(ing.количество) || 0;
    
    let cleanRecipe = link.link.replace(/\[\[|\]\]/g, '');
    ingredients[key].recipes.push(cleanRecipe + " (" + ing.количество + " " + unit + ")");
  }
}

const sorted = Object.values(ingredients).sort((a,b) => a.prod.localeCompare(b.prod));
let md = "\n\n### 🛍️ Список покупок\n\n";

for (let item of sorted) {
  // Главный пункт
  md += "- [ ] **" + item.prod + "** — " + item.qty + " " + item.unit + "\n";
  
  // Считаем количество блюд, в которых используется продукт
  let recipeCount = item.recipes.length;
  
  // Добавляем сворачиваемый блок с динамическим заголовком
  md += "    <details>\n";
  md += "    <summary>Используется в блюдах (" + recipeCount + ")</summary>\n\n";
  for (let recipe of item.recipes) {
    md += "    - " + recipe + "\n";
  }
  md += "\n    </details>\n\n";
}

const markerStart = "<!-- START_SHOPPING_LIST -->";
const markerEnd = "<!-- END_SHOPPING_LIST -->";

app.vault.read(activeFile).then(content => {
  if (content.includes(markerStart) && content.includes(markerEnd)) {
    const before = content.split(markerStart)[0];
    const after = content.split(markerEnd)[1] || "";
    content = before + markerStart + md + markerEnd + after;
  } else {
    content += "\n" + markerStart + md + markerEnd;
  }
  app.vault.modify(activeFile, content);
  new Notice("✅ Список покупок обновлен!");
});
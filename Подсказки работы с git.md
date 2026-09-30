---
type: инструкция
название: Git в Termux — шпаргалка
---

# Git в Termux — шпаргалка

## 📂 Переход в папку хранилища

```bash
cd ~/storage/shared/Obsidian/"Кухня и рецепты"/"Кухня и рецепты"
```

## 💾 Сохранить изменения (алиас `gsave`)

Одна команда делает всё: переходит в папку, добавляет изменения, коммитит с датой, пушит на GitHub.

```bash
gsave
```

## 🔍 Проверить статус

```bash
git status
```

Покажет, какие файлы изменены, добавлены или удалены.

## 📜 История коммитов

```bash
git log --oneline
```

Покажет список коммитов (хеш + сообщение).

## 🗑️ История удалений

```bash
git log --diff-filter=D --summary
```

Покажет, когда и какие файлы были удалены. Полезно, если что-то «пропало».

## 🔄 Восстановить удалённый файл

```bash
git checkout <хеш_коммита> -- "Фото/имя_файла.jpg"
```

Найдите хеш коммита, где файл ещё существовал, и восстановите его.

## 📋 Список файлов в репозитории

```bash
git ls-files
```

Покажет все файлы, которые Git отслеживает.

## 📋 Список файлов в папке

```bash
git ls-files "Продукты/"
```

Покажет файлы только в папке «Продукты».

## ⚙️ Настройки (один раз)

### Идентификация

```bash
git config --global user.name "Dmitriy Gavshin"
git config --global user.email "gavshin91@gmail.com"
```

### Показ русских имён файлов

```bash
git config --global core.quotepath false
```

### Сохранение токена

```bash
git config --global credential.helper store
```

После этого токен запросится один раз и сохранится.

##  адреса и явки

Репозиторий: git@github.com:gavshin-dmitriy/My-home-recipes.git

## 🔧 Алиасы в `.bashrc`

Открыть файл:

```bash
nano ~/.bashrc
```

Добавить в конец:

```bash
# === Git алиасы для Obsidian ===
alias gs='git status'
alias ga='git add .'
alias gc='git commit -m'
alias gp='git push'
alias gsave='cd ~/storage/shared/Obsidian/"Кухня и рецепты"/"Кухня и рецепты" && git add . && git commit -m "Обновление от $(date +"%Y-%m-%d %H:%M")" && git push'
```

Сохранить: `CTRL+O`, Enter, `CTRL+X`.

Применить:

```bash
source ~/.bashrc
```

## 🚨 Решение проблем

### «key does not contain a section»

Забыли указать `user.name` или `user.email`. Правильно:

```bash
git config --global user.name "Имя"
```

### «detected dubious ownership»

Git не доверяет папке. Решение:

```bash
git config --global --add safe.directory "/storage/emulated/0/Obsidian/Кухня и рецепты/Кухня и рецепты"
```

### «Authentication failed»

Нужен токен, а не пароль. Создайте токен на GitHub: Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token. Права: `repo`.

### «nothing to commit»

Нет изменений с последнего коммита. Всё уже сохранено.

### Случайно попали в многострочный режим (`>`)

Нажмите `CTRL` + `C` на клавиатуре Termux.

## 📌 Важно

- **`.git` не синхронизировать** через Яндекс.Диск (если подключите).
- **Токен** — это пароль. Не публикуйте его.
- **Перед настройкой нового устройства** — сделайте `gsave` на текущем.
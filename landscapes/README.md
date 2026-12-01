# Сайт «Ландшафты Земли» - контрольная работа по HTML

## Что заменить на свои данные

| Что | Где |
|---|---|
| Фамилия, имя, отчество, дата рождения | `dom_read.html` и `dom_latin.html` - внутри `<span id="surname">`, `<span id="first_name">`, `<span id="patronymic">`, `<span id="birth_date">` |
| Контактные данные по умолчанию | `forms.html`, атрибуты `value="..."` в первой форме |
| Скриншот консоли | сделать самому и сохранить поверх `img/screenshot_dom.png` |

Дату рождения писать строго в формате `ДД.ММ.ГГГГ` - код берёт год через `split(".")[2]`.

## Структура

```
index.html            главная
mountains.html        Горы
volcanoes.html        Вулканы
coasts.html           Побережья
aerial.html           Вид сверху
forms.html            две формы (контакты + запись на экскурсию)
dom_read.html         задание 01 - считываем данные из DOM
dom_latin.html        задание 02 - кириллица → латиница по клику
algorithm.html        задание 03 - алгоритмическая задача 1015
big/*.html            большие картинки 600×400 по центру окна
js/*.js               скрипты
img/                  изображения (фото с Unsplash - бесплатная лицензия)
```

## Публикация на GitHub Pages

1. github.com → New repository → имя, например `landscapes` → Public → Create.
2. «uploading an existing file» → перетащить **содержимое** этой папки (чтобы `index.html` лежал в корне репозитория) → Commit changes.
3. Settings → Pages → Source: Deploy from a branch → Branch: `main`, папка `/ (root)` → Save.
4. Через 1-2 минуты сайт будет доступен по адресу `https://<логин>.github.io/landscapes/`.

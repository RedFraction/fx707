# Сводная информация по проекту FX707S Albatross (из истории чата)

В данном документе собрана вся полезная информация, извлеченная из дампов чата сообщества FX707S (6 файлов истории).

## 📖 Инструкции и документация

### Основные ресурсы
- **[Свежая инструкция в Telegraph (Daniil Sidorenko)](https://telegra.ph/FX707FX707S-04-08-2)** — Самый актуальный гайд по сборке и настройке.
- **[Официальная Google Slides инструкция](https://docs.google.com/presentation/d/1QW3M08AzIXjs-DHqZtjNUKa_aTeAsTtvFcH96KG9MY4/edit?usp=sharing)** — Подробное руководство по сборке печатной версии.
- **[Таблица комплектующих (Google Sheets)](https://docs.google.com/spreadsheets/d/16H5AQhw33Y7WzuvL9UfQ0KQnXIQFgO0Oc3RKREmlY_w/edit)** — Списки сборок от woodlemax, FoxTes и других участников.
- **[Видео: Сборка и облет FX707S (YouTube)](https://www.youtube.com/watch?v=PTY_fCa_aQE)** — Наглядный пример процесса.
- **[Видео: Обзор комплекта и компонентов (YouTube)](https://www.youtube.com/watch?v=uoNb0mSTQHk)**.
- **`схема.pdf`** — Электрическая схема подключения компонентов.
- **`Tigromuh bom.xlsx`** — Полный перечень компонентов (BOM) для сборки маяка "Тигромух" (с ссылками на AliExpress).

### Полезные инструменты и ПО
- **[iNav Configurator](https://github.com/iNavFlight/inav-configurator/releases)** — Программа для настройки полетного контроллера.
- **[Flugwetter (Google Play)](https://play.google.com/store/apps/details?id=com.flugbetrieb.flugwetter)** — Приложение для отслеживания погоды для полетов.
- **[RC Search](https://rcsearch.ru/)** — Поиск комплектующих в магазинах РФ.

## 📦 3D Модели и файлы проекта
Все файлы доступны в папке `chat_dump/files/`.

### Основные проекты (CAD)
- **`fxc_707_s.f3d`** — Полный проект планера во Fusion 360 (от Павла Гаврилова и Максима Лесникова).
- **`fx707_v42.f3d`** — Версия проекта 4.2.
- **`Bottom.step`**, **`CanopyDef.step`** — Исходные CAD-модели нижней части и канопы.

### Сборники и детали на внешних ресурсах
- **[FX707S 3D Parts (Cults3D)](https://cults3d.com/en/3d-model/gadget/fx707s-3d-parts)** — Основной сборник деталей от автора (Максим Лесников).
- **[Детали для "Бомжелета" (Thingiverse)](https://www.thingiverse.com/thing:7035809)** — Оптимизированный набор для бюджетной сборки (woodlemax).
- **[Магнитный коннектор крыла (Cults3D)](https://cults3d.com/ru/3d-model/igra/fx707s-albatross-magnetic-connector-for-wing)** — Для быстрой разборки.
- **[Канопа без камеры (Thingiverse)](https://www.thingiverse.com/thing:7093037)** — Заглушка для тех, кому не нужен FPV.
- **[Мотор-маунт FX707 (Thingiverse)](https://www.thingiverse.com/thing:4665466)** — Ранний вариант крепления двигателя.
- **[Защелки для канопы (Thingiverse)](https://www.thingiverse.com/thing:5381289)** — Альтернативные фиксаторы фонаря.
- **[JR9 Connector Mount (Thingiverse)](https://www.thingiverse.com/thing:6287206)** — Крепление разъемов.
- **[Спиннер и адаптер (Thingiverse)](https://www.thingiverse.com/thing:6754739)** — Элементы носовой части.
- **[Крепление Matek/Rush (Thingiverse)](https://www.thingiverse.com/thing:6535469)** — Полка под электронику.
- **[Держатель антенны (Thingiverse)](https://www.thingiverse.com/thing:6914499)** — Оптимизирован под DJI O3/O4.
- **[Защита мотора (Thingiverse)](https://www.thingiverse.com/thing:5478524)** — Кожух для защиты проводки.
- **[Проект скрытого мотора (Thingiverse)](https://www.thingiverse.com/thing:4942833)** — Для эстетичных сборок без торчащего двигателя.

### Детали для 3D печати (STL/STEP) из папки `files/`
- **Мотормаунты:**
    - `motor_mount_707.step` / `.stl` / `.stp` — Универсальный вариант.
    - `motor_mount_fx7071.stl` — Для EPP версии.
    - `motor_mount_wing.stl` — Маунт на крыло.
    - `Motor_mount_step.zip` — Архив с вариантами маунтов.
    - `motor_mount_screw.stl` — Шаблон под винты крепления.
- **Канопы (фонари):**
    - `canopy.step` / `.stl` — Стандартная.
    - `Canopy_HD_pro.step` / `.stl` — Под HD системы.
    - `Canopy_VTX_o4lite.stl` — Под DJI O4 Lite.
    - `Canopy_VTX_vista.stl` — Под Caddx Vista.
    - `Canopy_VTX_o4_lite_step.step` — Исходник под O4 Lite.
- **Коннекторы и разъемы:**
    - `jx9.stl` — Крепление популярного разъема JX9 для крыльев (рекомендуется для быстрой сборки).
    - `cron_JR9.zip` / `cron_JR9_1.STL` — Система крепления разъемов JR9.
    - `pin_1.stl`, `pin_2.stl`, `pin_3.stl` — Фиксаторы и направляющие.
- **Крепления и электроника:**
    - `VTX_mount_HD_pro.stl`, `vtx_mount_vista.stl` — Держатели видеопередатчиков.
    - `FX707s_Wing_Joiner v6.stl` — Соединитель крыла.
    - `air intake fx707s.stl` — Воздухозаборник.
    - `hook_lock.stl` — Защелка канопы.
    - `Shaiba_all.stl` / `.stp` — Набор шайб и проставок.
    - `крепление киля.STL`, `сухарь киля.STL`, `FX707s-kill.stp` — Элементы хвоста.
    - `bottom_template.stl` — Шаблон для вырезания отверстий в пене.

### Маяки и безопасность
- **`Tigromuh.zip`** / **`Tigromuh bom.xlsx`** — Проект поискового маяка "Тигромух".

---

## 🛠️ Комплектующие (Build Log)

### Базовый набор (AliExpress)
*Из закрепленного сообщения Georgy Levchenko:*
- **Тушка:** [FX707S Albatross](https://aliexpress.ru/item/1005004097165946.html)
- **Кабанчики:** [Нейлоновые 13x18 мм](https://aliexpress.ru/item/33024886883.html)
- **Тяги:** [Стальные прутки с наконечниками](https://aliexpress.ru/item/1005003303667659.html)
- **Петли:** [Пластиковые 20x36 мм](https://aliexpress.ru/item/4000785269166.html) (опционально)
- **Карбоновые усилители:** [Прутки и трубки](https://aliexpress.ru/item/32871742258.html)
- **Сервоприводы:** [JX PDI-1109MG](https://aliexpress.ru/item/4000623621491.html) или [EMAX ES08MDII](https://aliexpress.ru/item/4000963683319.html)
- **Двигатели:** [Emax ECO II 2306](https://aliexpress.ru/item/1005001878668731.html)
- **Аккумулятор:** [Li-ion 21700 (2S сборка)](https://aliexpress.ru/item/1005003470627430.html) — рекомендуется как оптимальный вариант.
- **Винты:** [6040 двухлопастные](https://aliexpress.ru/item/1005003642431318.html)
- **Полетный контроллер:** [Matek F411-WTE/WSE](https://aliexpress.ru/item/1005004150639529.html)
- **ESC:** [35A-45A BLHeli_S](https://aliexpress.ru/item/1005003634558551.html)

### Продвинутые варианты
- **Моторы:** Spark 2006 1850KV (для 4S).
- **Пропеллеры:** GF 5125 (трехлопастные).
- **Аккумуляторы:** 4S Li-ion 18650 (Molicel P50B 5000mAh или VTC6).
- **Материалы:** Карбоновая трубка 6мм (100см) и 5мм (40см).

---

## 💡 Советы и настройки (Tips & Tricks)

- **Ламинация:** Обтяжка пенопластового крыла пленкой 60-75 мкм значительно убирает флаттер.
- **Центровка (CG):** Настройка центровки критична для стабильности, ориентируйтесь на метки в CAD или инструкции.
- **Охлаждение:** Обязательно используйте воздухозаборники при установке DJI O3/O4 внутри канопы.

---

## 🔗 Полезные ссылки
- **Telegram-канал проекта:** [t.me/FX707S](https://t.me/+Pd2Y2j9-8x9hZWVi)
- **Канал FireBird (следующая итерация):** [t.me/FireBirdFuns](https://t.me/FireBirdFuns)
- **Где купить тушку:** [AliExpress (EPP версия)](https://aliexpress.ru/item/1005004097165946.html)
- **Поддержка автора (донат):** [CloudTips](https://pay.cloudtips.ru/p/8f8f7be5)

<div align="center">

<img src="../app/icons/icon.svg" width="72" alt="">

# Databricks Trainer

Уроки, вопросы интервью и локальный RAG-агент для тех, кто готовится к интервью или сертификации по Databricks.

[![CI](https://github.com/aglivin/databricks-trainer/actions/workflows/ci.yml/badge.svg)](https://github.com/aglivin/databricks-trainer/actions/workflows/ci.yml)
[![Лицензия: MIT](https://img.shields.io/badge/licence-MIT-2f6ca8)](../LICENSE)
![Приложение без зависимостей](https://img.shields.io/badge/app-no%20dependencies-d9642c)
![Уроки: RU, EN, DE](https://img.shields.io/badge/lessons-RU%20%7C%20EN%20%7C%20DE-645c4f)

### [Открыть тренажёр →](https://aglivin.github.io/databricks-trainer/)

Бесплатно, без регистрации, работает на телефоне и без сети.

[Быстрый старт](#быстрый-старт) · [Что внутри](#что-внутри) · [Архитектура](#архитектура) · [RAG-агент](#как-отвечает-агент) · [Карта репозитория](#карта-репозитория) · [Хостинг](#где-работает-и-сколько-стоит) · [English version](../README.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/lesson-dark-ru.webp">
  <img src="img/lesson-light-ru.webp" width="920" alt="Шаг урока: схема ограничения CHECK в Delta, код, вход, выход и главная мысль">
</picture>

</div>

## Что внутри

| Раздел | Сколько | Что вы получаете |
|---|---:|---|
| Уроки | 69 | Анимированная схема, примеры с входом, кодом и выходом, затем ловушки |
| Вопросы интервью | 82 | Ответ вслух, объяснение, ловушки, следующие вопросы и источники, 17 блоков |
| Этапы интервью | 8 | Что проверяет каждый этап, сильные и слабые признаки, план на 14 дней |
| Вопросы для практики | 460 | 364 вопроса в стиле экзамена и 96 проверок к урокам. У каждого варианта своё объяснение |
| Банк вопросов | 1317 | Вопросы с вариантами к шести сертификатам. Из него же собирается пробный экзамен на время |
| Архитектуры | 7 | Одна система в четырёх размерах: что нужно, что пока не нужно, что заставляет расти |
| Сертификаты | 8 | Разделы экзаменов с весами и ссылками на уроки |
| RAG-агент | 3 режима | Вопрос с источниками, пробное интервью, повтор слабых ответов |

Уроки, вопросы интервью, архитектуры и проверки к урокам есть на русском, английском и немецком. 364 вопроса в стиле экзамена на русском. Банк на английском, разборы на русском и английском.

<table>
<tr>
<td width="50%">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/interview-dark-ru.webp">
  <img src="img/interview-light-ru.webp" alt="Вопрос интервью с открытым ответом">
</picture>
<p align="center"><b>Вопрос интервью.</b> Ответьте вслух, потом сравните.</p>
</td>
<td width="50%">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/blueprint-dark-ru.webp">
  <img src="img/blueprint-light-ru.webp" alt="Архитектура CDC на этапе 500 таблиц">
</picture>
<p align="center"><b>Архитектура.</b> Двигайте шкалу от 10 до 1000+ таблиц.</p>
</td>
</tr>
</table>

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/phone-lesson-dark-ru.webp">
  <img src="img/phone-lesson-light-ru.webp" width="260" alt="Урок на телефоне">
</picture>
&nbsp;&nbsp;&nbsp;
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/phone-interview-dark-ru.webp">
  <img src="img/phone-interview-light-ru.webp" width="260" alt="Ответ на вопрос интервью на телефоне">
</picture>
</p>
<p align="center">Дизайн начинается с телефона, ширина 390 px.</p>

## Быстрый старт

**Без установки:** откройте [aglivin.github.io/databricks-trainer](https://aglivin.github.io/databricks-trainer/). На телефоне добавьте страницу на экран «Домой»: после первого открытия она работает и без сети.

**На компьютере** приложению нужен только Python 3 для локального сервера.

```sh
git clone https://github.com/aglivin/databricks-trainer.git
cd databricks-trainer
python3 tools/serve.py
```

Откройте http://127.0.0.1:8123. На Mac можно дважды щёлкнуть `start.command` или один раз запустить `tools/make_desktop_apps.sh`: на рабочем столе появятся два значка, тренажёр и тренер для интервью. Прогресс хранится в браузере. У сайта и у локальной копии он свой, перенести его можно через экспорт и импорт в настройках.

**Базе знаний** нужны [uv](https://docs.astral.sh/uv/) и Node.js. Первая сборка скачивает модель для векторов. Потом сборка и поиск работают на вашем компьютере.

```sh
uv run kb build
uv run kb search "почему MERGE медленный"
```

**Агенту** нужен ещё [Claude Code](https://code.claude.com/docs) с вашим входом. API-ключ он не просит.

```sh
uv run kb ask "Когда брать liquid clustering вместо партиций?"
uv run kb coach mock
```

## Архитектура

[![Анимированная схема архитектуры: источники, сборка, SQLite, поиск, MCP-сервер, агент и приложение](diagrams/architecture.svg)](https://raw.githubusercontent.com/aglivin/databricks-trainer/main/docs/diagrams/architecture.svg)

Щёлкните схему, она откроется целиком. Потом щёлкните блок, откроется его код. Приложение и агент читают одни и те же файлы. Подробнее: [architecture.md](architecture.md) (на английском).

## Как отвечает агент

[![Анимированная схема: вопрос, поиск по смыслу, фрагменты, ответ с источниками, оценка](diagrams/rag.svg)](https://raw.githubusercontent.com/aglivin/databricks-trainer/main/docs/diagrams/rag.svg)

Агент сначала ищет и отвечает только по найденным фрагментам. У каждого фрагмента есть уровень доверия, в ответе названы источники. Если в базе ничего нет, агент так и говорит.

> **Пример.** Он показывает форму ответа. Текст сокращён из вопроса этого репозитория, это не запись сессии.
>
> **Вы:** MERGE стал медленным, таблица выросла до 2 TB. Как ускоришь?
>
> **Агент:** MERGE ищет совпадения и пишет изменения. Сначала проверьте, что из них медленно. Если поиск, добавьте в условие фильтр и кластеризуйте таблицу по ключу. Если запись, проверьте deletion vectors. Фильтр по дате верен, только если старые записи не меняются: иначе MERGE вставит дубль.
>
> **Источники (verified):** [MERGE](https://docs.databricks.com/aws/en/delta/merge) · [Deletion vectors](https://docs.databricks.com/aws/en/tables/features/deletion-vectors) · [Liquid clustering](https://docs.databricks.com/aws/en/tables/clustering)

| Режим | Команда | Что происходит |
|---|---|---|
| Ask | `uv run kb coach ask` | Вы спрашиваете, агент отвечает с источниками |
| Mock | `uv run kb coach mock` | Один вопрос за раз. Вы отвечаете, агент называет верное, пропущенное и ошибки |
| Drill | `uv run kb coach drill` | То же самое, но сначала вопросы со слабой оценкой |

Можно добавить свои заметки, PDF и транскрипты. Они остаются в файлах вне git и в вашей локальной базе. Когда вы работаете с агентом, найденные фрагменты уходят в Claude: [что покидает компьютер](agent.md#privacy).

## От документации до вопроса

[![Анимированная схема: документация, черновик, проверка фактов, правки, импорт, приложение и база](diagrams/content.svg)](https://raw.githubusercontent.com/aglivin/databricks-trainer/main/docs/diagrams/content.svg)

## Качество содержания

Большая часть содержания сверена с официальной документацией Databricks. Таблица показывает, что не сверено. Независимый эксперт содержание не проверял.

| Содержание | Что проверено | Результат |
|---|---|---|
| 82 вопроса интервью | Прочитаны все, рискованные утверждения сверены с официальными страницами | Исправлено 13, [список](../research/interview-corrections.md) |
| 246 вопросов в стиле экзамена | Сверены с документацией | Исправлено 21, у четырёх был неверный ключ, [список](../research/question-corrections.md) |
| 59 вопросов из research | У каждого есть ссылка на официальную страницу | [Импорт](../tools/import_questions.py) не пропускает вопрос без неё |
| Уроки | Утверждения сверены с документацией | 21 правка в 11 уроках, [список](../research/lesson-corrections.json) |
| Банк, 1317 вопросов | **868 ответов не перепроверены** (наборы q1, q3, q4, q5) | В базе знаний у них метка `unverified`; в двух других наборах исправлено 85 вопросов |
| 59 базовых вопросов, 13 глав теории | **Записи о проверке нет** | В базе знаний у них метка `unverified`; сверьте с документацией сами |
| Примеры кода | **Не запускались в Databricks** | Проверьте перед использованием |

Databricks часто меняется, проверка сделана в декабре 2026. Нашли ошибку? [Сообщите](https://github.com/aglivin/databricks-trainer/issues/new/choose) и дайте ссылку на документацию.

## Карта репозитория

[![Анимированная карта репозитория: приложение, база знаний с агентом, проверки и связи между папками](diagrams/repository.svg)](https://raw.githubusercontent.com/aglivin/databricks-trainer/main/docs/diagrams/repository.svg)

В одном репозитории два продукта. Тренажёр работает сам по себе. База знаний читает содержание тренажёра и ваши файлы. Откройте карту целиком и щёлкните папку.

| Папка | Что внутри |
|---|---|
| [app/](../app) | Тренажёр: HTML, CSS, JavaScript, все уроки и вопросы |
| [kb/](../kb) | База знаний: загрузка, векторы, поиск, MCP-сервер, запуск агента |
| [my/](../my) | Ваши истории. В git попадают только инструкция и пример |
| [research/](../research) | Отчёты, проверенные вопросы, списки исправлений |
| [eval/](../eval) | Вопросы для проверки качества поиска |
| [tools/](../tools) | Локальный сервер, проверки, импорт и экспорт |
| [tests/](../tests) | Тесты базы, документации и схем |
| [docs/](.) | Документы, схемы, скриншоты |
| [.github/](../.github) | Проверка каждого изменения и публикация сайта |

| Я хочу | С чего начать |
|---|---|
| готовиться к интервью | [Сайт](https://aglivin.github.io/databricks-trainer/), раздел «Интервью» |
| тренироваться с агентом | [Быстрый старт](#быстрый-старт), затем `uv run kb coach mock` |
| исправить ответ | [Сообщить об ошибке](https://github.com/aglivin/databricks-trainer/issues/new/choose) |
| добавить урок или вопрос | [Content guide](content-guide.md) |

## Где работает и сколько стоит

[![Анимированная схема хостинга: GitHub публикует папку app, браузер запускает приложение, агент остаётся на компьютере](diagrams/hosting.svg)](https://raw.githubusercontent.com/aglivin/databricks-trainer/main/docs/diagrams/hosting.svg)

| Часть | Где работает | Цена |
|---|---|---|
| Сайт | GitHub Pages, готовые файлы, около 3,5 МБ | Бесплатно для открытого репозитория |
| Приложение и прогресс | Ваш браузер, прогресс не уходит на сервер | Бесплатно |
| База знаний | Ваш компьютер, один файл SQLite | Бесплатно |
| Агент | Ваш компьютер и Claude | Расходует лимит вашего аккаунта Claude |

Каждое слияние с изменениями в `app/` публикует сайт заново. Лимиты, приватность и своя копия сайта: [hosting.md](hosting.md) (на английском).

## Документы

Документы на английском.

| Документ | О чём |
|---|---|
| [Architecture](architecture.md) | Части проекта и почему они простые |
| [Knowledge base](knowledge-base.md) | Схема, источники, уровни доверия, поиск и его качество |
| [Agent](agent.md) | Режимы, инструменты, правила, приватность |
| [Hosting](hosting.md) | Что где работает, установка на телефон, своя копия сайта |
| [Content guide](content-guide.md) | Как добавить урок или вопрос |
| [Runbook](runbook.md) | Как решить проблему |
| [Limits](limits.md) | Чего проект не делает |
| [Contributing](../CONTRIBUTING.md) | Как помочь |

## Лицензия

Проект под [лицензией MIT](../LICENSE). Две части написали другие авторы, у них своя лицензия:

- `app/q0.js` – `app/q5.js`: на основе [databricks-certification-study-guide](https://github.com/kengio/databricks-certification-study-guide) (MIT), см. [LICENSE-kengio-questions.txt](../LICENSE-kengio-questions.txt). Часть вопросов исправлена или убрана, добавлены разборы на русском.
- JetBrains Mono в `app/css/fonts`: [SIL Open Font License](../app/css/fonts/OFL.txt).

Это независимый проект. Databricks его не поддерживает и не одобряет. Названия продуктов являются товарными знаками их владельцев. Это вопросы для практики, а не вопросы настоящего экзамена. Чужих текстов, например транскриптов и PDF, в репозитории нет. Стиль вдохновлён [designed-to-scale](https://designed-to-scale.vercel.app), код и тексты оттуда не взяты.

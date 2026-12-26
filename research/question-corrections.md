# Правки в вопросах

Проверено 246 вопросов: EXAM 48, GENAI 42, PRO 52, HARD 104. Исправлено 13. Тексты вопросов не менялись, ключи прогресса прежние.

| Вопрос | Что было неверно | Правка | Источник |
|---|---|---|---|
| EXAM: Пользователь с фильтром по стране увидел чужие строки | **Неверный ключ.** READ FILES не обходит row filter: для пути external-таблицы действуют права самой таблицы, managed-таблицу по пути не читают | Верный вариант теперь прямой IAM-доступ к bucket мимо Databricks | https://docs.databricks.com/aws/en/volumes/paths и https://docs.databricks.com/aws/en/data-governance/unity-catalog/best-practices |
| HARD: На таблице стоит row filter. Аналитик видит только AT | **Неверный ключ.** Та же ошибка с READ FILES | Верный вариант и разбор переписаны на IAM-доступ к bucket | те же страницы; https://docs.databricks.com/aws/en/data-governance/unity-catalog/filters-and-masks |
| EXAM: LSN из PostgreSQL хранится строкой вида A/9 и A/10 | **Неверный ключ.** Одинаковой общей длины мало: 10/A и A/10 сортируются неверно | Условие: обе части дополнены нулями | https://www.postgresql.org/docs/current/datatype-pg-lsn.html (две hex-части до 8 знаков; вывод о сортировке мой) |
| PRO: Одна задача join идёт 40 минут, 199 задач по 20 секунд | Условие на ключ 0 внутри ON у LEFT JOIN не убирает skew | Вариант: отделить строки с ключом 0 до join | research/lesson-corrections.json, урок joins |
| HARD: Окно 12:00–12:05, watermark 10 минут, режим append | «Позже 12:15» неточно: окно закрывается, когда watermark равен концу окна | «12:15 или позже» | логика Spark, отдельной страницы с этой границей нет |
| HARD: foreachBatch делает MERGE по order_id | Два события одного ключа не всегда дают ошибку: без строки в цели MERGE вставит обе | «Упадёт или вставит дубль» | https://docs.databricks.com/aws/en/sql/language-manual/delta-merge-into |
| HARD: Документы лежат в Delta и меняются каждый день | Change Data Feed назван обязательным | Row tracking (советуют для новых индексов) или Change Data Feed | https://docs.databricks.com/aws/en/ai-search/create-ai-search |
| HARD: Change Data Feed включили сегодня | Не учтён автоматический CDF в Runtime 19 | Добавлен в разбор вместе с условием row tracking | https://docs.databricks.com/aws/en/tables/features/change-data-feed |
| HARD: Как перевести партиционированную managed-таблицу | Не указана версия Runtime | Добавлено: Runtime 18.1 или новее | https://docs.databricks.com/aws/en/tables/clustering |
| PRO: Таблица обогащает заказы курсом валют | «MV всегда равен запросу на текущих данных» | Результат обновляет каждый refresh | https://docs.databricks.com/aws/en/ldp/incremental-refresh |
| PRO: Materialized view каждый раз пересчитывается полностью | EXPLAIN проверяет только пригодность запроса, а не выбор cost model | Добавлено событие planning_information | https://docs.databricks.com/aws/en/ldp/incremental-refresh |
| EXAM: В плане запроса есть узел BatchEvalPython | С Runtime 19 обычный Python UDF по умолчанию идёт через Arrow | Дополнено объяснение | https://docs.databricks.com/aws/en/release-notes/runtime/19 |
| EXAM: Команда хочет запретить значения вроде pii = yes | В CREATE GOVERNED TAG значения без кавычек, это ошибка синтаксиса | Значения в кавычках | https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-ddl-create-governed-tag |

## Не подтверждено страницей документации
- HARD, фильтр по url: 32 символа это значение по умолчанию из Delta Lake. Страница Databricks говорит только, что длинные строки обрезаются.
- PRO, перенос из hive_metastore: SYNC, DEEP CLONE и повторная выдача прав проверены по знаниям, не по странице.
- PRO, правка job в интерфейсе: фразу «обратной синхронизации нет» страница о bundles прямо не подтверждает.

## Та же ошибка в уроке
`app/lessons.js`, строка 415, и переводы `app/i18n/lessons.en.js`, `lessons.de.js`: «READ FILES на папку: файлы читаются мимо таблицы». Я эти файлы не менял.

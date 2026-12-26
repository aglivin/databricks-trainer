# Правки в ответах для интервью

Прочитаны все 82 вопроса. Рискованные утверждения сверены с официальными страницами 26.12.2026. Исправлено 13 вопросов, каждый в ru/en/de (кроме двух правок только в ru).

| Вопрос | Было | Правка | Источник |
|---|---|---|---|
| d-dr | Managed DR подан как готовый ответ, без ограничений | Доступ по заявке. Не копирует streaming tables, materialized views, pipelines, модели. Row filters, masks и ABAC в Private Preview. External tables: только метаданные | https://docs.databricks.com/aws/en/admin/managed-disaster-recovery |
| audit-who | Запрос искал `full_name_arg`: это запросы метаданных, а не чтения | Событие `generateTemporaryTableCredential` и поле `table_full_name` | https://docs.databricks.com/aws/en/admin/account-settings/audit-logs |
| audit-who | «365 дней и ещё 30»; дольше только своей копией | 395 дней бесплатно, срок настраивается до 3650 дней | https://docs.databricks.com/aws/en/admin/system-tables/ |
| merge-slow | Фильтр по дате «молча теряет» поздние исправления | MERGE вставляет дубль старой строки. Проверено в duckdb | https://docs.databricks.com/aws/en/sql/language-manual/delta-merge-into |
| exactly-once | Код: `orderBy` + `dropDuplicates`, последняя строка не гарантирована | `row_number()` по `event_ts` | https://docs.databricks.com/aws/en/sql/language-manual/functions/row_number |
| exactly-once | Append в `foreachBatch` всегда даёт дубли | Без защиты. Есть `txnAppId` и `txnVersion` | https://docs.databricks.com/aws/en/structured-streaming/foreach |
| storage-access | `READ FILES` отключает фильтры строк | На пути external table действуют права таблицы. Открыты только файлы вне таблиц | https://docs.databricks.com/aws/en/volumes/paths |
| mig-sql-code | Genie Migrate ведёт все четыре шага | Перенос данных делает Lakeflow Connect. Проверка: Beta, не для всех источников | https://docs.databricks.com/aws/en/migration/genie-migrate |
| delta-log | Запрет time travel за сроком хранения только с DBR 18 | Для managed tables уже с DBR 12.2 LTS | https://docs.databricks.com/aws/en/tables/history |
| udf | Данные идут «строка за строкой» | С DBR 19 обычный UDF по умолчанию передаёт данные через Arrow, но вызывается на каждую строку | https://docs.databricks.com/aws/en/release-notes/runtime/19 |
| ml-lifecycle | Откат модели: только alias | Верно для batch. Serving endpoint переключают отдельно | https://docs.databricks.com/aws/en/machine-learning/mlops/mlops-workflow |
| d-fraud | Lakebase sink в real-time mode без условий | DBR 18 LTS+ в Structured Streaming. В списке sinks для Lakeflow pipelines его нет | https://docs.databricks.com/aws/en/structured-streaming/real-time/reference и https://docs.databricks.com/aws/en/ldp/real-time |
| layout | Статистика только по первым 32 колонкам | На managed tables predictive optimization добавляет колонки | https://docs.databricks.com/aws/en/tables/data-skipping |
| managed-external (ru) | Managed tables всегда в хранилище клиента | «Могут лежать»: есть default storage. en и de уже были верны | https://docs.databricks.com/aws/en/getting-started/high-level-architecture |
| autoloader-copy (ru) | Опечатка «её» о файле | «его» | без источника |

## Не подтверждено до конца

- d-dr: число для RPO у managed DR на странице не указано.
- sql-sessions: граница ровно 30 минут у `session_window` в документации не описана, в тексте о ней ничего не утверждаем.
- PySpark-код прочитан, но не запущен: Spark локально не установлен.
- c-vague: ссылка на официальный PDF о порядке презентации не проверена.
- Числа в архитектурных кейсах, например «половина таблиц не нужна», это опыт, а не факт из документации.

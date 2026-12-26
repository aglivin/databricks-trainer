window.MORE_LESSONS = (window.MORE_LESSONS || []).concat([
{id:"mlstart",w:"0-1 1-2h 2-3g",
ru:{g:"ML",t:"ML: от данных до первой модели",s:"log 0 0 n таблица;srv 1 0 h подготовка;gate 2 0 h метрика;file 2 1 g модель",
f:["Порядок: цель и метрика → изучить данные → признаки → обучение → оценка → registry",
"Databricks Runtime ML уже содержит популярные ML-библиотеки и MLflow",
"AutoML пробует несколько алгоритмов и отдаёт код каждого trial. С Runtime 18.0 ML он не входит в библиотеки",
"Всё, что учится на данных (среднее, медиана, индексы), считают только на train"],
e:[["Выброс и пропуск",
`price
10
12
13
14
200
null`,
`q1, q3 = df.approxQuantile("price", [0.25, 0.75], 0.0)
iqr = q3 - q1
ok = (F.col("price").isNull()
      | F.col("price").between(q1 - 1.5*iqr,
                              q3 + 1.5*iqr))
Imputer(strategy="median", inputCol="price",
        outputCol="price_f").fit(df.where(ok))`,
`q1 = 12, q3 = 14, границы 9..17
200 выброшено, null заменён на 12
среднее до чистки 49.8: один выброс
сдвигает его, а медиану почти нет`],
["Accuracy обманывает",
`1000 платежей, 10 мошеннических
модель 1: всегда «честный»
модель 2: TP 8, FN 2, FP 12, TN 978`,
`tp, fn, fp, tn = 8, 2, 12, 978
accuracy  = (tp + tn) / 1000
precision = tp / (tp + fp)
recall    = tp / (tp + fn)
f1 = 2*precision*recall / (precision + recall)`,
`          модель 1  модель 2
accuracy  0.990     0.986
precision -         0.40
recall    0.00      0.80
F1        0.00      0.53
по accuracy победила бесполезная модель`],
["AutoML как baseline",
`Runtime 17.3 LTS ML, Dedicated
train_df: 95% класс 0, 5% класс 1`,
`from databricks import automl
s = automl.classify(train_df, target_col="churn",
      primary_metric="f1", timeout_minutes=30)

m = mlflow.pyfunc.load_model(s.best_trial.model_path)
m.predict(test_pdf.drop("churn", axis=1))`,
`split 60/20/20, стратифицированный
баланс классов меняется только в train
каждый trial это run в MLflow
лучший trial: готовый notebook с кодом
дальше вы улучшаете код сами`]],
z:["Модель учили на log(price): верните предсказание через exp до расчёта RMSE",
"One-hot для колонки с тысячами значений даёт огромный разреженный вектор. Деревьям хватает индексов",
"AutoML обучает каждую модель на одном worker и берёт выборку, если данные не помещаются",
"SHAP показывает вклад признаков в прогноз. В notebook AutoML он выключен: поставьте <code>shap_enabled = True</code>"]},
en:{g:"ML",t:"ML: from data to the first model",s:"log 0 0 n table;srv 1 0 h preparation;gate 2 0 h metric;file 2 1 g model",
f:["Order: goal and metric → explore data → features → training → evaluation → registry",
"Databricks Runtime ML already includes popular ML libraries and MLflow",
"AutoML tries several algorithms and gives you the code of each trial. From Runtime 18.0 ML it is not built in",
"Anything learned from data (mean, median, indexes) is fitted on train only"],
e:[["An outlier and a gap",
`price
10
12
13
14
200
null`,
`q1, q3 = df.approxQuantile("price", [0.25, 0.75], 0.0)
iqr = q3 - q1
ok = (F.col("price").isNull()
      | F.col("price").between(q1 - 1.5*iqr,
                              q3 + 1.5*iqr))
Imputer(strategy="median", inputCol="price",
        outputCol="price_f").fit(df.where(ok))`,
`q1 = 12, q3 = 14, limits 9..17
200 is removed, null becomes 12
mean before cleaning is 49.8: one outlier
moves it, the median hardly changes`],
["Accuracy misleads",
`1000 payments, 10 are fraud
model 1: always "honest"
model 2: TP 8, FN 2, FP 12, TN 978`,
`tp, fn, fp, tn = 8, 2, 12, 978
accuracy  = (tp + tn) / 1000
precision = tp / (tp + fp)
recall    = tp / (tp + fn)
f1 = 2*precision*recall / (precision + recall)`,
`          model 1   model 2
accuracy  0.990     0.986
precision -         0.40
recall    0.00      0.80
F1        0.00      0.53
by accuracy the useless model wins`],
["AutoML as a baseline",
`Runtime 17.3 LTS ML, Dedicated
train_df: 95% class 0, 5% class 1`,
`from databricks import automl
s = automl.classify(train_df, target_col="churn",
      primary_metric="f1", timeout_minutes=30)

m = mlflow.pyfunc.load_model(s.best_trial.model_path)
m.predict(test_pdf.drop("churn", axis=1))`,
`split 60/20/20, stratified
class balance changes in train only
every trial is an MLflow run
best trial: a ready notebook with code
from there you improve the code yourself`]],
z:["The model was trained on log(price): apply exp to predictions before computing RMSE",
"One-hot on a column with thousands of values gives a huge sparse vector. Trees can use indexes",
"AutoML trains each model on one worker and samples the data if it does not fit",
"SHAP shows how features contribute to a prediction. In AutoML notebooks it is off: set <code>shap_enabled = True</code>"]},
de:{g:"ML",t:"ML: von den Daten zum ersten Modell",s:"log 0 0 n Tabelle;srv 1 0 h Vorbereitung;gate 2 0 h Metrik;file 2 1 g Modell",
f:["Reihenfolge: Ziel und Metrik → Daten erkunden → Features → Training → Bewertung → Registry",
"Databricks Runtime ML enthält bereits gängige ML-Libraries und MLflow",
"AutoML testet mehrere Algorithmen und liefert den Code jedes Trials. Ab Runtime 18.0 ML ist es nicht mehr eingebaut",
"Alles, was aus Daten gelernt wird (Mittelwert, Median, Indizes), kommt nur aus train"],
e:[["Ausreißer und Lücke",
`price
10
12
13
14
200
null`,
`q1, q3 = df.approxQuantile("price", [0.25, 0.75], 0.0)
iqr = q3 - q1
ok = (F.col("price").isNull()
      | F.col("price").between(q1 - 1.5*iqr,
                              q3 + 1.5*iqr))
Imputer(strategy="median", inputCol="price",
        outputCol="price_f").fit(df.where(ok))`,
`q1 = 12, q3 = 14, Grenzen 9..17
200 entfernt, null wird zu 12
Mittelwert vorher 49.8: ein Ausreißer
verschiebt ihn, den Median kaum`],
["Accuracy täuscht",
`1000 Zahlungen, 10 sind Betrug
Modell 1: immer „ehrlich“
Modell 2: TP 8, FN 2, FP 12, TN 978`,
`tp, fn, fp, tn = 8, 2, 12, 978
accuracy  = (tp + tn) / 1000
precision = tp / (tp + fp)
recall    = tp / (tp + fn)
f1 = 2*precision*recall / (precision + recall)`,
`          Modell 1  Modell 2
accuracy  0.990     0.986
precision -         0.40
recall    0.00      0.80
F1        0.00      0.53
nach Accuracy gewinnt das nutzlose Modell`],
["AutoML als Baseline",
`Runtime 17.3 LTS ML, Dedicated
train_df: 95% Klasse 0, 5% Klasse 1`,
`from databricks import automl
s = automl.classify(train_df, target_col="churn",
      primary_metric="f1", timeout_minutes=30)

m = mlflow.pyfunc.load_model(s.best_trial.model_path)
m.predict(test_pdf.drop("churn", axis=1))`,
`Split 60/20/20, stratifiziert
Klassenbalance ändert sich nur in train
jeder Trial ist ein MLflow Run
bester Trial: fertiges Notebook mit Code
ab da verbessern Sie den Code selbst`]],
z:["Das Modell lernte log(price): vor dem RMSE die Vorhersagen mit exp zurückrechnen",
"One-Hot auf einer Spalte mit Tausenden Werten ergibt einen riesigen dünnen Vektor. Bäumen genügen Indizes",
"AutoML trainiert jedes Modell auf einem Worker und zieht eine Stichprobe, wenn die Daten nicht passen",
"SHAP zeigt den Beitrag der Features zur Vorhersage. Im AutoML-Notebook ist es aus: <code>shap_enabled = True</code> setzen"]},
quiz:[{topic:"ML Associate",level:2,q:{ru:"Grid search: 3 значения depth, 4 значения learning rate, 5 folds. Сколько моделей обучит CrossValidator в Spark ML?",en:"Grid search: 3 values of depth, 4 learning rates, 5 folds. How many models does CrossValidator in Spark ML train?",de:"Grid Search: 3 Werte für depth, 4 Learning Rates, 5 Folds. Wie viele Modelle trainiert CrossValidator in Spark ML?"},code:null,options:[
{t:{ru:"12 моделей, по одной на набор параметров",en:"12 models, one per parameter set",de:"12 Modelle, eines pro Parametersatz"},ok:false,why:{ru:"Каждый набор обучают на каждом fold.",en:"Every set is trained on every fold.",de:"Jeder Satz wird auf jedem Fold trainiert."}},
{t:{ru:"60 моделей: наборы, умноженные на folds",en:"60 models: sets multiplied by folds",de:"60 Modelle: Sätze mal Folds"},ok:false,why:{ru:"Забыт последний шаг: обучение лучшего набора на всех данных.",en:"The last step is missing: the best set is fitted on all data.",de:"Der letzte Schritt fehlt: der beste Satz wird auf allen Daten trainiert."}},
{t:{ru:"61 модель: 60 и финальная на всех данных",en:"61 models: 60 plus a final one on all data",de:"61 Modelle: 60 plus ein finales auf allen Daten"},ok:true,why:{ru:"3 · 4 · 5 = 60, затем refit лучшего набора.",en:"3 · 4 · 5 = 60, then a refit of the best set.",de:"3 · 4 · 5 = 60, dann ein Refit des besten Satzes."}},
{t:{ru:"35 моделей: сумма параметров, умноженная на folds",en:"35 models: summed values multiplied by folds",de:"35 Modelle: Summe der Werte mal Folds"},ok:false,why:{ru:"Сетка это произведение, а не сумма.",en:"A grid is a product, not a sum.",de:"Ein Grid ist ein Produkt, keine Summe."}}],
sum:{ru:"Наборы × folds + 1. Train-validation split дешевле: наборы × 1 + 1.",en:"Sets × folds + 1. A train-validation split is cheaper: sets × 1 + 1.",de:"Sätze × Folds + 1. Ein Train-Validation-Split ist billiger: Sätze × 1 + 1."}},
{topic:"ML Associate",level:2,q:{ru:"Медиану для пропусков посчитали по всей таблице и потом разделили её на train и test. Что верно?",en:"The median for missing values was computed on the whole table, then it was split into train and test. What is true?",de:"Der Median für Lücken wurde über die ganze Tabelle berechnet, danach folgte der Split in train und test. Was stimmt?"},code:null,options:[
{t:{ru:"Сведения о test попали в обучение модели",en:"Information about test reached the training",de:"Informationen über test gelangten ins Training"},ok:true,why:{ru:"Это утечка: медиана уже знает строки test.",en:"This is leakage: the median has already seen the test rows.",de:"Das ist Leakage: Der Median kennt die test-Zeilen schon."}},
{t:{ru:"Оценка на test может выйти слишком хорошей",en:"The test score can look better than it should",de:"Der Wert auf test kann zu gut ausfallen"},ok:true,why:{ru:"Test больше не независим от обучения.",en:"The test set is no longer independent of training.",de:"test ist nicht mehr unabhängig vom Training."}},
{t:{ru:"Ошибки нет, ведь target не использовали",en:"It is fine because the target was not used",de:"Kein Fehler, da das Target nicht benutzt wurde"},ok:false,why:{ru:"Утечка возможна и через признаки.",en:"Leakage also happens through features.",de:"Leakage entsteht auch über Features."}},
{t:{ru:"Исправление: Imputer внутри Pipeline, fit на train",en:"The fix: Imputer in a Pipeline, fitted on train",de:"Lösung: Imputer in der Pipeline, fit auf train"},ok:true,why:{ru:"Pipeline учит медиану на train и применяет её к test.",en:"The Pipeline learns the median on train and applies it to test.",de:"Die Pipeline lernt den Median auf train und wendet ihn auf test an."}}],
sum:{ru:"Сначала split, потом fit всех шагов подготовки.",en:"Split first, then fit every preparation step.",de:"Erst splitten, dann alle Vorbereitungsschritte fitten."}},
{topic:"ML Associate",level:3,q:{ru:"Пропустить больного намного дороже, чем позвать здорового на повторный тест. По какой метрике выбирать модель?",en:"Missing a sick patient costs far more than retesting a healthy one. Which metric should choose the model?",de:"Einen Kranken zu übersehen ist viel teurer als ein zweiter Test bei Gesunden. Welche Metrik entscheidet?"},code:null,options:[
{t:{ru:"Accuracy: доля верных ответов среди всех",en:"Accuracy: share of correct answers overall",de:"Accuracy: Anteil richtiger Antworten insgesamt"},ok:false,why:{ru:"При редкой болезни модель «все здоровы» получит высокий балл.",en:`With a rare disease the model "everyone is healthy" scores high.`,de:"Bei seltener Krankheit punktet auch „alle sind gesund“."}},
{t:{ru:"Precision: доля больных среди тревог",en:"Precision: share of sick among alarms",de:"Precision: Anteil Kranker unter den Alarmen"},ok:false,why:{ru:"Она наказывает лишние тревоги, а не пропуски.",en:"It punishes false alarms, not missed cases.",de:"Sie bestraft Fehlalarme, nicht übersehene Fälle."}},
{t:{ru:"Recall: доля найденных среди больных",en:"Recall: share of sick people found",de:"Recall: Anteil der gefundenen Kranken"},ok:true,why:{ru:"Каждый пропуск (FN) снижает recall.",en:"Every missed case (FN) lowers recall.",de:"Jeder übersehene Fall (FN) senkt den Recall."}},
{t:{ru:"R-squared: объяснённая доля разброса",en:"R-squared: explained share of variance",de:"R-squared: erklärter Anteil der Varianz"},ok:false,why:{ru:"Это метрика регрессии.",en:"This is a regression metric.",de:"Das ist eine Regressionsmetrik."}}],
sum:{ru:"Дорог FN: recall. Дорог FP: precision. Важны оба: F1.",en:"FN is expensive: recall. FP is expensive: precision. Both matter: F1.",de:"FN teuer: Recall. FP teuer: Precision. Beides wichtig: F1."}},
{topic:"ML Associate",level:2,q:{ru:"Команда обновила кластер до Runtime 18.0 ML, и <code>from databricks import automl</code> больше не работает. Почему?",en:"The team moved a cluster to Runtime 18.0 ML and <code>from databricks import automl</code> stopped working. Why?",de:"Das Team wechselte auf Runtime 18.0 ML, und <code>from databricks import automl</code> geht nicht mehr. Warum?"},code:null,options:[
{t:{ru:"AutoML больше не входит в этот runtime",en:"AutoML is no longer built into this runtime",de:"AutoML gehört nicht mehr zu dieser Runtime"},ok:true,why:{ru:"Начиная с 18.0 ML встроенной библиотеки нет.",en:"From 18.0 ML the built-in library is gone.",de:"Ab 18.0 ML fehlt die eingebaute Library."}},
{t:{ru:"AutoML теперь требует Standard access mode",en:"AutoML now requires Standard access mode",de:"AutoML verlangt jetzt Standard access mode"},ok:false,why:{ru:"Наоборот, Standard не поддерживается.",en:"The opposite: Standard is not supported.",de:"Im Gegenteil: Standard wird nicht unterstützt."}},
{t:{ru:"AutoML работает только с таблицами Iceberg",en:"AutoML works only with Iceberg tables",de:"AutoML arbeitet nur mit Iceberg-Tabellen"},ok:false,why:{ru:"Он принимает имя таблицы или DataFrame.",en:"It accepts a table name or a DataFrame.",de:"Es nimmt einen Tabellennamen oder DataFrame."}},
{t:{ru:"AutoML заменили на сервис Hyperopt в runtime",en:"AutoML was replaced by Hyperopt in the runtime",de:"AutoML wurde in der Runtime durch Hyperopt ersetzt"},ok:false,why:{ru:"Hyperopt тоже убрали: его нет после 16.4 LTS ML.",en:"Hyperopt is gone too: not included after 16.4 LTS ML.",de:"Hyperopt fehlt ebenfalls: nach 16.4 LTS ML nicht enthalten."}}],
sum:{ru:"Проверяйте release notes runtime. Для подбора параметров берите Optuna или Ray Tune.",en:"Check the runtime release notes. For tuning use Optuna or Ray Tune.",de:"Release Notes der Runtime prüfen. Fürs Tuning Optuna oder Ray Tune nehmen."}}],
sources:["https://docs.databricks.com/aws/en/machine-learning/concepts/ml-lifecycle",
"https://docs.databricks.com/aws/en/machine-learning/databricks-runtime-ml",
"https://docs.databricks.com/aws/en/machine-learning/automl/",
"https://docs.databricks.com/aws/en/machine-learning/automl/automl-api-reference",
"https://docs.databricks.com/aws/en/machine-learning/automl/classification-data-prep",
"https://docs.databricks.com/aws/en/machine-learning/automl/classification-train-api",
"https://docs.databricks.com/aws/en/machine-learning/automl-hyperparam-tuning/",
"https://docs.databricks.com/aws/en/pyspark/reference/classes/dataframe/approxQuantile",
"https://spark.apache.org/docs/latest/ml-tuning.html",
"https://spark.apache.org/docs/latest/ml-features.html",
"https://spark.apache.org/docs/latest/ml-pipeline.html",
"https://spark.apache.org/docs/latest/mllib-evaluation-metrics.html",
"https://spark.apache.org/docs/latest/api/python/reference/api/pyspark.ml.feature.Imputer.html"]},

{id:"mltrack",w:"0-1 1-2g 2-3h",
ru:{g:"ML",t:"MLflow: runs, модели и registry",s:"srv 0 0 n обучение;log 1 0 n runs;file 2 0 g версия 7;tag 2 1 h Champion",
f:["Experiment собирает runs. Run хранит параметры, метрики, теги и файлы",
"MLflow 3: модель это отдельный объект LoggedModel со своим <code>model_id</code>. Удаление run её не удаляет",
"Registry в Unity Catalog: имя <code>catalog.schema.model</code>, права, lineage, доступ из всех workspace метастора",
"Stages в Unity Catalog нет. Рабочую версию отмечает alias, например Champion"],
e:[["Записать run вручную",
`модель clf, X_test, y_test
график confusion.png`,
`mlflow.set_experiment("/Shared/churn")
with mlflow.start_run(run_name="rf_depth7"):
    mlflow.log_param("max_depth", 7)
    mlflow.log_metric("f1", 0.81)
    mlflow.log_artifact("confusion.png")
    mlflow.sklearn.log_model(clf, name="model",
        input_example=X_test.iloc[[0]])`,
`experiment /Shared/churn
  run rf_depth7: max_depth 7, f1 0.81
  файл confusion.png
  модель со signature из input_example
без signature версию в Unity Catalog не создать`],
["Лучший run в registry",
`run        f1
rf_depth3  0.74
rf_depth7  0.81
xgb        0.79`,
`best = mlflow.search_runs(
    experiment_names=["/Shared/churn"],
    order_by=["metrics.f1 DESC"],
    max_results=1).iloc[0]

mv = mlflow.register_model(
    f"runs:/{best.run_id}/model",
    "prod.ml.churn")

client = MlflowClient()
client.set_registered_model_alias(
    "prod.ml.churn", "Challenger", mv.version)`,
`prod.ml.churn версия 7, alias Challenger
источник: run rf_depth7
версия создана, но production её ещё не берёт`],
["Challenger становится Champion",
`Champion: версия 6, f1 0.78
Challenger: версия 7, f1 0.81
один и тот же test`,
`name = "prod.ml.churn"
f1 = {}
for a in ["Champion", "Challenger"]:
    m = mlflow.pyfunc.load_model(f"models:/{name}@{a}")
    f1[a] = f1_score(y_test, m.predict(X_test))

if f1["Challenger"] > f1["Champion"]:
    v = client.get_model_version_by_alias(
        name, "Challenger").version
    client.set_registered_model_alias(name, "Champion", v)
    client.set_model_version_tag(
        name, v, "validation_status", "approved")`,
`Champion -> версия 7
batch job с URI models:/prod.ml.churn@Champion
  возьмёт версию 7 при следующем запуске
код job не менялся
откат: вернуть alias на версию 6`]],
z:["Autologging на serverless сам не включается: вызовите <code>mlflow.autolog()</code>",
"Job из Git без <code>set_experiment</code> пишет во временный experiment, и его можно потерять",
"Каталог prod в имени модели не значит, что версия работает в production. Это показывает alias"]},
en:{g:"ML",t:"MLflow: runs, models and registry",s:"srv 0 0 n training;log 1 0 n runs;file 2 0 g version 7;tag 2 1 h Champion",
f:["An experiment groups runs. A run stores parameters, metrics, tags and files",
"MLflow 3: a model is its own LoggedModel object with a <code>model_id</code>. Deleting the run does not delete it",
"Registry in Unity Catalog: name <code>catalog.schema.model</code>, privileges, lineage, access from every workspace of the metastore",
"Unity Catalog has no stages. An alias such as Champion marks the live version"],
e:[["Log a run by hand",
`model clf, X_test, y_test
plot confusion.png`,
`mlflow.set_experiment("/Shared/churn")
with mlflow.start_run(run_name="rf_depth7"):
    mlflow.log_param("max_depth", 7)
    mlflow.log_metric("f1", 0.81)
    mlflow.log_artifact("confusion.png")
    mlflow.sklearn.log_model(clf, name="model",
        input_example=X_test.iloc[[0]])`,
`experiment /Shared/churn
  run rf_depth7: max_depth 7, f1 0.81
  file confusion.png
  model with a signature from input_example
Unity Catalog needs a signature for a new version`],
["Best run into the registry",
`run        f1
rf_depth3  0.74
rf_depth7  0.81
xgb        0.79`,
`best = mlflow.search_runs(
    experiment_names=["/Shared/churn"],
    order_by=["metrics.f1 DESC"],
    max_results=1).iloc[0]

mv = mlflow.register_model(
    f"runs:/{best.run_id}/model",
    "prod.ml.churn")

client = MlflowClient()
client.set_registered_model_alias(
    "prod.ml.churn", "Challenger", mv.version)`,
`prod.ml.churn version 7, alias Challenger
source: run rf_depth7
the version exists, production does not use it yet`],
["Challenger becomes Champion",
`Champion: version 6, f1 0.78
Challenger: version 7, f1 0.81
the same test set`,
`name = "prod.ml.churn"
f1 = {}
for a in ["Champion", "Challenger"]:
    m = mlflow.pyfunc.load_model(f"models:/{name}@{a}")
    f1[a] = f1_score(y_test, m.predict(X_test))

if f1["Challenger"] > f1["Champion"]:
    v = client.get_model_version_by_alias(
        name, "Challenger").version
    client.set_registered_model_alias(name, "Champion", v)
    client.set_model_version_tag(
        name, v, "validation_status", "approved")`,
`Champion -> version 7
the batch job with models:/prod.ml.churn@Champion
  picks up version 7 on its next run
the job code did not change
rollback: move the alias back to version 6`]],
z:["Autologging is not on by default on serverless: call <code>mlflow.autolog()</code>",
"A job from Git without <code>set_experiment</code> logs to a temporary experiment that can be lost",
"The prod catalog in a model name does not mean the version is live. The alias shows that"]},
de:{g:"ML",t:"MLflow: Runs, Modelle und Registry",s:"srv 0 0 n Training;log 1 0 n Runs;file 2 0 g Version 7;tag 2 1 h Champion",
f:["Ein Experiment bündelt Runs. Ein Run speichert Parameter, Metriken, Tags und Dateien",
"MLflow 3: Ein Modell ist ein eigenes LoggedModel mit <code>model_id</code>. Löschen des Runs löscht es nicht",
"Registry in Unity Catalog: Name <code>catalog.schema.model</code>, Rechte, Lineage, Zugriff aus allen Workspaces des Metastores",
"Unity Catalog kennt keine Stages. Ein Alias wie Champion markiert die aktive Version"],
e:[["Einen Run manuell loggen",
`Modell clf, X_test, y_test
Grafik confusion.png`,
`mlflow.set_experiment("/Shared/churn")
with mlflow.start_run(run_name="rf_depth7"):
    mlflow.log_param("max_depth", 7)
    mlflow.log_metric("f1", 0.81)
    mlflow.log_artifact("confusion.png")
    mlflow.sklearn.log_model(clf, name="model",
        input_example=X_test.iloc[[0]])`,
`Experiment /Shared/churn
  Run rf_depth7: max_depth 7, f1 0.81
  Datei confusion.png
  Modell mit Signature aus input_example
ohne Signature keine neue Version in Unity Catalog`],
["Bester Run in die Registry",
`run        f1
rf_depth3  0.74
rf_depth7  0.81
xgb        0.79`,
`best = mlflow.search_runs(
    experiment_names=["/Shared/churn"],
    order_by=["metrics.f1 DESC"],
    max_results=1).iloc[0]

mv = mlflow.register_model(
    f"runs:/{best.run_id}/model",
    "prod.ml.churn")

client = MlflowClient()
client.set_registered_model_alias(
    "prod.ml.churn", "Challenger", mv.version)`,
`prod.ml.churn Version 7, Alias Challenger
Quelle: Run rf_depth7
die Version existiert, Produktion nutzt sie noch nicht`],
["Challenger wird Champion",
`Champion: Version 6, f1 0.78
Challenger: Version 7, f1 0.81
dasselbe Testset`,
`name = "prod.ml.churn"
f1 = {}
for a in ["Champion", "Challenger"]:
    m = mlflow.pyfunc.load_model(f"models:/{name}@{a}")
    f1[a] = f1_score(y_test, m.predict(X_test))

if f1["Challenger"] > f1["Champion"]:
    v = client.get_model_version_by_alias(
        name, "Challenger").version
    client.set_registered_model_alias(name, "Champion", v)
    client.set_model_version_tag(
        name, v, "validation_status", "approved")`,
`Champion -> Version 7
der Batch-Job mit models:/prod.ml.churn@Champion
  nimmt beim nächsten Lauf Version 7
der Jobcode blieb gleich
Rollback: Alias zurück auf Version 6`]],
z:["Autologging ist auf serverless nicht automatisch aktiv: <code>mlflow.autolog()</code> aufrufen",
"Ein Job aus Git ohne <code>set_experiment</code> loggt in ein temporäres Experiment, das verloren gehen kann",
"Der Katalog prod im Modellnamen heißt nicht, dass die Version aktiv ist. Das zeigt der Alias"]},
quiz:[{topic:"ML Associate",level:2,q:{ru:"Model registry перенесли из workspace в Unity Catalog. Что команда получает?",en:"The model registry moved from the workspace to Unity Catalog. What does the team gain?",de:"Die Model Registry zog vom Workspace in Unity Catalog um. Was gewinnt das Team?"},code:null,options:[
{t:{ru:"Dev workspace может читать модель из каталога prod",en:"A dev workspace can read a model from the prod catalog",de:"Ein Dev-Workspace kann Modelle aus dem Katalog prod lesen"},ok:true,why:{ru:"Модель видна всем workspace метастора, если есть права.",en:"The model is visible to every workspace of the metastore, given privileges.",de:"Das Modell ist für alle Workspaces des Metastores sichtbar, mit Rechten."}},
{t:{ru:"Права на модель выдают через GRANT, как на функцию",en:"Model privileges are granted with GRANT, as for a function",de:"Rechte am Modell vergibt man mit GRANT wie bei Funktionen"},ok:true,why:{ru:"Модель в Unity Catalog это подтип FUNCTION.",en:"A model in Unity Catalog is a subtype of FUNCTION.",de:"Ein Modell in Unity Catalog ist ein Untertyp von FUNCTION."}},
{t:{ru:"Стадии Staging и Production работают в каждом каталоге",en:"Stages Staging and Production work in every catalog",de:"Die Stages Staging und Production gelten in jedem Katalog"},ok:false,why:{ru:"Стадий нет, их заменили каталоги и aliases.",en:"There are no stages. Catalogs and aliases replace them.",de:"Es gibt keine Stages. Kataloge und Aliases ersetzen sie."}},
{t:{ru:"Webhooks сообщают о каждой новой версии модели",en:"Webhooks report every new model version",de:"Webhooks melden jede neue Modellversion"},ok:false,why:{ru:"Webhooks для моделей в Unity Catalog не поддерживаются.",en:"Webhooks are not supported for models in Unity Catalog.",de:"Webhooks werden für Modelle in Unity Catalog nicht unterstützt."}}],
sum:{ru:"Unity Catalog даёт общие права, lineage и доступ между workspace.",en:"Unity Catalog brings shared privileges, lineage and cross-workspace access.",de:"Unity Catalog bringt gemeinsame Rechte, Lineage und Zugriff über Workspaces."}},
{topic:"ML Associate",level:2,q:{ru:"Batch job должен всегда брать рабочую версию модели без правки кода. Какой URI подходит?",en:"A batch job must always use the live model version without code changes. Which URI fits?",de:"Ein Batch-Job soll ohne Codeänderung immer die aktive Modellversion nehmen. Welche URI passt?"},code:null,options:[
{t:{ru:"<code>models:/prod.ml.churn/7</code> с номером версии",en:"<code>models:/prod.ml.churn/7</code> with a version number",de:"<code>models:/prod.ml.churn/7</code> mit Versionsnummer"},ok:false,why:{ru:"Номер придётся менять при каждой новой версии.",en:"The number has to change with every new version.",de:"Die Nummer ändert sich mit jeder neuen Version."}},
{t:{ru:"<code>models:/prod.ml.churn@Champion</code> с alias",en:"<code>models:/prod.ml.churn@Champion</code> with an alias",de:"<code>models:/prod.ml.churn@Champion</code> mit Alias"},ok:true,why:{ru:"Alias переносят на новую версию, URI остаётся.",en:"The alias moves to the new version and the URI stays.",de:"Der Alias wandert zur neuen Version, die URI bleibt."}},
{t:{ru:"<code>models:/prod.ml.churn/Production</code> со стадией",en:"<code>models:/prod.ml.churn/Production</code> with a stage",de:"<code>models:/prod.ml.churn/Production</code> mit Stage"},ok:false,why:{ru:"Стадии в Unity Catalog не поддерживаются.",en:"Unity Catalog does not support stages.",de:"Unity Catalog unterstützt keine Stages."}},
{t:{ru:"<code>runs:/a1b2c3/model</code> последнего обучения",en:"<code>runs:/a1b2c3/model</code> of the last training",de:"<code>runs:/a1b2c3/model</code> des letzten Trainings"},ok:false,why:{ru:"Это конкретный run без проверки и одобрения.",en:"This is one specific run without validation or approval.",de:"Das ist ein bestimmter Run ohne Prüfung und Freigabe."}}],
sum:{ru:"Alias отделяет выпуск модели от кода job.",en:"An alias separates releasing a model from the job code.",de:"Ein Alias trennt das Release des Modells vom Jobcode."}},
{topic:"ML Associate",level:3,q:{ru:"Регистрация sklearn-модели в Unity Catalog падает: нет signature. Что исправит?",en:"Registering a sklearn model in Unity Catalog fails: no signature. What fixes it?",de:"Die Registrierung eines sklearn-Modells in Unity Catalog scheitert: keine Signature. Was hilft?"},code:null,options:[
{t:{ru:"Передать <code>input_example</code> в <code>log_model</code>",en:"Pass <code>input_example</code> to <code>log_model</code>",de:"<code>input_example</code> an <code>log_model</code> übergeben"},ok:true,why:{ru:"MLflow выведет signature из примера и ответа модели.",en:"MLflow infers the signature from the example and the model output.",de:"MLflow leitet die Signature aus Beispiel und Ausgabe ab."}},
{t:{ru:"Включить autologging до вызова <code>fit</code>",en:"Turn on autologging before calling <code>fit</code>",de:"Autologging vor dem Aufruf von <code>fit</code> aktivieren"},ok:true,why:{ru:"Autologging записывает signature для sklearn сам.",en:"Autologging records the signature for sklearn itself.",de:"Autologging schreibt die Signature für sklearn selbst."}},
{t:{ru:"Поставить модели tag с именами колонок",en:"Set a model tag with the column names",de:"Dem Modell einen Tag mit Spaltennamen geben"},ok:false,why:{ru:"Tag это подпись для людей, схему он не задаёт.",en:"A tag is a label for people and defines no schema.",de:"Ein Tag ist ein Label für Menschen, kein Schema."}},
{t:{ru:"Выдать себе право <code>CREATE MODEL</code> на схему",en:"Grant yourself <code>CREATE MODEL</code> on the schema",de:"Sich <code>CREATE MODEL</code> auf dem Schema geben"},ok:false,why:{ru:"Право нужно, но ошибка здесь о signature.",en:"The privilege is needed, but this error is about the signature.",de:"Das Recht ist nötig, der Fehler betrifft aber die Signature."}}],
sum:{ru:"Signature это схема входа и выхода. По ней проверяют запросы при inference.",en:"The signature is the input and output schema. Inference checks requests against it.",de:"Die Signature ist das Schema für Ein- und Ausgabe. Inference prüft Anfragen dagegen."}},
{topic:"ML Professional",level:3,q:{ru:"Обучение идёт в функции на workers. На driver работает autologging, но runs с workers не появляются. Почему?",en:"Training runs in a function on the workers. Autologging is on at the driver, but no runs come from the workers. Why?",de:"Das Training läuft in einer Funktion auf den Workern. Am Driver ist Autologging aktiv, aber von den Workern kommen keine Runs. Warum?"},code:null,options:[
{t:{ru:"MLflow не умеет писать метрики с workers",en:"MLflow cannot write metrics from workers",de:"MLflow kann von Workern keine Metriken schreiben"},ok:false,why:{ru:"Умеет, но autologging там надо включить.",en:"It can, but autologging must be enabled there.",de:"Doch, nur muss Autologging dort aktiviert werden."}},
{t:{ru:"Autologging включён только на driver-узле",en:"Autologging is enabled only on the driver node",de:"Autologging ist nur auf dem Driver aktiv"},ok:true,why:{ru:"Вызовите <code>mlflow.autolog()</code> внутри функции на worker.",en:"Call <code>mlflow.autolog()</code> inside the worker function.",de:"Rufen Sie <code>mlflow.autolog()</code> in der Worker-Funktion auf."}},
{t:{ru:"Runs с workers видны только в system tables",en:"Worker runs are visible only in system tables",de:"Worker-Runs stehen nur in System Tables"},ok:false,why:{ru:"Runs попадают в experiment, как обычные.",en:"Such runs go to the experiment like any other.",de:"Solche Runs landen wie alle anderen im Experiment."}},
{t:{ru:"Experiment принимает один run одновременно",en:"An experiment accepts one run at a time",de:"Ein Experiment nimmt nur einen Run gleichzeitig"},ok:false,why:{ru:"Параллельные runs разрешены.",en:"Parallel runs are allowed.",de:"Parallele Runs sind erlaubt."}}],
sum:{ru:"Код на workers живёт отдельно: включайте autologging и там.",en:"Worker code lives on its own: enable autologging there too.",de:"Worker-Code läuft separat: Autologging auch dort aktivieren."}}],
sources:["https://docs.databricks.com/aws/en/mlflow/tracking",
"https://docs.databricks.com/aws/en/mlflow/runs",
"https://docs.databricks.com/aws/en/mlflow/experiments",
"https://docs.databricks.com/aws/en/mlflow/logged-model",
"https://docs.databricks.com/aws/en/mlflow/databricks-autologging",
"https://docs.databricks.com/aws/en/machine-learning/manage-model-lifecycle/",
"https://docs.databricks.com/aws/en/mlflow/model-registry-3",
"https://mlflow.org/docs/latest/ml/search/search-runs/",
"https://mlflow.org/docs/latest/api_reference/python_api/mlflow.html"]},

{id:"features",w:"0-2g 1-2 2-3h",
ru:{g:"ML",t:"Признаки: point-in-time и online store",s:"db 0 0 g таблица;log 0 1 n метки;gate 1 0 h AS OF join;srv 2 0 n обучение",
f:["Feature table это любая таблица Unity Catalog с primary key",
"<code>TIMESERIES</code> в ключе включает point-in-time join: берётся последнее значение не позже времени метки",
"<code>fe.log_model</code> сохраняет с моделью, откуда брать признаки. <code>score_batch</code> и serving находят их сами",
"Online store отдаёт признаки с малой задержкой. То, что известно только в момент запроса, считает Python UDF"],
e:[["Признаки из таблицы",
`labels                 ml.fs.customer
customer_id  churn     customer_id  orders_30d
1            0         1            12
2            1         2            1`,
`fe = FeatureEngineeringClient()
ts = fe.create_training_set(
    df=labels, label="churn",
    feature_lookups=[FeatureLookup(
        table_name="ml.fs.customer",
        feature_names=["orders_30d"],
        lookup_key="customer_id")],
    exclude_columns=["customer_id"])
ts.load_df().show()`,
`orders_30d  churn
12          0
1           1
customer_id нужен для поиска, но не для обучения`],
["Без взгляда в будущее",
`метка: клиент 1, 10.03 12:00, churn = 1

признак tickets_7d клиента 1:
09.03 00:00  2
10.03 18:00  9`,
`CREATE TABLE ml.fs.support (
  customer_id BIGINT NOT NULL,
  ts TIMESTAMP NOT NULL,
  tickets_7d INT,
  CONSTRAINT pk PRIMARY KEY
    (customer_id, ts TIMESERIES));

FeatureLookup(
  table_name="ml.fs.support",
  feature_names=["tickets_7d"],
  lookup_key="customer_id",
  timestamp_lookup_key="event_ts")`,
`взято 2: последнее значение до 12:00
9 появилось через 6 часов после метки
обычный join дал бы 9: на тесте отлично,
в production такого числа ещё нет`],
["Признак в момент запроса",
`запрос: customer_id 1, amount 900
в таблице: avg_amount клиента 1 = 60
нужен ratio = amount / avg_amount`,
`feats = [
  FeatureLookup(table_name="ml.fs.spend",
      feature_names=["avg_amount"],
      lookup_key="customer_id"),
  FeatureFunction(udf_name="ml.fs.ratio",
      input_bindings={"a": "amount",
                      "b": "avg_amount"},
      output_name="ratio")]

fe.create_online_store(
    name="shop", capacity="CU_2")
store = fe.get_online_store(name="shop")
fe.publish_table(online_store=store,
    source_table_name="ml.fs.spend",
    online_table_name="ml.fs.spend_online")`,
`клиент шлёт только customer_id и amount
endpoint берёт avg_amount = 60 из online store
UDF считает ratio = 15.0
в обучении работала та же UDF: формула одна
публикация по умолчанию TRIGGERED, нужен CDF`]],
z:["Модель записали через <code>mlflow.sklearn</code>, а не <code>fe.log_model</code>: автоматического поиска признаков не будет",
"Ключа нет в таблице: <code>score_batch</code> даёт UDF <code>None</code>, online приходит <code>NaN</code>. Обработайте оба",
"Point-in-time join это не Delta time travel. Он смотрит на колонку времени, а не на версию таблицы"]},
en:{g:"ML",t:"Features: point-in-time and online store",s:"db 0 0 g table;log 0 1 n labels;gate 1 0 h AS OF join;srv 2 0 n training",
f:["A feature table is any Unity Catalog table with a primary key",
"<code>TIMESERIES</code> in the key enables a point-in-time join: the latest value not after the label time",
"<code>fe.log_model</code> stores with the model where features come from. <code>score_batch</code> and serving find them themselves",
"The online store serves features with low latency. A Python UDF computes what is known only at request time"],
e:[["Features from a table",
`labels                 ml.fs.customer
customer_id  churn     customer_id  orders_30d
1            0         1            12
2            1         2            1`,
`fe = FeatureEngineeringClient()
ts = fe.create_training_set(
    df=labels, label="churn",
    feature_lookups=[FeatureLookup(
        table_name="ml.fs.customer",
        feature_names=["orders_30d"],
        lookup_key="customer_id")],
    exclude_columns=["customer_id"])
ts.load_df().show()`,
`orders_30d  churn
12          0
1           1
customer_id is for the lookup, not for training`],
["No look into the future",
`label: customer 1, 10 Mar 12:00, churn = 1

feature tickets_7d of customer 1:
09 Mar 00:00  2
10 Mar 18:00  9`,
`CREATE TABLE ml.fs.support (
  customer_id BIGINT NOT NULL,
  ts TIMESTAMP NOT NULL,
  tickets_7d INT,
  CONSTRAINT pk PRIMARY KEY
    (customer_id, ts TIMESERIES));

FeatureLookup(
  table_name="ml.fs.support",
  feature_names=["tickets_7d"],
  lookup_key="customer_id",
  timestamp_lookup_key="event_ts")`,
`2 is used: the last value before 12:00
9 appeared 6 hours after the label
a plain join could give 9: great in tests,
not available yet in production`],
["A feature at request time",
`request: customer_id 1, amount 900
in the table: avg_amount of customer 1 = 60
needed: ratio = amount / avg_amount`,
`feats = [
  FeatureLookup(table_name="ml.fs.spend",
      feature_names=["avg_amount"],
      lookup_key="customer_id"),
  FeatureFunction(udf_name="ml.fs.ratio",
      input_bindings={"a": "amount",
                      "b": "avg_amount"},
      output_name="ratio")]

fe.create_online_store(
    name="shop", capacity="CU_2")
store = fe.get_online_store(name="shop")
fe.publish_table(online_store=store,
    source_table_name="ml.fs.spend",
    online_table_name="ml.fs.spend_online")`,
`the client sends only customer_id and amount
the endpoint reads avg_amount = 60 online
the UDF returns ratio = 15.0
training used the same UDF: one formula
publishing is TRIGGERED by default, needs CDF`]],
z:["Model logged with <code>mlflow.sklearn</code> instead of <code>fe.log_model</code>: no automatic feature lookup",
"Key not found: a UDF gets <code>None</code> in <code>score_batch</code> and <code>NaN</code> online. Handle both",
"A point-in-time join is not Delta time travel. It uses the time column, not the table version"]},
de:{g:"ML",t:"Features: Point-in-Time und Online Store",s:"db 0 0 g Tabelle;log 0 1 n Labels;gate 1 0 h AS OF Join;srv 2 0 n Training",
f:["Eine Feature Table ist jede Tabelle in Unity Catalog mit Primary Key",
"<code>TIMESERIES</code> im Key aktiviert den Point-in-Time Join: letzter Wert nicht nach der Label-Zeit",
"<code>fe.log_model</code> speichert die Herkunft der Features im Modell. <code>score_batch</code> und Serving finden sie selbst",
"Der Online Store liefert Features mit geringer Latenz. Erst zur Anfrage Bekanntes berechnet eine Python UDF"],
e:[["Features aus einer Tabelle",
`labels                 ml.fs.customer
customer_id  churn     customer_id  orders_30d
1            0         1            12
2            1         2            1`,
`fe = FeatureEngineeringClient()
ts = fe.create_training_set(
    df=labels, label="churn",
    feature_lookups=[FeatureLookup(
        table_name="ml.fs.customer",
        feature_names=["orders_30d"],
        lookup_key="customer_id")],
    exclude_columns=["customer_id"])
ts.load_df().show()`,
`orders_30d  churn
12          0
1           1
customer_id dient der Suche, nicht dem Training`],
["Kein Blick in die Zukunft",
`Label: Kunde 1, 10.03. 12:00, churn = 1

Feature tickets_7d von Kunde 1:
09.03. 00:00  2
10.03. 18:00  9`,
`CREATE TABLE ml.fs.support (
  customer_id BIGINT NOT NULL,
  ts TIMESTAMP NOT NULL,
  tickets_7d INT,
  CONSTRAINT pk PRIMARY KEY
    (customer_id, ts TIMESERIES));

FeatureLookup(
  table_name="ml.fs.support",
  feature_names=["tickets_7d"],
  lookup_key="customer_id",
  timestamp_lookup_key="event_ts")`,
`genommen wird 2: letzter Wert vor 12:00
9 kam erst 6 Stunden nach dem Label
ein normaler Join könnte 9 liefern: im Test top,
in Produktion noch nicht vorhanden`],
["Feature zum Anfragezeitpunkt",
`Anfrage: customer_id 1, amount 900
in der Tabelle: avg_amount von Kunde 1 = 60
gesucht: ratio = amount / avg_amount`,
`feats = [
  FeatureLookup(table_name="ml.fs.spend",
      feature_names=["avg_amount"],
      lookup_key="customer_id"),
  FeatureFunction(udf_name="ml.fs.ratio",
      input_bindings={"a": "amount",
                      "b": "avg_amount"},
      output_name="ratio")]

fe.create_online_store(
    name="shop", capacity="CU_2")
store = fe.get_online_store(name="shop")
fe.publish_table(online_store=store,
    source_table_name="ml.fs.spend",
    online_table_name="ml.fs.spend_online")`,
`der Client sendet nur customer_id und amount
der Endpoint liest avg_amount = 60 online
die UDF liefert ratio = 15.0
das Training nutzte dieselbe UDF: eine Formel
Publish ist standardmäßig TRIGGERED, braucht CDF`]],
z:["Modell mit <code>mlflow.sklearn</code> statt <code>fe.log_model</code> geloggt: kein automatischer Feature Lookup",
"Key fehlt: Die UDF bekommt in <code>score_batch</code> <code>None</code>, online <code>NaN</code>. Beides behandeln",
"Point-in-Time Join ist kein Delta Time Travel. Er nutzt die Zeitspalte, nicht die Tabellenversion"]},
quiz:[{topic:"ML Professional",level:3,q:{ru:"Модель с AUC 0.97 на тесте в production даёт 0.71. Признаки обновляются по вечерам, метки пишут днём, join идёт только по <code>customer_id</code>. Что делать?",en:"A model with test AUC 0.97 gets 0.71 in production. Features refresh in the evening, labels arrive by day, the join uses only <code>customer_id</code>. What to do?",de:"Ein Modell mit Test-AUC 0.97 schafft in Produktion 0.71. Features kommen abends, Labels tagsüber, der Join nutzt nur <code>customer_id</code>. Was tun?"},code:null,options:[
{t:{ru:"Добавить <code>TIMESERIES</code> и <code>timestamp_lookup_key</code>",en:"Add <code>TIMESERIES</code> and <code>timestamp_lookup_key</code>",de:"<code>TIMESERIES</code> und <code>timestamp_lookup_key</code> ergänzen"},ok:true,why:{ru:"Join возьмёт только то, что было известно до метки.",en:"The join then uses only what was known before the label.",de:"Der Join nutzt dann nur, was vor dem Label bekannt war."}},
{t:{ru:"Читать таблицу признаков через <code>VERSION AS OF</code>",en:"Read the feature table with <code>VERSION AS OF</code>",de:"Die Feature Table mit <code>VERSION AS OF</code> lesen"},ok:false,why:{ru:"Одна версия на все метки не подходит: времена меток разные.",en:"One version does not fit all labels: their times differ.",de:"Eine Version passt nicht zu allen Labels: Zeiten sind verschieden."}},
{t:{ru:"Увеличить число trials при подборе параметров",en:"Run more trials in hyperparameter tuning",de:"Mehr Trials beim Hyperparameter-Tuning nutzen"},ok:false,why:{ru:"Подбор на данных с утечкой только усилит обман.",en:"Tuning on leaking data only makes the illusion stronger.",de:"Tuning auf Daten mit Leakage verstärkt nur die Täuschung."}},
{t:{ru:"Опубликовать таблицу признаков в online store",en:"Publish the feature table to an online store",de:"Die Feature Table in den Online Store publizieren"},ok:false,why:{ru:"Это про задержку ответа, а не про утечку.",en:"That is about latency, not leakage.",de:"Das betrifft die Latenz, nicht das Leakage."}}],
sum:{ru:"Высокий тест и слабый production часто означают утечку из будущего.",en:"A great test score and weak production often mean leakage from the future.",de:"Top im Test und schwach in Produktion heißt oft Leakage aus der Zukunft."}},
{topic:"ML Associate",level:2,q:{ru:"Что даёт <code>fe.score_batch</code> по сравнению с обычным <code>predict</code>?",en:"What does <code>fe.score_batch</code> give compared with a plain <code>predict</code>?",de:"Was bietet <code>fe.score_batch</code> gegenüber einem normalen <code>predict</code>?"},code:null,options:[
{t:{ru:"Во входной таблице достаточно ключей",en:"The input table only needs the keys",de:"In der Eingabetabelle reichen die Keys"},ok:true,why:{ru:"Признаки он найдёт по данным, сохранённым с моделью.",en:"It finds the features from metadata stored with the model.",de:"Es findet die Features über die Metadaten im Modell."}},
{t:{ru:"On-demand признаки посчитаются сами",en:"On-demand features are computed for you",de:"On-Demand Features werden selbst berechnet"},ok:true,why:{ru:"UDF записана в модель вместе с привязкой входов.",en:"The UDF is stored with the model and its input bindings.",de:"Die UDF ist samt Input Bindings im Modell gespeichert."}},
{t:{ru:"Ответ приходит за миллисекунды через REST",en:"The answer comes in milliseconds over REST",de:"Die Antwort kommt per REST in Millisekunden"},ok:false,why:{ru:"Это batch на Spark. Для REST нужен Model Serving.",en:"This is a Spark batch. REST needs Model Serving.",de:"Das ist ein Spark-Batch. REST braucht Model Serving."}},
{t:{ru:"Модель дообучится на новых строках",en:"The model keeps learning from new rows",de:"Das Modell lernt mit neuen Zeilen weiter"},ok:false,why:{ru:"Scoring не меняет модель.",en:"Scoring does not change the model.",de:"Scoring verändert das Modell nicht."}}],
sum:{ru:"Одни и те же признаки в обучении и в batch: меньше training/serving skew.",en:"The same features in training and batch: less training/serving skew.",de:"Gleiche Features in Training und Batch: weniger Training/Serving Skew."}},
{topic:"ML Professional",level:3,q:{ru:"<code>publish_table</code> в режиме TRIGGERED падает. Таблица: ключ <code>customer_id</code> NOT NULL, CDF выключен. Что нужно?",en:"<code>publish_table</code> in TRIGGERED mode fails. The table has key <code>customer_id</code> NOT NULL and CDF is off. What is needed?",de:"<code>publish_table</code> im Modus TRIGGERED scheitert. Tabelle: Key <code>customer_id</code> NOT NULL, CDF aus. Was fehlt?"},code:null,options:[
{t:{ru:"Добавить в ключ колонку <code>TIMESERIES</code>",en:"Add a <code>TIMESERIES</code> column to the key",de:"Eine <code>TIMESERIES</code>-Spalte in den Key aufnehmen"},ok:false,why:{ru:"Она нужна для point-in-time, а не для публикации.",en:"It is for point-in-time joins, not for publishing.",de:"Sie dient Point-in-Time Joins, nicht dem Publish."}},
{t:{ru:"Включить на таблице change data feed",en:"Enable change data feed on the table",de:"Change Data Feed auf der Tabelle aktivieren"},ok:true,why:{ru:"TRIGGERED и CONTINUOUS передают только изменения.",en:"TRIGGERED and CONTINUOUS transfer only changes.",de:"TRIGGERED und CONTINUOUS übertragen nur Änderungen."}},
{t:{ru:`Или выбрать <code>publish_mode="SNAPSHOT"</code>`,en:`Or choose <code>publish_mode="SNAPSHOT"</code>`,de:`Oder <code>publish_mode="SNAPSHOT"</code> wählen`},ok:true,why:{ru:"Полная копия обходится без CDF.",en:"A full copy works without CDF.",de:"Eine Vollkopie kommt ohne CDF aus."}},
{t:{ru:"Сначала записать модель через <code>fe.log_model</code>",en:"Log the model with <code>fe.log_model</code> first",de:"Zuerst das Modell mit <code>fe.log_model</code> loggen"},ok:false,why:{ru:"Публикация не зависит от модели.",en:"Publishing does not depend on a model.",de:"Publish hängt nicht vom Modell ab."}}],
sum:{ru:"Инкрементальной публикации нужен CDF. SNAPSHOT копирует всё.",en:"Incremental publishing needs CDF. SNAPSHOT copies everything.",de:"Inkrementeller Publish braucht CDF. SNAPSHOT kopiert alles."}},
{topic:"ML Professional",level:2,q:{ru:"Fraud-модели нужно расстояние от магазина до телефона клиента в момент платежа. Как сделать этот признак?",en:"A fraud model needs the distance between the shop and the customer's phone at payment time. How to build this feature?",de:"Ein Fraud-Modell braucht die Distanz zwischen Laden und Kundentelefon beim Bezahlen. Wie baut man das Feature?"},code:null,options:[
{t:{ru:"Считать каждую ночь и писать в feature table",en:"Compute it nightly into a feature table",de:"Jede Nacht berechnen und in eine Feature Table schreiben"},ok:false,why:{ru:"Место телефона известно только в момент платежа.",en:"The phone location is known only at payment time.",de:"Der Telefonstandort ist erst beim Bezahlen bekannt."}},
{t:{ru:"Python UDF в Unity Catalog и <code>FeatureFunction</code>",en:"A Python UDF in Unity Catalog and <code>FeatureFunction</code>",de:"Python UDF in Unity Catalog und <code>FeatureFunction</code>"},ok:true,why:{ru:"UDF считает расстояние по данным запроса и в обучении.",en:"The UDF computes the distance from request data and in training.",de:"Die UDF berechnet die Distanz aus Anfragedaten und im Training."}},
{t:{ru:"Посчитать в приложении и повторить в notebook",en:"Compute it in the app and repeat it in a notebook",de:"In der App berechnen und im Notebook nachbauen"},ok:false,why:{ru:"Две копии формулы со временем разойдутся.",en:"Two copies of a formula drift apart over time.",de:"Zwei Kopien der Formel laufen mit der Zeit auseinander."}},
{t:{ru:"Публиковать координаты в режиме CONTINUOUS",en:"Publish the coordinates in CONTINUOUS mode",de:"Koordinaten im Modus CONTINUOUS publizieren"},ok:false,why:{ru:"Значение приходит с запросом, публиковать нечего.",en:"The value comes with the request, nothing to publish.",de:"Der Wert kommt mit der Anfrage, Publish ist unnötig."}}],
sum:{ru:"Известно заранее: feature table. Известно только при запросе: on-demand UDF.",en:"Known in advance: feature table. Known only at request: on-demand UDF.",de:"Vorab bekannt: Feature Table. Erst bei Anfrage bekannt: On-Demand UDF."}}],
sources:["https://docs.databricks.com/aws/en/machine-learning/feature-store/uc/feature-tables-uc",
"https://docs.databricks.com/aws/en/machine-learning/feature-store/time-series",
"https://docs.databricks.com/aws/en/machine-learning/feature-store/train-models-with-feature-store",
"https://docs.databricks.com/aws/en/machine-learning/feature-store/on-demand-features",
"https://docs.databricks.com/aws/en/machine-learning/feature-store/online-feature-store",
"https://docs.databricks.com/aws/en/machine-learning/feature-store/automatic-feature-lookup"]},

{id:"mltrain",w:"0-1 1-2g 1-3h",
ru:{g:"ML",t:"Обучение, когда одной машины мало",s:"db 0 0 n данные;gate 1 0 h что велико?;srv 2 0 g Spark ML;srv 2 1 h Optuna, Ray",
f:["Много данных для одной модели: Spark ML учит её на всех workers",
"Много независимых попыток: Optuna или Ray Tune запускают trials параллельно",
"Много маленьких моделей: <code>groupBy().applyInPandas()</code> учит по одной на группу",
"Нейросеть учите на одной машине, пока модель и данные помещаются в память. Дальше TorchDistributor или Ray"],
e:[["Pipeline с подбором",
`train: city, area, price
сетка: maxDepth 4, 8 и numTrees 50, 100`,
`idx = StringIndexer(inputCol="city",
    outputCol="city_i", handleInvalid="keep")
vec = VectorAssembler(outputCol="features",
    inputCols=["city_i", "area"])
rf = RandomForestRegressor(labelCol="price")
grid = (ParamGridBuilder()
    .addGrid(rf.maxDepth, [4, 8])
    .addGrid(rf.numTrees, [50, 100]).build())
cv = CrossValidator(
    estimator=Pipeline(stages=[idx, vec, rf]),
    estimatorParamMaps=grid, numFolds=3,
    evaluator=RegressionEvaluator(
        labelCol="price", metricName="rmse"),
    parallelism=4)
model = cv.fit(train)`,
`4 набора x 3 folds + 1 = 13 обучений
до 4 наборов одновременно
новый город в test не роняет scoring: keep
индексы городов fold учит только на своём train`],
["Optuna на Spark",
`X_train помещается на один worker
64 попытки, 8 параллельно
перебор по сетке занял бы сотни попыток`,
`def objective(trial):
    m = XGBClassifier(
        max_depth=trial.suggest_int("depth", 2, 10),
        learning_rate=trial.suggest_float(
            "lr", 1e-3, 0.3, log=True))
    m.fit(X_train, y_train)
    return log_loss(y_val, m.predict_proba(X_val))

study = MlflowSparkStudy(study_name="churn",
    storage=MlflowStorage(experiment_id=exp_id))
study.optimize(objective, n_trials=64, n_jobs=8)
study.best_params`,
`trials идут на Spark executors
каждый trial виден в MLflow experiment
TPE смотрит на прошлые trials и выбирает
следующую точку, а не идёт по сетке
log=True: одинаково ищет 0.001 и 0.1`],
["Модель на каждый магазин",
`sales: 10 000 магазинов
обычный магазин 1000 строк
магазин 77: 90 млн строк`,
`def train_shop(pdf):
    m = LinearRegression().fit(
        pdf[["day", "promo"]], pdf["qty"])
    err = abs(m.predict(pdf[["day", "promo"]])
              - pdf["qty"]).mean()
    return pd.DataFrame([{
        "shop_id": pdf["shop_id"].iloc[0],
        "mae": float(err), "n": len(pdf)}])

(sales.where("shop_id <> 77")
  .groupBy("shop_id")
  .applyInPandas(train_shop,
      "shop_id long, mae double, n long"))`,
`9 999 строк: по одной на магазин
группы считаются параллельно
магазин 77 с фильтром не мешает.
Без фильтра вся его группа пошла бы в память
одного worker: out of memory
его учим отдельно, например в Spark ML`]],
z:["Больше <code>parallelism</code> не всегда быстрее: каждое обучение само занимает кластер. До 10 обычно хватает",
"Больше деревьев: у random forest меньше разброс, у gradient boosting растёт риск переобучения",
"Photon не ускоряет pandas UDF и Python-библиотеки"]},
en:{g:"ML",t:"Training when one machine is not enough",s:"db 0 0 n data;gate 1 0 h what is big?;srv 2 0 g Spark ML;srv 2 1 h Optuna, Ray",
f:["Much data for one model: Spark ML trains it on all workers",
"Many independent attempts: Optuna or Ray Tune run trials in parallel",
"Many small models: <code>groupBy().applyInPandas()</code> trains one per group",
"Train a neural network on one machine while model and data fit in memory. After that TorchDistributor or Ray"],
e:[["A pipeline with tuning",
`train: city, area, price
grid: maxDepth 4, 8 and numTrees 50, 100`,
`idx = StringIndexer(inputCol="city",
    outputCol="city_i", handleInvalid="keep")
vec = VectorAssembler(outputCol="features",
    inputCols=["city_i", "area"])
rf = RandomForestRegressor(labelCol="price")
grid = (ParamGridBuilder()
    .addGrid(rf.maxDepth, [4, 8])
    .addGrid(rf.numTrees, [50, 100]).build())
cv = CrossValidator(
    estimator=Pipeline(stages=[idx, vec, rf]),
    estimatorParamMaps=grid, numFolds=3,
    evaluator=RegressionEvaluator(
        labelCol="price", metricName="rmse"),
    parallelism=4)
model = cv.fit(train)`,
`4 sets x 3 folds + 1 = 13 trainings
up to 4 sets at the same time
a new city in test does not break scoring: keep
each fold learns city indexes on its own train part`],
["Optuna on Spark",
`X_train fits on one worker
64 trials, 8 in parallel
a full grid would need hundreds of trials`,
`def objective(trial):
    m = XGBClassifier(
        max_depth=trial.suggest_int("depth", 2, 10),
        learning_rate=trial.suggest_float(
            "lr", 1e-3, 0.3, log=True))
    m.fit(X_train, y_train)
    return log_loss(y_val, m.predict_proba(X_val))

study = MlflowSparkStudy(study_name="churn",
    storage=MlflowStorage(experiment_id=exp_id))
study.optimize(objective, n_trials=64, n_jobs=8)
study.best_params`,
`trials run on Spark executors
every trial shows up in the MLflow experiment
TPE learns from past trials to choose
the next point instead of walking a grid
log=True: searches near 0.001 and 0.1 alike`],
["One model per shop",
`sales: 10,000 shops
a normal shop has 1,000 rows
shop 77: 90 million rows`,
`def train_shop(pdf):
    m = LinearRegression().fit(
        pdf[["day", "promo"]], pdf["qty"])
    err = abs(m.predict(pdf[["day", "promo"]])
              - pdf["qty"]).mean()
    return pd.DataFrame([{
        "shop_id": pdf["shop_id"].iloc[0],
        "mae": float(err), "n": len(pdf)}])

(sales.where("shop_id <> 77")
  .groupBy("shop_id")
  .applyInPandas(train_shop,
      "shop_id long, mae double, n long"))`,
`9,999 rows: one per shop
groups run in parallel
the filter keeps shop 77 out.
Without it the whole group would go into
the memory of one worker: out of memory
train it separately, for example in Spark ML`]],
z:["More <code>parallelism</code> is not always faster: each training uses the cluster itself. Up to 10 is usually enough",
"More trees: a random forest gets less variance, gradient boosting risks more overfitting",
"Photon does not speed up pandas UDFs or Python libraries"]},
de:{g:"ML",t:"Training, wenn eine Maschine nicht reicht",s:"db 0 0 n Daten;gate 1 0 h was ist groß?;srv 2 0 g Spark ML;srv 2 1 h Optuna, Ray",
f:["Viele Daten für ein Modell: Spark ML trainiert auf allen Workern",
"Viele unabhängige Versuche: Optuna oder Ray Tune starten Trials parallel",
"Viele kleine Modelle: <code>groupBy().applyInPandas()</code> trainiert eines pro Gruppe",
"Neuronale Netze auf einer Maschine trainieren, solange Modell und Daten in den Speicher passen. Danach TorchDistributor oder Ray"],
e:[["Pipeline mit Tuning",
`train: city, area, price
Grid: maxDepth 4, 8 und numTrees 50, 100`,
`idx = StringIndexer(inputCol="city",
    outputCol="city_i", handleInvalid="keep")
vec = VectorAssembler(outputCol="features",
    inputCols=["city_i", "area"])
rf = RandomForestRegressor(labelCol="price")
grid = (ParamGridBuilder()
    .addGrid(rf.maxDepth, [4, 8])
    .addGrid(rf.numTrees, [50, 100]).build())
cv = CrossValidator(
    estimator=Pipeline(stages=[idx, vec, rf]),
    estimatorParamMaps=grid, numFolds=3,
    evaluator=RegressionEvaluator(
        labelCol="price", metricName="rmse"),
    parallelism=4)
model = cv.fit(train)`,
`4 Sätze x 3 Folds + 1 = 13 Trainings
bis zu 4 Sätze gleichzeitig
eine neue Stadt im Test stört nicht: keep
jeder Fold lernt die Indizes nur auf seinem train`],
["Optuna auf Spark",
`X_train passt auf einen Worker
64 Trials, 8 parallel
ein volles Grid bräuchte Hunderte Trials`,
`def objective(trial):
    m = XGBClassifier(
        max_depth=trial.suggest_int("depth", 2, 10),
        learning_rate=trial.suggest_float(
            "lr", 1e-3, 0.3, log=True))
    m.fit(X_train, y_train)
    return log_loss(y_val, m.predict_proba(X_val))

study = MlflowSparkStudy(study_name="churn",
    storage=MlflowStorage(experiment_id=exp_id))
study.optimize(objective, n_trials=64, n_jobs=8)
study.best_params`,
`Trials laufen auf Spark Executors
jeder Trial steht im MLflow Experiment
TPE wählt den nächsten Punkt aus früheren
Trials, statt ein Grid abzulaufen
log=True: sucht bei 0.001 und 0.1 gleich gut`],
["Ein Modell pro Laden",
`sales: 10.000 Läden
normaler Laden: 1.000 Zeilen
Laden 77: 90 Mio. Zeilen`,
`def train_shop(pdf):
    m = LinearRegression().fit(
        pdf[["day", "promo"]], pdf["qty"])
    err = abs(m.predict(pdf[["day", "promo"]])
              - pdf["qty"]).mean()
    return pd.DataFrame([{
        "shop_id": pdf["shop_id"].iloc[0],
        "mae": float(err), "n": len(pdf)}])

(sales.where("shop_id <> 77")
  .groupBy("shop_id")
  .applyInPandas(train_shop,
      "shop_id long, mae double, n long"))`,
`9.999 Zeilen: eine pro Laden
Gruppen laufen parallel
der Filter hält Laden 77 fern.
Ohne ihn käme die ganze Gruppe in den
Speicher eines Workers: Out of Memory
ihn separat trainieren, etwa in Spark ML`]],
z:["Mehr <code>parallelism</code> ist nicht immer schneller: Jedes Training belegt selbst den Cluster. Bis 10 reicht meist",
"Mehr Bäume: Beim Random Forest sinkt die Varianz, beim Gradient Boosting steigt das Overfitting-Risiko",
"Photon beschleunigt weder pandas UDFs noch Python-Libraries"]},
quiz:[{topic:"ML Professional",level:3,q:{ru:"Нужны прогнозы для 20 000 магазинов: у каждого своя модель и примерно 2000 строк. Что проще всего масштабировать?",en:"Forecasts are needed for 20,000 shops: each has its own model and about 2,000 rows. What scales most simply?",de:"Prognosen für 20.000 Läden: je ein eigenes Modell, etwa 2.000 Zeilen. Was skaliert am einfachsten?"},code:null,options:[
{t:{ru:`<code>groupBy("shop_id").applyInPandas(...)</code>`,en:`<code>groupBy("shop_id").applyInPandas(...)</code>`,de:`<code>groupBy("shop_id").applyInPandas(...)</code>`},ok:true,why:{ru:"Spark раздаёт группы по workers, каждая помещается в память.",en:"Spark spreads the groups over workers and each fits in memory.",de:"Spark verteilt die Gruppen, jede passt in den Speicher."}},
{t:{ru:"Цикл по магазинам с <code>toPandas()</code> на driver",en:"A loop over shops with <code>toPandas()</code> on the driver",de:"Eine Schleife über Läden mit <code>toPandas()</code> am Driver"},ok:false,why:{ru:"Модели учатся по одной, workers простаивают.",en:"Models train one by one while workers stay idle.",de:"Modelle lernen nacheinander, Worker stehen still."}},
{t:{ru:"Один Spark ML Pipeline на каждый магазин",en:"One Spark ML Pipeline for each shop",de:"Eine Spark ML Pipeline für jeden Laden"},ok:false,why:{ru:"20 000 распределённых jobs на малых данных: сплошные накладные расходы.",en:"20,000 distributed jobs on tiny data are mostly overhead.",de:"20.000 verteilte Jobs auf kleinen Daten sind fast nur Overhead."}},
{t:{ru:"TorchDistributor на GPU-кластере",en:"TorchDistributor on a GPU cluster",de:"TorchDistributor auf einem GPU-Cluster"},ok:false,why:{ru:"Он делит обучение одной большой модели.",en:"It splits the training of one large model.",de:"Er teilt das Training eines großen Modells auf."}}],
sum:{ru:"Много мелких моделей: параллельность по группам. Одна большая: распределённое обучение.",en:"Many small models: parallel by group. One big model: distributed training.",de:"Viele kleine Modelle: parallel pro Gruppe. Ein großes: verteiltes Training."}},
{topic:"ML Associate",level:2,q:{ru:"Дерево: ошибка на train 2%, на validation 24%. Что может помочь?",en:"A tree has 2% error on train and 24% on validation. What can help?",de:"Ein Baum hat 2% Fehler auf train und 24% auf validation. Was kann helfen?"},code:null,options:[
{t:{ru:"Уменьшить <code>maxDepth</code> дерева",en:"Reduce <code>maxDepth</code> of the tree",de:"<code>maxDepth</code> des Baums senken"},ok:true,why:{ru:"Глубокое дерево чаще запоминает train.",en:"A deep tree is more likely to memorize train.",de:"Ein tiefer Baum lernt train eher auswendig."}},
{t:{ru:"Взять random forest вместо дерева",en:"Use a random forest instead of one tree",de:"Random Forest statt eines Baums nehmen"},ok:true,why:{ru:"Среднее многих деревьев снижает variance.",en:"Averaging many trees lowers variance.",de:"Das Mittel vieler Bäume senkt die Varianz."}},
{t:{ru:"Увеличить <code>maxDepth</code> до 30",en:"Raise <code>maxDepth</code> of the tree to 30",de:"<code>maxDepth</code> auf 30 erhöhen"},ok:false,why:{ru:"Это усилит переобучение.",en:"That makes overfitting worse.",de:"Das verstärkt das Overfitting."}},
{t:{ru:"Оценивать модель только на train",en:"Evaluate the model on train only",de:"Das Modell nur auf train bewerten"},ok:false,why:{ru:"Проблема останется, вы просто её не увидите.",en:"The problem stays, you just stop seeing it.",de:"Das Problem bleibt, man sieht es nur nicht mehr."}}],
sum:{ru:"Большой разрыв train и validation: high variance. Обе ошибки велики: high bias.",en:"A large gap between train and validation: high variance. Both errors high: high bias.",de:"Große Lücke zwischen train und validation: High Variance. Beide Fehler hoch: High Bias."}},
{topic:"ML Professional",level:2,q:{ru:"Как сочетать Spark и Ray в одном ML job по рекомендациям Databricks?",en:"How does Databricks recommend combining Spark and Ray in one ML job?",de:"Wie kombiniert man laut Databricks Spark und Ray in einem ML-Job?"},code:null,options:[
{t:{ru:"Spark готовит данные, Ray делает тяжёлые вычисления",en:"Spark prepares data, Ray does the heavy computation",de:"Spark bereitet Daten auf, Ray rechnet das Schwere"},ok:true,why:{ru:"Spark силён в data parallelism, Ray в task parallelism.",en:"Spark is strong at data parallelism, Ray at task parallelism.",de:"Spark kann Datenparallelität, Ray Taskparallelität."}},
{t:{ru:"Данные передать через <code>ray.data.from_spark</code>",en:"Pass data with <code>ray.data.from_spark</code>",de:"Daten mit <code>ray.data.from_spark</code> übergeben"},ok:true,why:{ru:"Это описанный путь из Spark DataFrame в Ray Data.",en:"This is the documented path from a Spark DataFrame to Ray Data.",de:"Das ist der dokumentierte Weg vom DataFrame zu Ray Data."}},
{t:{ru:"Разделить CPU и workers между Ray и Spark",en:"Split CPUs and workers between Ray and Spark",de:"CPUs und Worker zwischen Ray und Spark aufteilen"},ok:true,why:{ru:"Размер Ray-кластера задают в <code>setup_ray_cluster</code>.",en:"The Ray cluster size is set in <code>setup_ray_cluster</code>.",de:"Die Größe steht in <code>setup_ray_cluster</code>."}},
{t:{ru:"Большие joins перенести в Ray, а Spark выключить",en:"Move large joins to Ray and turn Spark off",de:"Große Joins nach Ray verlagern, Spark abschalten"},ok:false,why:{ru:"Joins и агрегации это работа Spark.",en:"Joins and aggregations are Spark work.",de:"Joins und Aggregationen sind Aufgaben für Spark."}}],
sum:{ru:"Одна операция над большой таблицей: Spark. Много независимых задач: Ray.",en:"One operation over a big table: Spark. Many independent tasks: Ray.",de:"Eine Operation auf einer großen Tabelle: Spark. Viele unabhängige Tasks: Ray."}},
{topic:"ML Associate",level:3,q:{ru:"pandas UDF применяет модель на 2 ГБ. Модель загружается заново для каждого batch. Как исправить?",en:"A pandas UDF applies a 2 GB model. The model is loaded again for every batch. How to fix it?",de:"Eine pandas UDF wendet ein 2-GB-Modell an. Es wird für jeden Batch neu geladen. Wie behebt man das?"},code:null,options:[
{t:{ru:"Уменьшить размер batch в Spark",en:"Make the Spark batches smaller",de:"Die Spark-Batches verkleinern"},ok:false,why:{ru:"Batches станет больше, загрузок тоже.",en:"More batches mean more loads.",de:"Mehr Batches heißt mehr Ladevorgänge."}},
{t:{ru:"Перейти на обычную Python UDF",en:"Switch to a plain Python UDF",de:"Auf eine normale Python UDF wechseln"},ok:false,why:{ru:"Она работает по строке и ещё медленнее.",en:"It works row by row and is even slower.",de:"Sie arbeitet zeilenweise und noch langsamer."}},
{t:{ru:"Перейти на iterator pandas UDF",en:"Switch to an iterator pandas UDF",de:"Auf eine Iterator pandas UDF wechseln"},ok:true,why:{ru:"Модель грузят один раз до цикла, затем идут batches.",en:"The model loads once before the loop, then the batches follow.",de:"Das Modell lädt einmal vor der Schleife, dann folgen die Batches."}},
{t:{ru:"Включить на кластере Photon",en:"Turn on Photon on the cluster",de:"Photon auf dem Cluster aktivieren"},ok:false,why:{ru:"Photon не ускоряет pandas UDF.",en:"Photon does not speed up pandas UDFs.",de:"Photon beschleunigt pandas UDFs nicht."}}],
sum:{ru:"Signature: <code>Iterator[pd.Series] -&gt; Iterator[pd.Series]</code>.",en:"Signature: <code>Iterator[pd.Series] -&gt; Iterator[pd.Series]</code>.",de:"Signatur: <code>Iterator[pd.Series] -&gt; Iterator[pd.Series]</code>."}}],
sources:["https://docs.databricks.com/aws/en/machine-learning/automl-hyperparam-tuning/optuna",
"https://docs.databricks.com/aws/en/machine-learning/ray/spark-ray-overview",
"https://docs.databricks.com/aws/en/machine-learning/train-model/distributed-training/",
"https://docs.databricks.com/aws/en/machine-learning/train-model/mllib",
"https://docs.databricks.com/aws/en/machine-learning/databricks-runtime-ml",
"https://docs.databricks.com/aws/en/pandas/pandas-function-apis",
"https://docs.databricks.com/aws/en/udf/pandas",
"https://spark.apache.org/docs/latest/ml-tuning.html",
"https://spark.apache.org/docs/latest/ml-features.html",
"https://spark.apache.org/docs/latest/mllib-ensembles.html",
"https://spark.apache.org/docs/latest/mllib-decision-tree.html"]},

{id:"mlops",w:"0-1g 1-2g 2-3h",
ru:{g:"ML",t:"MLOps: в production едет код",s:"file 0 0 n код в Git;gate 1 0 h тесты staging;srv 2 0 g обучение prod;tag 2 1 h Challenger",
f:["Deploy code: из dev в staging и prod переносят код, а модель учится в каждой среде заново",
"Deploy models: модель учат один раз и копируют. Подходит, когда обучение очень дорогое",
"Unit tests проверяют функции. Integration tests запускают весь pipeline в staging: признаки, обучение, inference, мониторинг",
"Переобучение начинают с расписания. Запуск по сигналу мониторинга добавляют, когда он нужен"],
e:[["Unit test признака",
`функция ratio в features.py
риск: деление на ноль`,
`def ratio(amount, avg):
    if not avg:
        return 0.0
    return amount / avg

def test_ratio():
    assert ratio(900, 60) == 15.0

def test_ratio_without_history():
    assert ratio(900, 0) == 0.0
    assert ratio(900, None) == 0.0`,
`pytest: 2 passed
кластер не нужен, тест идёт секунды
CI запускает его на каждый pull request
тест падает: merge закрыт`],
["Один bundle, три среды",
`один код
staging: 1% строк, проверка pipeline
prod: все данные, каждый понедельник`,
`variables:
  catalog: {default: dev}
  sample: {default: "0.01"}
targets:
  staging:
    variables: {catalog: staging}
  prod:
    mode: production
    variables: {catalog: prod, sample: "1.0"}
resources:
  jobs:
    retrain:
      name: churn-retrain
      schedule:
        quartz_cron_expression: "0 0 5 ? * MON"
        timezone_id: UTC
      parameters:
        - {name: catalog, default: "\${var.catalog}"}
        - {name: sample, default: "\${var.sample}"}
      tasks:
        - task_key: train
          notebook_task: {notebook_path: ./train.py}`,
`databricks bundle deploy -t staging
  модель staging.ml.churn на 1% данных
databricks bundle deploy -t prod
  модель prod.ml.churn на всех данных
в prod приехал код, а не файл модели`],
["Проверка перед выпуском",
`job: train -> validate -> deploy
новая версия 8, Champion: версия 7
в сегменте new_users мало данных`,
`v = dbutils.jobs.taskValues.get(
    taskKey="train", key="version")
new = f1_by_segment(f"models:/{name}/{v}")
old = f1_by_segment(f"models:/{name}@Champion")

bad = [s for s in old if new[s] < old[s] - 0.02]
client.set_model_version_tag(
    name, v, "validation_status",
    "failed" if bad else "passed")
if bad:
    raise ValueError(f"worse on {bad}")
client.set_registered_model_alias(
    name, "Challenger", v)`,
`           old   new
all        0.78  0.81
new_users  0.66  0.52
ValueError: worse on ['new_users']
tag failed, deploy не запустился
средняя метрика скрыла бы провал сегмента`]],
z:["Deployment job модели запускается с правами владельца модели. Владельцем сделайте service principal с минимумом прав",
"Модель из notebook нельзя повторить, если код не в Git, а данные не записаны в run",
"Staging должен быть похож на prod. Для скорости уменьшают данные и число итераций, но не шаги pipeline"]},
en:{g:"ML",t:"MLOps: code goes to production",s:"file 0 0 n code in Git;gate 1 0 h staging tests;srv 2 0 g prod training;tag 2 1 h Challenger",
f:["Deploy code: code moves from dev to staging and prod, the model is trained again in each environment",
"Deploy models: the model is trained once and copied. Fits when training is very expensive",
"Unit tests check functions. Integration tests run the whole pipeline in staging: features, training, inference, monitoring",
"Start retraining on a schedule. Add triggers from monitoring when you need them"],
e:[["Unit test for a feature",
`function ratio in features.py
risk: division by zero`,
`def ratio(amount, avg):
    if not avg:
        return 0.0
    return amount / avg

def test_ratio():
    assert ratio(900, 60) == 15.0

def test_ratio_without_history():
    assert ratio(900, 0) == 0.0
    assert ratio(900, None) == 0.0`,
`pytest: 2 passed
no cluster needed, runs in seconds
CI runs it on every pull request
test fails: merge is blocked`],
["One bundle, three environments",
`one code base
staging: 1% of rows, checks the pipeline
prod: all data, every Monday`,
`variables:
  catalog: {default: dev}
  sample: {default: "0.01"}
targets:
  staging:
    variables: {catalog: staging}
  prod:
    mode: production
    variables: {catalog: prod, sample: "1.0"}
resources:
  jobs:
    retrain:
      name: churn-retrain
      schedule:
        quartz_cron_expression: "0 0 5 ? * MON"
        timezone_id: UTC
      parameters:
        - {name: catalog, default: "\${var.catalog}"}
        - {name: sample, default: "\${var.sample}"}
      tasks:
        - task_key: train
          notebook_task: {notebook_path: ./train.py}`,
`databricks bundle deploy -t staging
  model staging.ml.churn on 1% of the data
databricks bundle deploy -t prod
  model prod.ml.churn on all data
prod received code, not a model file`],
["A check before release",
`job: train -> validate -> deploy
new version 8, Champion: version 7
the segment new_users has little data`,
`v = dbutils.jobs.taskValues.get(
    taskKey="train", key="version")
new = f1_by_segment(f"models:/{name}/{v}")
old = f1_by_segment(f"models:/{name}@Champion")

bad = [s for s in old if new[s] < old[s] - 0.02]
client.set_model_version_tag(
    name, v, "validation_status",
    "failed" if bad else "passed")
if bad:
    raise ValueError(f"worse on {bad}")
client.set_registered_model_alias(
    name, "Challenger", v)`,
`           old   new
all        0.78  0.81
new_users  0.66  0.52
ValueError: worse on ['new_users']
tag failed, deploy did not start
the average metric would hide this segment`]],
z:["A model deployment job runs with the model owner's rights. Make a service principal with minimal rights the owner",
"A notebook model cannot be reproduced if the code is not in Git and the data is not logged in the run",
"Staging should resemble prod. To save time reduce data and iterations, not pipeline steps"]},
de:{g:"ML",t:"MLOps: Der Code geht in Produktion",s:"file 0 0 n Code in Git;gate 1 0 h Staging-Tests;srv 2 0 g Prod-Training;tag 2 1 h Challenger",
f:["Deploy Code: Der Code wandert von dev nach staging und prod, das Modell lernt in jeder Umgebung neu",
"Deploy Models: Das Modell lernt einmal und wird kopiert. Passt bei sehr teurem Training",
"Unit Tests prüfen Funktionen. Integration Tests starten in staging die ganze Pipeline: Features, Training, Inference, Monitoring",
"Retraining beginnt nach Zeitplan. Auslöser aus dem Monitoring kommen dazu, wenn nötig"],
e:[["Unit Test für ein Feature",
`Funktion ratio in features.py
Risiko: Division durch null`,
`def ratio(amount, avg):
    if not avg:
        return 0.0
    return amount / avg

def test_ratio():
    assert ratio(900, 60) == 15.0

def test_ratio_without_history():
    assert ratio(900, 0) == 0.0
    assert ratio(900, None) == 0.0`,
`pytest: 2 passed
kein Cluster nötig, dauert Sekunden
CI startet ihn bei jedem Pull Request
Test rot: Merge gesperrt`],
["Ein Bundle, drei Umgebungen",
`ein Code
staging: 1% der Zeilen, prüft die Pipeline
prod: alle Daten, jeden Montag`,
`variables:
  catalog: {default: dev}
  sample: {default: "0.01"}
targets:
  staging:
    variables: {catalog: staging}
  prod:
    mode: production
    variables: {catalog: prod, sample: "1.0"}
resources:
  jobs:
    retrain:
      name: churn-retrain
      schedule:
        quartz_cron_expression: "0 0 5 ? * MON"
        timezone_id: UTC
      parameters:
        - {name: catalog, default: "\${var.catalog}"}
        - {name: sample, default: "\${var.sample}"}
      tasks:
        - task_key: train
          notebook_task: {notebook_path: ./train.py}`,
`databricks bundle deploy -t staging
  Modell staging.ml.churn auf 1% der Daten
databricks bundle deploy -t prod
  Modell prod.ml.churn auf allen Daten
in prod kam Code an, keine Modelldatei`],
["Prüfung vor dem Release",
`Job: train -> validate -> deploy
neue Version 8, Champion: Version 7
im Segment new_users gibt es wenig Daten`,
`v = dbutils.jobs.taskValues.get(
    taskKey="train", key="version")
new = f1_by_segment(f"models:/{name}/{v}")
old = f1_by_segment(f"models:/{name}@Champion")

bad = [s for s in old if new[s] < old[s] - 0.02]
client.set_model_version_tag(
    name, v, "validation_status",
    "failed" if bad else "passed")
if bad:
    raise ValueError(f"worse on {bad}")
client.set_registered_model_alias(
    name, "Challenger", v)`,
`           old   new
all        0.78  0.81
new_users  0.66  0.52
ValueError: worse on ['new_users']
Tag failed, deploy startete nicht
der Durchschnitt hätte das Segment verdeckt`]],
z:["Ein Deployment Job läuft mit den Rechten des Modell-Owners. Owner sollte ein Service Principal mit Minimalrechten sein",
"Ein Notebook-Modell ist nicht reproduzierbar, wenn Code nicht in Git liegt und Daten nicht im Run stehen",
"Staging soll prod ähneln. Für Tempo weniger Daten und Iterationen nehmen, nicht weniger Schritte"]},
quiz:[{topic:"ML Professional",level:2,q:{ru:"У data scientists нет доступа к данным prod. Модель надо переобучать каждую неделю. Какой подход выбрать?",en:"Data scientists cannot access prod data. The model must be retrained every week. Which approach fits?",de:"Data Scientists haben keinen Zugriff auf prod-Daten. Das Modell soll wöchentlich neu lernen. Welcher Ansatz passt?"},code:null,options:[
{t:{ru:"Deploy code: pipeline обучения работает в prod",en:"Deploy code: the training pipeline runs in prod",de:"Deploy Code: Die Trainingspipeline läuft in prod"},ok:true,why:{ru:"Код проверен, а данные prod не покидают prod.",en:"The code is reviewed and prod data never leaves prod.",de:"Der Code ist geprüft, prod-Daten bleiben in prod."}},
{t:{ru:"Deploy models: учить в dev, копировать в prod",en:"Deploy models: train in dev, copy to prod",de:"Deploy Models: in dev trainieren, nach prod kopieren"},ok:false,why:{ru:"В dev нет нужных данных, а копию надо повторять каждую неделю.",en:"Dev lacks the data and the copy must be repeated weekly.",de:"In dev fehlen die Daten, und die Kopie wäre wöchentlich nötig."}},
{t:{ru:"Копировать данные prod в dev раз в неделю и учить там",en:"Copy prod data to dev once a week and train there",de:"prod-Daten wöchentlich nach dev kopieren und dort trainieren"},ok:false,why:{ru:"Это обходит запрет на доступ к данным.",en:"This works around the access restriction.",de:"Das umgeht die Zugriffssperre."}},
{t:{ru:"Запускать обучение вручную из notebook в prod",en:"Run training by hand from a notebook in prod",de:"Training manuell aus einem Notebook in prod starten"},ok:false,why:{ru:"Нет review, тестов и повторяемости.",en:"No review, no tests, not repeatable.",de:"Kein Review, keine Tests, nicht wiederholbar."}}],
sum:{ru:"Databricks рекомендует deploy code в большинстве случаев.",en:"Databricks recommends deploy code in most situations.",de:"Databricks empfiehlt in den meisten Fällen Deploy Code."}},
{topic:"ML Professional",level:2,q:{ru:"Что проверяет integration test для ML pipeline в staging?",en:"What does an integration test check for an ML pipeline in staging?",de:"Was prüft ein Integration Test für eine ML-Pipeline in staging?"},code:null,options:[
{t:{ru:"Одну функцию признака на трёх числах",en:"One feature function on three numbers",de:"Eine Feature-Funktion mit drei Zahlen"},ok:false,why:{ru:"Это unit test.",en:"That is a unit test.",de:"Das ist ein Unit Test."}},
{t:{ru:"Шаги от признаков до inference работают вместе",en:"Steps from features to inference work together",de:"Schritte von Features bis Inference laufen zusammen"},ok:true,why:{ru:"Так находят несовпадение схем, прав и версий.",en:"It finds mismatched schemas, privileges and versions.",de:"So findet man unpassende Schemas, Rechte und Versionen."}},
{t:{ru:"Модель загружается на временный endpoint и отвечает",en:"The model loads on a temporary endpoint and answers",de:"Das Modell lädt auf einem Test-Endpoint und antwortet"},ok:true,why:{ru:"Для real-time приложений serving тоже проверяют в staging.",en:"For real-time apps serving is tested in staging too.",de:"Bei Echtzeit-Apps testet man in staging auch das Serving."}},
{t:{ru:"Качество модели на всех данных production",en:"Model quality on all production data",de:"Die Modellqualität auf allen Produktionsdaten"},ok:false,why:{ru:"Это шаг validate в prod. В staging хватает малой выборки.",en:"That is the validate step in prod. Staging uses a small sample.",de:"Das ist der Schritt validate in prod. In staging reicht eine Stichprobe."}}],
sum:{ru:"Unit: одна функция. Integration: весь путь. Validation: качество новой версии.",en:"Unit: one function. Integration: the whole path. Validation: quality of the new version.",de:"Unit: eine Funktion. Integration: der ganze Weg. Validation: Qualität der neuen Version."}},
{topic:"ML Professional",level:3,q:{ru:"Нужно: каждая новая версия модели сама проходит оценку, ждёт одобрения человека и попадает на endpoint. Что использовать?",en:"Needed: every new model version is evaluated automatically, waits for human approval and goes to the endpoint. What to use?",de:"Gesucht: Jede neue Modellversion wird automatisch bewertet, wartet auf Freigabe und geht auf den Endpoint. Was nutzen?"},code:null,options:[
{t:{ru:"Webhook модели в Unity Catalog",en:"A model webhook in Unity Catalog",de:"Einen Modell-Webhook in Unity Catalog"},ok:false,why:{ru:"Webhooks для моделей там не поддерживаются.",en:"Model webhooks are not supported there.",de:"Modell-Webhooks werden dort nicht unterstützt."}},
{t:{ru:"Deployment job, привязанный к модели",en:"A deployment job connected to the model",de:"Einen Deployment Job am Modell"},ok:true,why:{ru:"Он стартует при новой версии и получает model_name и model_version.",en:"It starts on a new version and receives model_name and model_version.",de:"Er startet bei neuer Version und bekommt model_name und model_version."}},
{t:{ru:"Стадия Staging с переходом в Production",en:"Stage Staging with a transition to Production",de:"Stage Staging mit Wechsel nach Production"},ok:false,why:{ru:"В Unity Catalog стадий нет.",en:"Unity Catalog has no stages.",de:"Unity Catalog kennt keine Stages."}},
{t:{ru:"Autologging с параметром одобрения",en:"Autologging with an approval parameter",de:"Autologging mit einem Freigabe-Parameter"},ok:false,why:{ru:"Autologging только записывает runs.",en:"Autologging only records runs.",de:"Autologging zeichnet nur Runs auf."}}],
sum:{ru:"Шаги: evaluation, approval, deployment. Первый запуск падает на approval, и это нормально.",en:"Steps: evaluation, approval, deployment. The first run fails at approval, and that is expected.",de:"Schritte: Evaluation, Approval, Deployment. Der erste Lauf scheitert am Approval, das ist normal."}},
{topic:"ML Professional",level:2,q:{ru:"С чего начать автоматическое переобучение, если новые метки приходят раз в неделю?",en:"How should automated retraining start if new labels arrive once a week?",de:"Womit beginnt man das automatische Retraining, wenn neue Labels wöchentlich kommen?"},code:null,options:[
{t:{ru:"С job по расписанию раз в неделю",en:"With a job on a weekly schedule",de:"Mit einem Job nach wöchentlichem Zeitplan"},ok:true,why:{ru:"Простой старт, данные как раз обновляются с этим ритмом.",en:"A simple start that matches the rhythm of the data.",de:"Ein einfacher Start im Rhythmus der Daten."}},
{t:{ru:"С запуска после каждого запроса к модели",en:"With a run after every model request",de:"Mit einem Lauf nach jeder Anfrage ans Modell"},ok:false,why:{ru:"Без новых меток учить нечему.",en:"Without new labels there is nothing to learn.",de:"Ohne neue Labels gibt es nichts zu lernen."}},
{t:{ru:"С ручного запуска, когда пожалуются клиенты",en:"With a manual run when customers complain",de:"Mit manuellem Start, wenn sich Kunden beschweren"},ok:false,why:{ru:"Это не автоматизация, и реакция запоздает.",en:"This is not automation and reacts late.",de:"Das ist keine Automatisierung und kommt zu spät."}},
{t:{ru:"С запуска при любом изменении любого признака",en:"With a run on any change of any feature",de:"Mit einem Lauf bei jeder Änderung eines Features"},ok:false,why:{ru:"Не каждый сдвиг портит модель, запусков будет слишком много.",en:"Not every shift hurts the model, and runs pile up.",de:"Nicht jede Verschiebung schadet, es gäbe zu viele Läufe."}}],
sum:{ru:"Сначала расписание, затем SQL alert, который запускает обучение.",en:"First a schedule, then a SQL alert that starts training.",de:"Erst ein Zeitplan, dann ein SQL Alert, der das Training startet."}}],
sources:["https://docs.databricks.com/aws/en/machine-learning/mlops/deployment-patterns",
"https://docs.databricks.com/aws/en/machine-learning/mlops/mlops-workflow",
"https://docs.databricks.com/aws/en/machine-learning/mlops/mlops-stacks",
"https://docs.databricks.com/aws/en/machine-learning/mlops/ci-cd-for-ml",
"https://docs.databricks.com/aws/en/mlflow/deployment-job",
"https://docs.databricks.com/aws/en/dev-tools/bundles/mlops-stacks",
"https://docs.databricks.com/aws/en/dev-tools/bundles/deployment-modes",
"https://docs.databricks.com/aws/en/dev-tools/bundles/resources",
"https://docs.databricks.com/aws/en/jobs/task-values",
"https://docs.databricks.com/aws/en/machine-learning/manage-model-lifecycle/"]},

{id:"serving",w:"0-1 1-2g 1-3h",
ru:{g:"ML",t:"Model Serving и безопасный выпуск",s:"user 0 0 n приложение;gate 1 0 h endpoint;srv 2 0 g v7: 90%;srv 2 1 h v8: 10%",
f:["Batch дешевле, когда ответ можно посчитать заранее. Endpoint нужен, когда ответ ждут сразу",
"Endpoint держит один или несколько served entities. Доли трафика в сумме дают 100",
"Обновление без простоя: старая версия отвечает, пока новая не готова",
"PyFunc упаковывает любой Python-код: <code>load_context</code> один раз, <code>predict</code> на каждый запрос"],
e:[["Модель с подготовкой внутри",
`classifier.joblib учили на log(amount)
приложение шлёт обычный amount`,
`class Fraud(mlflow.pyfunc.PythonModel):
    def load_context(self, context):
        self.m = joblib.load(
            context.artifacts["clf"])

    def predict(self, context, model_input):
        x = np.log1p(model_input[["amount"]])
        p = self.m.predict_proba(x)[:, 1]
        return pd.DataFrame({"score": p,
            "label": np.where(p > 0.5, "fraud", "ok")})

mlflow.pyfunc.log_model(name="model",
    python_model=Fraud(),
    artifacts={"clf": "/tmp/classifier.joblib"},
    input_example=pd.DataFrame({"amount": [25.0]}),
    registered_model_name="prod.ml.fraud")`,
`amount 25.0    -> ok
amount 4800.0  -> fraud
файл модели читается один раз, при загрузке
логарифм считает сама модель:
приложение не может про него забыть`],
["Canary: 10% трафика",
`endpoint fraud: v7 получает 100%
новая v8 готова
хотим рискнуть только десятой частью`,
`def entity(v):
    return {"name": f"v{v}",
            "entity_name": "prod.ml.fraud",
            "entity_version": str(v),
            "workload_size": "Small",
            "scale_to_zero_enabled": False}

client = get_deploy_client("databricks")
client.update_endpoint_config(endpoint="fraud",
  config={
    "served_entities": [entity(7), entity(8)],
    "traffic_config": {"routes": [
      {"served_entity_name": "v7",
       "traffic_percentage": 90},
      {"served_entity_name": "v8",
       "traffic_percentage": 10}]}})`,
`пока v8 грузится, на всё отвечает v7
потом примерно 10% запросов идёт в v8
заголовок served-model-name: кто ответил
дальше 50/50, потом 0/100 и удалить v7
проблема: вернуть 100% на v7`],
["Blue-green и расчёт мощности",
`пик 300 запросов в секунду
модель отвечает за 0.05 с
смешивать ответы двух версий нельзя`,
`concurrency = 300 * 0.05 = 15 -> 16

шаг 1: blue v7 100%, green v8 0%
шаг 2: тест green напрямую
  POST /serving-endpoints/fraud
       /served-models/v8/invocations
шаг 3: blue 0%, green 100%
шаг 4: удалить blue`,
`concurrency задают шагом 4: берём 16
при 0% версия v8 доступна по своему URL
переключение разом, откат тем же путём
цена: обе версии занимают compute`]],
z:["Обновление заменяет всю конфигурацию. Забыли <code>scale_to_zero_enabled</code> или модель: настройка сбросится, модель исчезнет",
"Перенос alias не меняет endpoint. У него указан номер версии, обновлять надо отдельно",
"Scale to zero экономит деньги, но первый запрос после паузы ждёт загрузку модели"]},
en:{g:"ML",t:"Model Serving and a safe rollout",s:"user 0 0 n app;gate 1 0 h endpoint;srv 2 0 g v7: 90%;srv 2 1 h v8: 10%",
f:["Batch is cheaper when answers can be computed ahead. An endpoint is for answers needed right away",
"An endpoint holds one or more served entities. Their traffic shares add up to 100",
"Updates have no downtime: the old version answers until the new one is ready",
"PyFunc packages any Python code: <code>load_context</code> once, <code>predict</code> on every request"],
e:[["A model with preparation inside",
`classifier.joblib learned on log(amount)
the app sends the plain amount`,
`class Fraud(mlflow.pyfunc.PythonModel):
    def load_context(self, context):
        self.m = joblib.load(
            context.artifacts["clf"])

    def predict(self, context, model_input):
        x = np.log1p(model_input[["amount"]])
        p = self.m.predict_proba(x)[:, 1]
        return pd.DataFrame({"score": p,
            "label": np.where(p > 0.5, "fraud", "ok")})

mlflow.pyfunc.log_model(name="model",
    python_model=Fraud(),
    artifacts={"clf": "/tmp/classifier.joblib"},
    input_example=pd.DataFrame({"amount": [25.0]}),
    registered_model_name="prod.ml.fraud")`,
`amount 25.0    -> ok
amount 4800.0  -> fraud
the model file is read once, at load time
the model computes the logarithm itself:
the app cannot forget it`],
["Canary: 10% of traffic",
`endpoint fraud: v7 gets 100%
the new v8 is ready
we want to risk only a tenth`,
`def entity(v):
    return {"name": f"v{v}",
            "entity_name": "prod.ml.fraud",
            "entity_version": str(v),
            "workload_size": "Small",
            "scale_to_zero_enabled": False}

client = get_deploy_client("databricks")
client.update_endpoint_config(endpoint="fraud",
  config={
    "served_entities": [entity(7), entity(8)],
    "traffic_config": {"routes": [
      {"served_entity_name": "v7",
       "traffic_percentage": 90},
      {"served_entity_name": "v8",
       "traffic_percentage": 10}]}})`,
`while v8 loads, v7 answers everything
then about 10% of requests go to v8
header served-model-name: who answered
next 50/50, then 0/100 and remove v7
a problem: move 100% back to v7`],
["Blue-green and sizing",
`peak: 300 requests per second
the model answers in 0.05 s
answers of two versions must not mix`,
`concurrency = 300 * 0.05 = 15 -> 16

step 1: blue v7 100%, green v8 0%
step 2: test green directly
  POST /serving-endpoints/fraud
       /served-models/v8/invocations
step 3: blue 0%, green 100%
step 4: remove blue`,
`concurrency goes in steps of 4: take 16
at 0% v8 is reachable at its own URL
one switch for everyone, rollback the same way
the price: both versions use compute`]],
z:["An update replaces the whole config. Leave out <code>scale_to_zero_enabled</code> or a model and it is reset or gone",
"Moving an alias does not change the endpoint. It names a version number and needs its own update",
"Scale to zero saves money, but the first request after a pause waits for the model to load"]},
de:{g:"ML",t:"Model Serving und sicherer Rollout",s:"user 0 0 n App;gate 1 0 h Endpoint;srv 2 0 g v7: 90%;srv 2 1 h v8: 10%",
f:["Batch ist günstiger, wenn man vorab rechnen kann. Ein Endpoint ist für sofortige Antworten",
"Ein Endpoint hält ein oder mehrere Served Entities. Ihre Traffic-Anteile ergeben 100",
"Updates ohne Ausfall: Die alte Version antwortet, bis die neue bereit ist",
"PyFunc verpackt beliebigen Python-Code: <code>load_context</code> einmal, <code>predict</code> bei jeder Anfrage"],
e:[["Modell mit eingebauter Vorbereitung",
`classifier.joblib lernte auf log(amount)
die App sendet den normalen amount`,
`class Fraud(mlflow.pyfunc.PythonModel):
    def load_context(self, context):
        self.m = joblib.load(
            context.artifacts["clf"])

    def predict(self, context, model_input):
        x = np.log1p(model_input[["amount"]])
        p = self.m.predict_proba(x)[:, 1]
        return pd.DataFrame({"score": p,
            "label": np.where(p > 0.5, "fraud", "ok")})

mlflow.pyfunc.log_model(name="model",
    python_model=Fraud(),
    artifacts={"clf": "/tmp/classifier.joblib"},
    input_example=pd.DataFrame({"amount": [25.0]}),
    registered_model_name="prod.ml.fraud")`,
`amount 25.0    -> ok
amount 4800.0  -> fraud
die Modelldatei wird einmal beim Laden gelesen
den Logarithmus rechnet das Modell selbst:
die App kann ihn nicht vergessen`],
["Canary: 10% des Traffics",
`Endpoint fraud: v7 bekommt 100%
die neue v8 ist fertig
riskieren wollen wir nur ein Zehntel`,
`def entity(v):
    return {"name": f"v{v}",
            "entity_name": "prod.ml.fraud",
            "entity_version": str(v),
            "workload_size": "Small",
            "scale_to_zero_enabled": False}

client = get_deploy_client("databricks")
client.update_endpoint_config(endpoint="fraud",
  config={
    "served_entities": [entity(7), entity(8)],
    "traffic_config": {"routes": [
      {"served_entity_name": "v7",
       "traffic_percentage": 90},
      {"served_entity_name": "v8",
       "traffic_percentage": 10}]}})`,
`während v8 lädt, antwortet v7 auf alles
danach gehen etwa 10% an v8
Header served-model-name: wer geantwortet hat
dann 50/50, dann 0/100 und v7 entfernen
bei Problemen: 100% zurück auf v7`],
["Blue-Green und Dimensionierung",
`Spitze: 300 Anfragen pro Sekunde
das Modell antwortet in 0.05 s
Antworten zweier Versionen nicht mischen`,
`concurrency = 300 * 0.05 = 15 -> 16

Schritt 1: blue v7 100%, green v8 0%
Schritt 2: green direkt testen
  POST /serving-endpoints/fraud
       /served-models/v8/invocations
Schritt 3: blue 0%, green 100%
Schritt 4: blue entfernen`,
`concurrency in Viererschritten: also 16
bei 0% ist v8 über die eigene URL erreichbar
ein Umschalten für alle, Rollback genauso
der Preis: beide Versionen belegen Compute`]],
z:["Ein Update ersetzt die ganze Config. Fehlt <code>scale_to_zero_enabled</code> oder ein Modell, ist es zurückgesetzt oder weg",
"Ein verschobener Alias ändert den Endpoint nicht. Dort steht eine Versionsnummer, er braucht ein eigenes Update",
"Scale to Zero spart Geld, aber die erste Anfrage nach einer Pause wartet auf das Laden"]},
quiz:[{topic:"ML Professional",level:2,q:{ru:"Новую версию хотят дать малой доле пользователей и расширять, если ошибок нет. Как это называется и где настроить?",en:"A new version should reach a small share of users and grow if there are no errors. What is it called and where is it set?",de:"Eine neue Version soll wenige Nutzer erreichen und wachsen, wenn Fehler ausbleiben. Wie heißt das und wo stellt man es ein?"},code:null,options:[
{t:{ru:"Blue-green, через alias модели",en:"Blue-green, with a model alias",de:"Blue-Green, über einen Modell-Alias"},ok:false,why:{ru:"Blue-green переключает всех сразу, alias на endpoint не влияет.",en:"Blue-green switches everyone at once, and an alias does not affect the endpoint.",de:"Blue-Green schaltet alle auf einmal um, ein Alias wirkt nicht auf den Endpoint."}},
{t:{ru:"Canary, через <code>traffic_config</code> endpoint",en:"Canary, with the endpoint's <code>traffic_config</code>",de:"Canary, über <code>traffic_config</code> am Endpoint"},ok:true,why:{ru:"Долю новой версии поднимают шагами.",en:"The share of the new version grows in steps.",de:"Der Anteil der neuen Version steigt schrittweise."}},
{t:{ru:"Canary, через два разных endpoint в коде",en:"Canary, with two endpoints in the app code",de:"Canary, über zwei Endpoints im App-Code"},ok:false,why:{ru:"Можно, но делить трафик умеет сам endpoint.",en:"Possible, but the endpoint can split traffic itself.",de:"Möglich, aber der Endpoint teilt den Traffic selbst."}},
{t:{ru:"Batch scoring, через расписание job",en:"Batch scoring, with a job schedule",de:"Batch Scoring, über den Zeitplan eines Jobs"},ok:false,why:{ru:"Это другой способ inference, а не выпуск версии.",en:"That is another way of inference, not a rollout.",de:"Das ist eine andere Art Inference, kein Rollout."}}],
sum:{ru:"Canary: доля растёт. Blue-green: одно переключение. A/B test: сравнить две версии по метрике.",en:"Canary: the share grows. Blue-green: one switch. A/B test: compare two versions by a metric.",de:"Canary: Der Anteil wächst. Blue-Green: ein Umschalten. A/B-Test: zwei Versionen per Metrik vergleichen."}},
{topic:"ML Professional",level:3,q:{ru:"Endpoint обслуживает v7 и v8. Скрипт отправил <code>update_endpoint_config</code> только с v8 и без <code>workload_type</code>. Раньше был GPU. Что будет?",en:"An endpoint serves v7 and v8. A script sent <code>update_endpoint_config</code> with v8 only and no <code>workload_type</code>. It was GPU before. What happens?",de:"Ein Endpoint bedient v7 und v8. Ein Skript sendet <code>update_endpoint_config</code> nur mit v8, ohne <code>workload_type</code>. Vorher war es GPU. Was passiert?"},code:null,options:[
{t:{ru:"v7 перестанет отвечать после обновления",en:"v7 stops serving after the update",de:"v7 antwortet nach dem Update nicht mehr"},ok:true,why:{ru:"Модель, которой нет в запросе, убирают.",en:"A model left out of the request is removed.",de:"Ein Modell, das in der Anfrage fehlt, wird entfernt."}},
{t:{ru:"v8 будет работать на CPU, а не на GPU",en:"v8 will run on CPU instead of GPU",de:"v8 läuft danach auf CPU statt auf GPU"},ok:true,why:{ru:"Пропущенная настройка получает значение по умолчанию.",en:"A missing setting gets its default value.",de:"Eine fehlende Einstellung bekommt den Standardwert."}},
{t:{ru:"GPU останется: прошлое значение сохранится",en:"GPU stays: the previous value is kept",de:"GPU bleibt: Der alte Wert wird behalten"},ok:false,why:{ru:"Запрос не дополняет старую конфигурацию, а заменяет.",en:"The request replaces the old config, it does not patch it.",de:"Die Anfrage ersetzt die alte Config, sie ergänzt sie nicht."}},
{t:{ru:"Endpoint упадёт сразу, до готовности v8",en:"The endpoint goes down until v8 is ready",de:"Der Endpoint fällt aus, bis v8 bereit ist"},ok:false,why:{ru:"Старая конфигурация работает, пока новая не готова.",en:"The old config serves until the new one is ready.",de:"Die alte Config läuft, bis die neue bereit ist."}}],
sum:{ru:"Сначала прочитайте текущую конфигурацию, измените её и отправьте целиком.",en:"Read the current config first, change it and send all of it.",de:"Erst die aktuelle Config lesen, ändern und vollständig senden."}},
{topic:"ML Professional",level:2,q:{ru:"Раз в сутки нужны прогнозы для 40 млн клиентов, их читает dashboard. Что выбрать?",en:"Once a day forecasts are needed for 40 million customers, a dashboard reads them. What to choose?",de:"Einmal täglich braucht man Prognosen für 40 Mio. Kunden, ein Dashboard liest sie. Was wählen?"},code:null,options:[
{t:{ru:"CPU endpoint с масштабом Large",en:"A CPU endpoint of size Large",de:"CPU-Endpoint in der Größe Large"},ok:false,why:{ru:"Endpoint платят ради быстрых ответов, здесь они не нужны.",en:"You pay an endpoint for fast answers, not needed here.",de:"Man zahlt den Endpoint für schnelle Antworten, hier unnötig."}},
{t:{ru:"GPU endpoint со scale to zero на ночь",en:"A GPU endpoint with scale to zero at night",de:"GPU-Endpoint mit Scale to Zero nachts"},ok:false,why:{ru:"40 млн REST-запросов ради одной таблицы.",en:"40 million REST requests just to fill one table.",de:"40 Mio. REST-Anfragen für eine einzige Tabelle."}},
{t:{ru:"Batch job, который пишет в Delta table",en:"A batch job that writes to a Delta table",de:"Batch-Job, der in eine Delta Table schreibt"},ok:true,why:{ru:"Модель с alias Champion считает всё параллельно в Spark.",en:"The Champion model scores everything in parallel on Spark.",de:"Das Champion-Modell rechnet alles parallel in Spark."}},
{t:{ru:"Online store с режимом CONTINUOUS",en:"An online store in CONTINUOUS mode",de:"Online Store im Modus CONTINUOUS"},ok:false,why:{ru:"Он отдаёт признаки, а не считает прогнозы.",en:"It serves features, it does not compute forecasts.",de:"Er liefert Features, berechnet aber keine Prognosen."}}],
sum:{ru:"Высокий throughput без спешки: batch. Ответ за миллисекунды: endpoint.",en:"High throughput without a rush: batch. Answers in milliseconds: endpoint.",de:"Hoher Durchsatz ohne Eile: Batch. Antwort in Millisekunden: Endpoint."}},
{topic:"ML Professional",level:3,q:{ru:"Custom PyFunc отвечает 4 секунды. В <code>predict</code> есть <code>joblib.load</code> файла на 1 ГБ. Как ускорить?",en:"A custom PyFunc answers in 4 seconds. Its <code>predict</code> calls <code>joblib.load</code> on a 1 GB file. How to speed it up?",de:"Ein Custom PyFunc antwortet in 4 Sekunden. In <code>predict</code> steht <code>joblib.load</code> für eine 1-GB-Datei. Wie wird es schneller?"},code:null,options:[
{t:{ru:"Перенести загрузку в <code>load_context</code>",en:"Move the load into <code>load_context</code>",de:"Das Laden nach <code>load_context</code> verschieben"},ok:true,why:{ru:"Этот метод работает один раз, при загрузке модели.",en:"This method runs once, when the model loads.",de:"Diese Methode läuft einmal beim Laden des Modells."}},
{t:{ru:"Увеличить concurrency endpoint до 64",en:"Raise the endpoint concurrency to 64",de:"Die Concurrency des Endpoints auf 64 erhöhen"},ok:false,why:{ru:"Каждый запрос всё равно будет читать файл.",en:"Every request would still read the file.",de:"Jede Anfrage würde die Datei weiter lesen."}},
{t:{ru:"Включить на endpoint scale to zero",en:"Turn on scale to zero for the endpoint",de:"Am Endpoint Scale to Zero aktivieren"},ok:false,why:{ru:"Это добавит ожидание после паузы.",en:"This adds waiting time after a pause.",de:"Das bringt zusätzliche Wartezeit nach Pausen."}},
{t:{ru:"Записать модель без <code>input_example</code>",en:"Log the model without <code>input_example</code>",de:"Das Modell ohne <code>input_example</code> loggen"},ok:false,why:{ru:"Пропадёт signature, а скорость не изменится.",en:"The signature is lost and the speed stays the same.",de:"Die Signature fehlt dann, das Tempo bleibt gleich."}}],
sum:{ru:"Тяжёлое и общее для всех запросов: <code>load_context</code>. Логика запроса: <code>predict</code>.",en:"Heavy and shared by all requests: <code>load_context</code>. Request logic: <code>predict</code>.",de:"Schweres und Gemeinsames: <code>load_context</code>. Logik der Anfrage: <code>predict</code>."}}],
sources:["https://docs.databricks.com/aws/en/machine-learning/model-serving/custom-models",
"https://docs.databricks.com/aws/en/machine-learning/model-serving/serve-multiple-models-to-serving-endpoint",
"https://docs.databricks.com/aws/en/machine-learning/model-serving/update-endpoint-configuration",
"https://docs.databricks.com/aws/en/machine-learning/model-serving/deploy-custom-python-code",
"https://docs.databricks.com/aws/en/machine-learning/model-serving/create-manage-serving-endpoints",
"https://docs.databricks.com/aws/en/machine-learning/model-serving/production-optimization",
"https://docs.databricks.com/aws/en/machine-learning/model-serving/model-serving-promote-endpoints",
"https://docs.databricks.com/aws/en/machine-learning/mlops/mlops-workflow"]},

{id:"drift",w:"0-1 1-2 2-3h",
ru:{g:"ML",t:"Мониторинг: данные и модель меняются",s:"srv 0 0 n endpoint;log 1 0 n запросы, ответы;db 2 0 g метрики drift;tag 2 1 h alert",
f:["Lakehouse Monitoring теперь называется data profiling и входит в Data quality monitoring",
"Три типа профиля: TimeSeries по времени, InferenceLog для модели, Snapshot для всей таблицы",
"Результат: таблицы <code>_profile_metrics</code> и <code>_drift_metrics</code> плюс dashboard",
"Data drift: изменились входы. Concept drift: изменилось само явление, например схемы мошенников. Проверяйте по свежим меткам"],
e:[["Что считается drift",
`обучение: средний amount 60
эта неделя: средний amount 95
категории city те же`,
`SELECT column_name, avg_delta,
       population_stability_index AS psi,
       js_distance
FROM ml.mon.fraud_log_drift_metrics
WHERE drift_type = 'BASELINE'
  AND slice_key IS NULL
  AND column_name IN ('amount', 'city')
ORDER BY window.start DESC
LIMIT 2`,
`column  avg_delta  psi   js_distance
amount  35.0       0.31  null
city    null       null  0.02
PSI от 0.2: заметный сдвиг
PSI только для чисел, js_distance для категорий`],
["Из payload в таблицу для профиля",
`inference table endpoint: JSON в одной ячейке
настоящий ответ (fraud или нет)
приходит через 14 дней в chargebacks`,
`CREATE OR REPLACE TABLE ml.mon.fraud_log AS
SELECT p.request_time AS ts,
       p.served_entity_id AS model_id,
       p.request:dataframe_records[0].amount::double
         AS amount,
       p.response:predictions[0]::int AS pred,
       c.is_fraud AS label
FROM ml.mon.fraud_payload p
LEFT JOIN ml.silver.chargebacks c
  ON c.order_id = p.client_request_id
WHERE p.status_code = 200`,
`ts     model_id  amount  pred  label
01.03  v7        25.0    0     0
15.03  v7        4800.0  1     null
свежие строки ещё без label: drift уже виден,
а качество модели пока нет`],
["Профиль модели с baseline",
`ml.mon.fraud_log с ts, pred, label
baseline: validation set с теми же колонками
отдельно следим за суммами больше 1000`,
`cfg = DataProfilingConfig(
  output_schema_id=schema.schema_id,
  assets_dir=assets_dir,
  baseline_table_name="ml.mon.fraud_valid",
  slicing_exprs=["amount > 1000"],
  inference_log=InferenceLogConfig(
    problem_type=InferenceProblemType
      .INFERENCE_PROBLEM_TYPE_CLASSIFICATION,
    prediction_column="pred",
    label_column="label",
    model_id_column="model_id",
    timestamp_column="ts",
    granularities=[AggregationGranularity
      .AGGREGATION_GRANULARITY_1_DAY]))
w.data_quality.create_monitor(monitor=Monitor(
  object_type="table", object_id=table.table_id,
  data_profiling_config=cfg))`,
`метрики по дням, по версиям модели
и отдельно для amount > 1000
алерт 1: psi >= 0.2 -> разобраться
алерт 2: F1 ниже 0.70 -> job переобучения
первый профиль смотрит на 30 дней назад`]],
z:["Drift входов ещё не значит, что модель стала хуже. Сначала причина: сезон, ошибка в pipeline, новые клиенты",
"Без baseline есть только сравнение с прошлым окном. Медленный сдвиг оно почти не заметит",
"Без change data feed профиль TimeSeries и InferenceLog при каждом refresh читает всю таблицу"]},
en:{g:"ML",t:"Monitoring: data and models change",s:"srv 0 0 n endpoint;log 1 0 n requests, answers;db 2 0 g drift metrics;tag 2 1 h alert",
f:["Lakehouse Monitoring is now called data profiling and is part of Data quality monitoring",
"Three profile types: TimeSeries over time, InferenceLog for a model, Snapshot for a whole table",
"The result: tables <code>_profile_metrics</code> and <code>_drift_metrics</code> plus a dashboard",
"Data drift: the inputs changed. Concept drift: the thing you predict changed, such as fraud schemes. Check with fresh labels"],
e:[["What counts as drift",
`training: average amount 60
this week: average amount 95
city categories are the same`,
`SELECT column_name, avg_delta,
       population_stability_index AS psi,
       js_distance
FROM ml.mon.fraud_log_drift_metrics
WHERE drift_type = 'BASELINE'
  AND slice_key IS NULL
  AND column_name IN ('amount', 'city')
ORDER BY window.start DESC
LIMIT 2`,
`column  avg_delta  psi   js_distance
amount  35.0       0.31  null
city    null       null  0.02
PSI from 0.2: a significant shift
PSI is for numbers, js_distance for categories`],
["From payload to a profile table",
`the endpoint inference table: JSON in one cell
the real answer (fraud or not)
arrives 14 days later in chargebacks`,
`CREATE OR REPLACE TABLE ml.mon.fraud_log AS
SELECT p.request_time AS ts,
       p.served_entity_id AS model_id,
       p.request:dataframe_records[0].amount::double
         AS amount,
       p.response:predictions[0]::int AS pred,
       c.is_fraud AS label
FROM ml.mon.fraud_payload p
LEFT JOIN ml.silver.chargebacks c
  ON c.order_id = p.client_request_id
WHERE p.status_code = 200`,
`ts      model_id  amount  pred  label
01 Mar  v7        25.0    0     0
15 Mar  v7        4800.0  1     null
fresh rows have no label: drift is visible,
model quality is not yet`],
["A model profile with a baseline",
`ml.mon.fraud_log with ts, pred, label
baseline: validation set with the same columns
watch amounts above 1000 separately`,
`cfg = DataProfilingConfig(
  output_schema_id=schema.schema_id,
  assets_dir=assets_dir,
  baseline_table_name="ml.mon.fraud_valid",
  slicing_exprs=["amount > 1000"],
  inference_log=InferenceLogConfig(
    problem_type=InferenceProblemType
      .INFERENCE_PROBLEM_TYPE_CLASSIFICATION,
    prediction_column="pred",
    label_column="label",
    model_id_column="model_id",
    timestamp_column="ts",
    granularities=[AggregationGranularity
      .AGGREGATION_GRANULARITY_1_DAY]))
w.data_quality.create_monitor(monitor=Monitor(
  object_type="table", object_id=table.table_id,
  data_profiling_config=cfg))`,
`metrics by day, by model version
and separately for amount > 1000
alert 1: psi >= 0.2 -> investigate
alert 2: F1 below 0.70 -> retraining job
the first profile looks back 30 days`]],
z:["Input drift does not yet mean a worse model. First find the cause: season, pipeline bug, new customers",
"Without a baseline only the previous window is compared. A slow shift stays almost invisible",
"Without change data feed a TimeSeries or InferenceLog profile reads the whole table on each refresh"]},
de:{g:"ML",t:"Monitoring: Daten und Modelle ändern sich",s:"srv 0 0 n Endpoint;log 1 0 n Anfragen;db 2 0 g Drift-Metriken;tag 2 1 h Alert",
f:["Lakehouse Monitoring heißt jetzt Data Profiling und gehört zu Data Quality Monitoring",
"Drei Profiltypen: TimeSeries über die Zeit, InferenceLog fürs Modell, Snapshot für die ganze Tabelle",
"Ergebnis: Tabellen <code>_profile_metrics</code> und <code>_drift_metrics</code> plus Dashboard",
"Data Drift: Die Eingaben ändern sich. Concept Drift: Das Vorhergesagte selbst ändert sich, etwa Betrugsmuster. Mit neuen Labels prüfen"],
e:[["Was als Drift zählt",
`Training: amount im Schnitt 60
diese Woche: amount im Schnitt 95
city-Kategorien unverändert`,
`SELECT column_name, avg_delta,
       population_stability_index AS psi,
       js_distance
FROM ml.mon.fraud_log_drift_metrics
WHERE drift_type = 'BASELINE'
  AND slice_key IS NULL
  AND column_name IN ('amount', 'city')
ORDER BY window.start DESC
LIMIT 2`,
`column  avg_delta  psi   js_distance
amount  35.0       0.31  null
city    null       null  0.02
PSI ab 0.2: deutliche Verschiebung
PSI nur für Zahlen, js_distance für Kategorien`],
["Vom Payload zur Profiltabelle",
`Inference Table des Endpoints: JSON in einer Zelle
die echte Antwort (Betrug oder nicht)
kommt 14 Tage später in chargebacks`,
`CREATE OR REPLACE TABLE ml.mon.fraud_log AS
SELECT p.request_time AS ts,
       p.served_entity_id AS model_id,
       p.request:dataframe_records[0].amount::double
         AS amount,
       p.response:predictions[0]::int AS pred,
       c.is_fraud AS label
FROM ml.mon.fraud_payload p
LEFT JOIN ml.silver.chargebacks c
  ON c.order_id = p.client_request_id
WHERE p.status_code = 200`,
`ts      model_id  amount  pred  label
01.03.  v7        25.0    0     0
15.03.  v7        4800.0  1     null
neue Zeilen ohne Label: Drift ist sichtbar,
die Modellqualität noch nicht`],
["Modellprofil mit Baseline",
`ml.mon.fraud_log mit ts, pred, label
Baseline: Validation Set mit gleichen Spalten
Beträge über 1000 separat beobachten`,
`cfg = DataProfilingConfig(
  output_schema_id=schema.schema_id,
  assets_dir=assets_dir,
  baseline_table_name="ml.mon.fraud_valid",
  slicing_exprs=["amount > 1000"],
  inference_log=InferenceLogConfig(
    problem_type=InferenceProblemType
      .INFERENCE_PROBLEM_TYPE_CLASSIFICATION,
    prediction_column="pred",
    label_column="label",
    model_id_column="model_id",
    timestamp_column="ts",
    granularities=[AggregationGranularity
      .AGGREGATION_GRANULARITY_1_DAY]))
w.data_quality.create_monitor(monitor=Monitor(
  object_type="table", object_id=table.table_id,
  data_profiling_config=cfg))`,
`Metriken pro Tag, pro Modellversion
und separat für amount > 1000
Alert 1: psi >= 0.2 -> untersuchen
Alert 2: F1 unter 0.70 -> Retraining-Job
das erste Profil blickt 30 Tage zurück`]],
z:["Drift der Eingaben heißt noch nicht, dass das Modell schlechter ist. Erst die Ursache: Saison, Pipeline-Fehler, neue Kunden",
"Ohne Baseline wird nur mit dem vorigen Fenster verglichen. Langsame Verschiebungen fallen kaum auf",
"Ohne Change Data Feed liest ein TimeSeries- oder InferenceLog-Profil bei jedem Refresh die ganze Tabelle"]},
quiz:[{topic:"ML Professional",level:2,q:{ru:"Нужно следить за качеством модели по дням и по версиям. Какой тип профиля и какие колонки?",en:"Model quality must be tracked by day and by version. Which profile type and columns?",de:"Die Modellqualität soll pro Tag und Version beobachtet werden. Welcher Profiltyp und welche Spalten?"},code:null,options:[
{t:{ru:"Snapshot: primary key, прогноз и версия модели",en:"Snapshot: primary key, prediction and model version",de:"Snapshot: Primary Key, Vorhersage und Modellversion"},ok:false,why:{ru:"Snapshot не делит данные по времени и не считает качество модели.",en:"Snapshot has no time windows and no model quality metrics.",de:"Snapshot hat keine Zeitfenster und keine Metriken zur Modellqualität."}},
{t:{ru:"TimeSeries и колонка времени",en:"TimeSeries with a time column",de:"TimeSeries mit einer Zeitspalte"},ok:false,why:{ru:"Окна будут, но метрик качества модели нет.",en:"It has windows but no model quality metrics.",de:"Fenster gibt es, aber keine Metriken zur Modellqualität."}},
{t:{ru:"InferenceLog: время, прогноз, label, id модели",en:"InferenceLog: time, prediction, label, model id",de:"InferenceLog: Zeit, Vorhersage, Label, Modell-ID"},ok:true,why:{ru:"С label профиль считает precision, recall и F1 по версиям.",en:"With a label it computes precision, recall and F1 by version.",de:"Mit Label liefert es Precision, Recall und F1 pro Version."}},
{t:{ru:"Anomaly detection на схеме с таблицей",en:"Anomaly detection on the table's schema",de:"Anomaly Detection auf dem Schema der Tabelle"},ok:false,why:{ru:"Она следит за свежестью и полнотой таблиц.",en:"It watches freshness and completeness of tables.",de:"Sie überwacht Aktualität und Vollständigkeit von Tabellen."}}],
sum:{ru:"InferenceLog это TimeSeries плюс качество модели.",en:"InferenceLog is TimeSeries plus model quality.",de:"InferenceLog ist TimeSeries plus Modellqualität."}},
{topic:"ML Professional",level:3,q:{ru:"PSI признака <code>age</code> вырос до 0.25, а F1 по свежим меткам не изменился. Что сделать первым?",en:"The PSI of feature <code>age</code> rose to 0.25, but F1 on fresh labels did not change. What comes first?",de:"Der PSI des Features <code>age</code> stieg auf 0.25, F1 auf neuen Labels blieb gleich. Was zuerst?"},code:null,options:[
{t:{ru:"Сразу откатить модель на прошлую версию",en:"Roll the model back to the previous version",de:"Das Modell sofort auf die alte Version zurücksetzen"},ok:false,why:{ru:"Модель работает не хуже, откат ничего не чинит.",en:"The model is not worse, a rollback fixes nothing.",de:"Das Modell ist nicht schlechter, ein Rollback hilft nicht."}},
{t:{ru:"Найти причину сдвига и следить за метрикой",en:"Find the cause of the shift and watch the metric",de:"Ursache der Verschiebung finden, Metrik beobachten"},ok:true,why:{ru:"Сдвиг есть, но вред пока не доказан.",en:"There is a shift, but no proven harm yet.",de:"Es gibt eine Verschiebung, aber noch keinen Schaden."}},
{t:{ru:"Удалить признак <code>age</code> из запросов",en:"Remove feature <code>age</code> from the requests",de:"Das Feature <code>age</code> aus den Anfragen entfernen"},ok:false,why:{ru:"Модель ждёт этот вход, запросы начнут падать.",en:"The model expects this input, requests will fail.",de:"Das Modell erwartet diese Eingabe, Anfragen scheitern."}},
{t:{ru:"Поднять порог PSI, чтобы alert замолчал",en:"Raise the PSI threshold to silence the alert",de:"PSI-Schwelle anheben, damit der Alert schweigt"},ok:false,why:{ru:"Так вы пропустите следующий настоящий сдвиг.",en:"You would miss the next real shift.",de:"So übersehen Sie die nächste echte Verschiebung."}}],
sum:{ru:"Drift это сигнал разобраться. Переобучают, когда страдает качество.",en:"Drift is a signal to investigate. Retrain when quality suffers.",de:"Drift ist ein Signal zum Prüfen. Retraining, wenn die Qualität leidet."}},
{topic:"ML Professional",level:3,q:{ru:"Какие тесты drift таблица <code>_drift_metrics</code> считает для числовой колонки?",en:"Which drift tests does the <code>_drift_metrics</code> table compute for a numeric column?",de:"Welche Drift-Tests berechnet <code>_drift_metrics</code> für eine numerische Spalte?"},code:null,options:[
{t:{ru:"Kolmogorov-Smirnov: <code>ks_test</code>",en:"Kolmogorov-Smirnov: <code>ks_test</code>",de:"Kolmogorov-Smirnov: <code>ks_test</code>"},ok:true,why:{ru:"Сравнивает два числовых распределения и даёт p-value.",en:"It compares two numeric distributions and gives a p-value.",de:"Er vergleicht zwei numerische Verteilungen, mit p-Wert."}},
{t:{ru:"Расстояние <code>wasserstein_distance</code>",en:"Distance <code>wasserstein_distance</code>",de:"Abstand <code>wasserstein_distance</code>"},ok:true,why:{ru:"Считается только для числовых колонок.",en:"Computed for numeric columns only.",de:"Nur für numerische Spalten berechnet."}},
{t:{ru:"Хи-квадрат: <code>chi_squared_test</code>",en:"Chi-squared: <code>chi_squared_test</code>",de:"Chi-Quadrat: <code>chi_squared_test</code>"},ok:false,why:{ru:"Он для категорий, для чисел там null.",en:"It is for categories and null for numbers.",de:"Er gilt für Kategorien, bei Zahlen steht null."}},
{t:{ru:"Индекс <code>population_stability_index</code>",en:"Index <code>population_stability_index</code>",de:"Index <code>population_stability_index</code>"},ok:true,why:{ru:"PSI тоже считают только для чисел.",en:"PSI is also computed for numbers only.",de:"Auch PSI gibt es nur für Zahlen."}}],
sum:{ru:"Числа: KS, Wasserstein, PSI. Категории: chi-squared, TV, L-infinity, Jensen-Shannon.",en:"Numbers: KS, Wasserstein, PSI. Categories: chi-squared, TV, L-infinity, Jensen-Shannon.",de:"Zahlen: KS, Wasserstein, PSI. Kategorien: Chi-Quadrat, TV, L-infinity, Jensen-Shannon."}},
{topic:"ML Professional",level:2,q:{ru:"Endpoint стал отвечать медленно. Где смотреть latency и ошибки за последние дни?",en:"An endpoint became slow. Where do you see latency and errors of the last days?",de:"Ein Endpoint ist langsam geworden. Wo sieht man Latenz und Fehler der letzten Tage?"},code:null,options:[
{t:{ru:"В <code>_drift_metrics</code> таблицы запросов",en:"In <code>_drift_metrics</code> of the request table",de:"In <code>_drift_metrics</code> der Anfragetabelle"},ok:false,why:{ru:"Там распределения данных, а не здоровье endpoint.",en:"It holds data distributions, not endpoint health.",de:"Dort stehen Datenverteilungen, nicht der Zustand des Endpoints."}},
{t:{ru:"На странице endpoint, вкладка Metrics",en:"On the endpoint page, tab Metrics",de:"Auf der Endpoint-Seite, Tab Metrics"},ok:true,why:{ru:"Latency, запросы, ошибки, CPU и память за 14 дней.",en:"Latency, requests, errors, CPU and memory for 14 days.",de:"Latenz, Anfragen, Fehler, CPU und Speicher für 14 Tage."}},
{t:{ru:"В build logs последнего обновления",en:"In the build logs of the last update",de:"In den Build Logs des letzten Updates"},ok:false,why:{ru:"Они объясняют, почему не собралась среда модели.",en:"They explain why the model environment did not build.",de:"Sie erklären, warum die Modellumgebung nicht gebaut wurde."}},
{t:{ru:"В MLflow run, где училась модель",en:"In the MLflow run that trained the model",de:"Im MLflow Run, der das Modell trainiert hat"},ok:false,why:{ru:"Run хранит обучение, а не работу endpoint.",en:"The run stores training, not endpoint operation.",de:"Der Run speichert das Training, nicht den Betrieb."}}],
sum:{ru:"Здоровье сервиса: Metrics. Ответы модели: inference table. Качество и drift: data profiling.",en:"Service health: Metrics. Model answers: inference table. Quality and drift: data profiling.",de:"Zustand des Dienstes: Metrics. Antworten: Inference Table. Qualität und Drift: Data Profiling."}}],
sources:["https://docs.databricks.com/aws/en/data-governance/unity-catalog/data-quality-monitoring/data-profiling/",
"https://docs.databricks.com/aws/en/data-governance/unity-catalog/data-quality-monitoring/data-profiling/create-monitor-api",
"https://docs.databricks.com/aws/en/data-governance/unity-catalog/data-quality-monitoring/data-profiling/monitor-output",
"https://docs.databricks.com/aws/en/data-governance/unity-catalog/data-quality-monitoring/data-profiling/monitor-alerts",
"https://docs.databricks.com/aws/en/data-governance/unity-catalog/data-quality-monitoring/anomaly-detection/",
"https://docs.databricks.com/aws/en/machine-learning/model-serving/model-serving-requests-responses",
"https://docs.databricks.com/aws/en/machine-learning/model-serving/monitor-diagnose-endpoints",
"https://docs.databricks.com/aws/en/machine-learning/mlops/mlops-workflow",
"https://www.databricks.com/blog/2019/09/18/productionizing-machine-learning-from-deployment-to-drift-detection.html",
"https://databricks-sdk-py.readthedocs.io/en/latest/dbdataclasses/dataquality.html"]}
]);

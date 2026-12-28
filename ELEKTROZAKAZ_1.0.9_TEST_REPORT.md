# TEST_REPORT — ЭлектроЗаказ 1.0.9

Дата/время **повторного** прогона: 2026-12-28 16:53:16 UTC  
Среда: Linux, Python 3.12  
Прогон: на исходниках, извлечённых из `ELEKTROZAKAZ_1.0.9_FINAL.zip`  
Команда: `python3 tests/test_api.py`  
CI: **не использовался** (нет CI URL / job id). Локальный sandbox Grok.

Исходный 1.0.8 ZIP SHA256: `23741218cdc02db819927c6f7e517371f915f535d855b14427352c83fa169bed`

## Итог

| Метрика | Значение |
|---------|----------|
| Total | 32 |
| PASS | 32 |
| FAIL | 0 |
| NOT RUN | 0 |
| NOT TESTED | Windows 10 E2E, PWA phone, HTTPS-прокси |

Все 32 теста завершились с OK, exit code 0.

## SHA256 окончательного ZIP

Контрольная сумма архива **после** упаковки (не вшита циклически в этот файл):

**См. файл `SHA256SUMS_ELEKTROZAKAZ_1.0.9.txt` и `ELEKTROZAKAZ_1.0.9_table.csv` рядом с ZIP.**

Ошибочное значение `3958935fd79a4fc2bbfd56ca8630bf648df05701cb7d769116a0d39689ba3e2c` из прошлой ревизии отчёта **недействительно** и удалено.

## Проверенные сценарии 1.0.9 (утечка history)

- history: assignee B does not see response notes
- order card / list: peer notes hidden  
- admin history: responded detail empty; admin order card still sees notes  
- outsider C history 403  
- legacy 1.0.8 history detail filtered for non-admin  

Регрессия 1.0.8 (WS 4401, parallel ticket/assign/invite, privacy, photos, status, disable) — PASS.

Итоговый ZIP SHA256 (после окончательной упаковки): `1043ce2819c3aca539b57e93fa8d870da536998f3b884b0d73ccb349faee5a06`

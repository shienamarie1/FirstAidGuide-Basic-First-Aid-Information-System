# First Aid Guide - Basic First Aid Information System

A logic-based first-aid assistant that uses **SWI-Prolog** to match symptoms, determine emergency urgency, retrieve steps, search guides, and check preparedness-kit completeness. A responsive HTML/CSS/JavaScript interface communicates with a PHP API, which executes real Prolog predicates.

## Features

- Symptom-based triage for breathing, bleeding, burns, choking, allergy, and heat situations
- Emergency classification by Prolog rules
- Guide and category search
- Saved guides and emergency-kit progress
- Profile and application preferences
- Emergency confirmation and configurable phone number
- First-aid guide modals with ordered steps
- Easter-egg plot twists

## Technology stack

- SWI-Prolog
- PHP 8
- HTML5, CSS, and vanilla JavaScript
- Git/GitHub
- XAMPP or PHP's built-in web server

## Project structure

- `prolog/` - SWI-Prolog knowledge base and predicates
- `src/` - PHP API bridge to SWI-Prolog
- `frontend/` - browser interface
- `tests/` - automated Prolog test evidence
- `docs/` - project documentation and PDF generator
- `assets/screenshots/` - screenshots and evidence

## Requirements

- Windows or a compatible operating environment
- SWI-Prolog at `C:\Program Files\swipl\bin\swipl.exe`
- PHP 8 or later
- A modern browser

## Run from a fresh clone

### Option 1: XAMPP

1. Place or clone the repository inside `C:\xampp\htdocs\`.
2. Start Apache.
3. Open `http://localhost/FirstAidGuide-Basic-First-Aid-Information-System/frontend/`.

### Option 2: PHP built-in server

```powershell
cd "C:\xampp\htdocs\FirstAidGuide Basic First Aid Information System"
php -S 127.0.0.1:8088 -t .
```

Open `http://127.0.0.1:8088/frontend/index.html`.

If `swipl.exe` is not in the configured location, update `$swipl` in `src/prolog_api.php`.

## Run Prolog independently

```powershell
& "C:\Program Files\swipl\bin\swipl.exe" -q -g "consult('C:/xampp/htdocs/FirstAidGuide Basic First Aid Information System/tests/sample_queries.pl'), run_basic_tests, halt" -t halt
```

## Sample Prolog queries

```prolog
?- guide(Id, Title, Category, Summary, ReadingTime, Priority).
```

Expected: guide facts such as `cpr`, `bleeding`, `burns`, and `choking`.

```prolog
?- recommend_for_symptoms([not_breathing, heavy_bleeding], Guide).
```

Expected: `Guide = cpr`.

```prolog
?- emergency_status([choking], Status).
```

Expected: `Status = urgent`.

```prolog
?- count_steps(cpr, Count).
```

Expected: `Count = 4`.

```prolog
?- kit_status([bandages, gloves], Missing).
```

Expected: `Missing = [antiseptic, cold_pack, contact_list, flashlight]`.

```prolog
?- find_guide("burn", Guide).
```

Expected: `Guide = burns`.

## PHP API examples

- `src/prolog_api.php?action=triage&symptoms=choking`
- `src/prolog_api.php?action=search&query=burn`
- `src/prolog_api.php?action=steps&guide=cpr`

## Testing

The automated test goal in `tests/sample_queries.pl` checks guide facts, step counts, emergency classification, triage, kit status, unknown input fallback, and rejection of an invalid guide.

```powershell
& "C:\Program Files\swipl\bin\swipl.exe" -q -g "consult('C:/xampp/htdocs/FirstAidGuide Basic First Aid Information System/tests/sample_queries.pl'), run_basic_tests, halt" -t halt
```

## Team members

Replace these role placeholders with the actual student names before submission:

- Member 1 - Prolog knowledge base and reasoning
- Member 2 - Frontend and interface
- Member 3 - PHP integration and testing
- Member 4 - Documentation and GitHub evidence

## Defense checklist

- Run the frontend live with PHP and Apache or the PHP built-in server.
- Run one symptom triage in the browser and confirm the PHP API response from SWI-Prolog.
- Execute `recommend_for_symptoms([not_breathing, heavy_bleeding], Guide).`
- Execute `emergency_status([choking], Status).`
- Show the invalid-guide or unknown-symptom fallback.
- Each member should explain assigned logic, integration, or documentation work.

## Demo Video Presentation

[First Aid Guide - Basic First Aid Information System](https://youtu.be/_M-I0ShWxSs?si=XwvrYMbx6jttj5_o)

👉 [Watch the Demo Video](dhttps://www.youtube.com/watch?v=_M-I0ShWxSs)

## Repository

https://github.com/shienamarie1/FirstAidGuide-Basic-First-Aid-Information-System

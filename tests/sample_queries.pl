% Load the knowledge base, for example:
% ?- [knowledge_base].
:- use_module('../prolog/knowledge_base').

% Run:
% swipl -q -t halt -s tests/sample_queries.pl

check_guide(GuideId) :-
    guide(GuideId, _, _, _, _, _).

expect(Description, Goal) :-
    (call(Goal)
     -> format('PASS: ~w~n', [Description])
     ;  format('FAIL: ~w~n', [Description]),
        halt(1)).

run_basic_tests :-
    expect('CPR guide exists', check_guide(cpr)),
    expect('Bleeding guide exists', check_guide(bleeding)),
    expect('Burns guide exists', check_guide(burns)),
    expect('CPR has four steps', count_steps(cpr, 4)),
    expect('Choking is an emergency', is_emergency(choking)),
    expect('Not-breathing triage selects CPR',
           recommend_for_symptoms([not_breathing, heavy_bleeding], cpr)),
    expect('Emergency status detects choking',
           emergency_status([choking], urgent)),
    expect('Kit status identifies missing items',
           kit_status([bandages, gloves], [antiseptic, cold_pack, contact_list, flashlight])),
    expect('Unknown symptom falls back safely',
           recommend_for_symptoms([unknown_symptom], general)),
    expect('Invalid guide is rejected',
           \+ check_guide(invalid_guide)),
    writeln('All First Aid knowledge base tests passed.').

% Example queries:
% ?- guide(Id, Title, Category, Summary, ReadingTime, Priority).
% ?- step(cpr, Number, Instruction).
% ?- is_emergency(Id).
% ?- find_guide("burn", Id).
% ?- guides_for_category('Emergency', Guides).

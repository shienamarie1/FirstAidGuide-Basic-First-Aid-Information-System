% Load the knowledge base, for example:
% ?- [knowledge_base].
:- use_module('../prolog/knowledge_base').

% Run:
% swipl -q -t halt -s tests/sample_queries.pl

check_guide(GuideId) :-
    guide(GuideId, _, _, _, _, _).

run_basic_tests :-
    check_guide(cpr),
    check_guide(bleeding),
    check_guide(burns),
    check_guide(choking),
    check_guide(shock),
    check_guide(fracture),
    step(cpr, _, _),
    is_emergency(choking),
    writeln('First Aid knowledge base tests passed.').

% Example queries:
% ?- guide(Id, Title, Category, Summary, ReadingTime, Priority).
% ?- step(cpr, Number, Instruction).
% ?- is_emergency(Id).
% ?- find_guide("burn", Id).
% ?- guides_for_category('Emergency', Guides).

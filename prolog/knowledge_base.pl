% Basic first aid knowledge base.
% Replace or extend this example with the project rules and facts.
:- module(first_aid_knowledge, [
    guide/6,
    step/3,
    is_emergency/1,
    find_guide/2,
    guides_for_category/2,
    symptom_guide/2,
    recommend_for_symptoms/2,
    emergency_status/2,
    count_steps/2,
    kit_status/2,
    ordered_emergency_guides/1
]).
:- use_module(library(pairs)).

% guide(Id, Title, Category, Summary, ReadingTime, Priority).
guide(cpr, 'CPR & Chest Compressions', 'Emergency',
      'For someone who is unresponsive and not breathing normally.', '5 min read', 1).
guide(bleeding, 'Bleeding & Wounds', 'Injury',
      'Control bleeding and protect a wound from infection.', '4 min read', 2).
guide(burns, 'Burns', 'Injury',
      'Cool, cover, and assess burns before they cause further damage.', '3 min read', 3).
guide(choking, 'Choking', 'Emergency',
      'Recognize and respond to a blocked airway in adults and children.', '4 min read', 4).
guide(shock, 'Shock', 'Emergency',
      'Help a person whose organs may not be receiving enough blood.', '4 min read', 5).
guide(fracture, 'Suspected Fracture', 'Injury',
      'Reduce movement and support an injured limb until help arrives.', '4 min read', 6).
guide(allergy, 'Allergic Reactions', 'Emergency',
      'Respond quickly to swelling, breathing trouble, or anaphylaxis.', '5 min read', 7).
guide(nosebleed, 'Nosebleeds', 'Common',
      'Use safe head position and pressure to stop a nosebleed.', '3 min read', 8).
guide(heat, 'Heat Exhaustion', 'Environmental',
      'Cool the person and recognize signs of dangerous heat illness.', '4 min read', 9).
guide(hypothermia, 'Hypothermia', 'Environmental',
      'Warm the person gradually and prevent further heat loss.', '4 min read', 10).
guide(poisoning, 'Poisoning', 'Emergency',
      'Identify the exposure and follow poison-control guidance safely.', '5 min read', 11).
guide(seizure, 'Seizures', 'Emergency',
      'Protect the person and time the seizure without restraining them.', '4 min read', 12).

% step(GuideId, StepNumber, Instruction).
step(cpr, 1, 'Call emergency services or ask someone else to call.').
step(cpr, 2, 'Place the heel of your hand in the center of the chest and begin firm compressions.').
step(cpr, 3, 'Push hard and fast at a depth and rate recommended by emergency professionals.').
step(cpr, 4, 'Use an AED as soon as one is available and follow its prompts.').

step(bleeding, 1, 'Apply firm, continuous pressure using clean cloth or gauze.').
step(bleeding, 2, 'Do not remove soaked dressings; add more layers on top if needed.').
step(bleeding, 3, 'Keep the injured area still and elevate it only if it does not cause more pain.').
step(bleeding, 4, 'For severe or uncontrolled bleeding, call emergency services immediately.').

step(burns, 1, 'Cool the burn with cool running water for at least 20 minutes.').
step(burns, 2, 'Remove jewelry or tight items only if they are not stuck to the burn.').
step(burns, 3, 'Cover the burn loosely with clean, non-fluffy material.').
step(burns, 4, 'Do not apply ice, creams, or adhesive dressings to the burn.').

step(choking, 1, 'Ask if the person is choking and can speak or cough.').
step(choking, 2, 'If the person cannot cough or breathe, call emergency services.').
step(choking, 3, 'Give five back blows, followed by five abdominal thrusts, until the airway clears.').
step(choking, 4, 'If the person becomes unresponsive, begin CPR and use an AED if available.').

step(shock, 1, 'Call emergency services if signs of shock are severe or worsening.').
step(shock, 2, 'Have the person lie down and keep them as comfortable as possible.').
step(shock, 3, 'Control any obvious bleeding and loosen tight clothing.').
step(shock, 4, 'Keep the person warm, but do not give them food or drink.').

step(fracture, 1, 'Stop movement around the injured area and support the limb.').
step(fracture, 2, 'Apply a cold pack wrapped in cloth for no more than 20 minutes.').
step(fracture, 3, 'Use a splint only if it can be done without causing additional pain or movement.').
step(fracture, 4, 'Seek medical help urgently if the bone is visibly displaced or circulation is impaired.').

step(allergy, 1, 'Call emergency services immediately for facial swelling, wheezing, or trouble breathing.').
step(allergy, 2, 'Help the person use their prescribed epinephrine auto-injector if available.').
step(allergy, 3, 'Keep the person lying flat and on their side if they are vomiting.').
step(allergy, 4, 'Use additional doses only according to the device instructions or emergency guidance.').

step(nosebleed, 1, 'Sit upright and lean slightly forward to prevent blood from entering the throat.').
step(nosebleed, 2, 'Pinch the soft part of the nose continuously for 10 minutes.').
step(nosebleed, 3, 'Avoid blowing or probing the nose.').
step(nosebleed, 4, 'Call for help if bleeding is heavy or does not stop after 20 minutes.').

step(heat, 1, 'Move the person to shade or a cool, air-conditioned place.').
step(heat, 2, 'Remove excess clothing and apply cool packs or damp cloths.').
step(heat, 3, 'Offer small sips of water if the person is fully alert.').
step(heat, 4, 'Call emergency services if consciousness decreases or symptoms worsen.').

step(hypothermia, 1, 'Move the person indoors or to a sheltered, warm area.').
step(hypothermia, 2, 'Remove wet clothing and cover the person with blankets.').
step(hypothermia, 3, 'Warm the center of the body first: chest, neck, head, and groin.').
step(hypothermia, 4, 'Call emergency services and do not give alcohol or use vigorous massage.').

step(poisoning, 1, 'Move away from the source of poison without risking your own exposure.').
step(poisoning, 2, 'Call emergency services or a poison center and provide the substance details.').
step(poisoning, 3, 'Do not induce vomiting unless instructed by a professional.').
step(poisoning, 4, 'Keep the packaging and follow the emergency responder instructions.').

step(seizure, 1, 'Protect the person from nearby hazards and clear hard objects away.').
step(seizure, 2, 'Place something soft under the head and turn the person on their side after movement stops.').
step(seizure, 3, 'Do not restrain the person or place anything in their mouth.').
step(seizure, 4, 'Call emergency services if the seizure lasts more than five minutes or the person is injured.').

% Emergency guides are marked by their category.
is_emergency(GuideId) :-
    guide(GuideId, _, 'Emergency', _, _, _).

% Case-insensitive substring search for titles and summaries.
find_guide(Query, GuideId) :-
    string_lower(Query, LowerQuery),
    guide(GuideId, Title, Category, Summary, _, _),
    string_lower(Title, LowerTitle),
    string_lower(Category, LowerCategory),
    string_lower(Summary, LowerSummary),
    (sub_atom(LowerTitle, _, _, _, LowerQuery);
     sub_atom(LowerCategory, _, _, _, LowerQuery);
     sub_atom(LowerSummary, _, _, _, LowerQuery)).

% Return matching guides ordered by their priority.
guides_for_category(Category, Guides) :-
    findall(Priority-GuideId,
            guide(GuideId, _, Category, _, _, Priority),
            Pairs),
    keysort(Pairs, SortedPairs),
    pairs_values(SortedPairs, Guides).

% Symptom-to-guide facts used by the web application's triage flow.
symptom_guide(not_breathing, cpr).
symptom_guide(unresponsive, cpr).
symptom_guide(heavy_bleeding, bleeding).
symptom_guide(burn, burns).
symptom_guide(choking, choking).
symptom_guide(shock, shock).
symptom_guide(fracture, fracture).
symptom_guide(allergy, allergy).
symptom_guide(anaphylaxis, allergy).
symptom_guide(nosebleed, nosebleed).
symptom_guide(heat, heat).
symptom_guide(hypothermia, hypothermia).
symptom_guide(poisoning, poisoning).
symptom_guide(seizure, seizure).

% Recursive list processing: recommend the first recognized symptom.
recommend_for_symptoms([], general).
recommend_for_symptoms([Symptom|_Rest], Guide) :-
    symptom_guide(Symptom, Guide),
    !.
recommend_for_symptoms([_|Rest], Guide) :-
    recommend_for_symptoms(Rest, Guide).

% A life-threatening symptom determines the emergency status.
emergency_status(Symptoms, urgent) :-
    member(Symptom, Symptoms),
    symptom_guide(Symptom, Guide),
    is_emergency(Guide),
    !.
emergency_status(_, routine).

% Recursion counts the knowledge-base steps for a guide.
count_steps(GuideId, Count) :-
    findall(Number, step(GuideId, Number, _), Numbers),
    length(Numbers, Count).

% List processing for preparedness checklist data.
kit_status(ReadyItems, MissingItems) :-
    Required = [bandages, gloves, antiseptic, cold_pack, contact_list, flashlight],
    findall(Item, (
        member(Item, Required),
        \+ member(Item, ReadyItems)
    ), MissingItems).

% Ordered emergency guides demonstrate sorting and backtracking.
ordered_emergency_guides(Guides) :-
    findall(Priority-GuideId,
            (guide(GuideId, _, 'Emergency', _, _, Priority)),
            Pairs),
    keysort(Pairs, SortedPairs),
    pairs_values(SortedPairs, Guides).

<?php

header('Content-Type: application/json');

$swipl = 'C:\\Program Files\\swipl\\bin\\swipl.exe';
if (!is_file($swipl)) {
    http_response_code(500);
    echo json_encode(['error' => 'SWI-Prolog was not found at C:\\Program Files\\swipl\\bin\\swipl.exe']);
    exit;
}

$knowledgeBase = dirname(__DIR__) . '\\prolog\\knowledge_base.pl';
$knowledgeBase = str_replace('\\', '/', $knowledgeBase);
$action = isset($_GET['action']) ? preg_replace('/[^a-z]/', '', strtolower($_GET['action'])) : '';

$goal = null;
$allowedSymptomMap = [
    'breathing' => 'not_breathing',
    'bleeding' => 'heavy_bleeding',
    'burn' => 'burn',
    'choking' => 'choking',
    'allergy' => 'allergy',
    'heat' => 'heat',
];

if ($action === 'triage') {
    $symptoms = isset($_GET['symptoms']) ? preg_split('/[^a-z_]+/', strtolower($_GET['symptoms'])) : [];
    $symptoms = array_values(array_filter($symptoms));
    $symptoms = array_values(array_filter($symptoms, function ($symptom) {
        return preg_match('/^[a-z_]+$/', $symptom);
    }));
    if (!$symptoms) {
        echo json_encode(['error' => 'No valid symptoms supplied']);
        exit;
    }
    $terms = implode(',', $symptoms);
    $goal = "use_module('$knowledgeBase'),recommend_for_symptoms([$terms],Guide),emergency_status([$terms],Status),format('~w|~w~n',[Guide,Status]),halt";
} elseif ($action === 'search') {
    $query = isset($_GET['query']) ? trim($_GET['query']) : '';
    if (!preg_match('/^[a-z0-9 -]+$/i', $query) || $query === '') {
        echo json_encode(['error' => 'Invalid search query']);
        exit;
    }
    $escapedQuery = str_replace(['\\', "'"], ['\\\\', "''"], $query);
    $goal = "use_module('$knowledgeBase'),find_guide('$escapedQuery',Guide),format('~w~n',[Guide]),halt";
} elseif ($action === 'steps') {
    $guide = isset($_GET['guide']) ? strtolower($_GET['guide']) : '';
    if (!preg_match('/^[a-z_]+$/', $guide)) {
        echo json_encode(['error' => 'Invalid guide']);
        exit;
    }
    $goal = "use_module('$knowledgeBase'),step($guide,Number,Instruction),format('~w|~w~n',[Number,Instruction]),fail";
} else {
    http_response_code(400);
    echo json_encode(['error' => 'Choose action=triage, action=search, or action=steps']);
    exit;
}

$command = escapeshellarg($swipl) . ' -q -g ' . escapeshellarg($goal) . ' -t halt';
$descriptors = [
    0 => ['pipe', 'r'],
    1 => ['pipe', 'w'],
    2 => ['pipe', 'w'],
];
$process = proc_open($command, $descriptors, $pipes);
if (!is_resource($process)) {
    http_response_code(500);
    echo json_encode(['error' => 'Unable to start SWI-Prolog']);
    exit;
}
fclose($pipes[0]);
$output = stream_get_contents($pipes[1]);
$error = stream_get_contents($pipes[2]);
fclose($pipes[1]);
fclose($pipes[2]);
$status = proc_close($process);

$lines = array_values(array_filter(array_map('trim', preg_split('/\R/', trim($output)))));

if ($action === 'triage') {
    if (!$lines) {
        echo json_encode(['guide' => 'general', 'status' => 'routine']);
        exit;
    }
    [$guide, $triageStatus] = array_pad(explode('|', $lines[0], 2), 2, 'routine');
    echo json_encode(['guide' => $guide, 'status' => $triageStatus]);
} elseif ($action === 'search') {
    echo json_encode(['guides' => $lines]);
} else {
    $steps = [];
    foreach ($lines as $line) {
        [$number, $instruction] = array_pad(explode('|', $line, 2), 2, '');
        if ($number !== '') {
            $steps[] = ['number' => (int) $number, 'instruction' => $instruction];
        }
    }
    echo json_encode(['steps' => $steps]);
}

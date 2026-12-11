from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    PageBreak,
    Image,
)

ROOT = Path(__file__).resolve().parent
PROJECT_ROOT = ROOT.parent
OUTPUT = ROOT / "Project_Documentation.pdf"
SCREENSHOT_DIR = PROJECT_ROOT / "assets" / "screenshots"

GREEN = colors.black
DARK_GREEN = colors.black
PALE_GREEN = colors.black
LINE = colors.HexColor("#777777")
RED = colors.black

styles = getSampleStyleSheet()
styles.add(ParagraphStyle(
    name="CoverTitle",
    parent=styles["Title"],
    fontName="Helvetica-Bold",
    fontSize=22,
    leading=28,
    alignment=TA_CENTER,
    textColor=colors.black,
))
styles.add(ParagraphStyle(
    name="CoverSub",
    parent=styles["Normal"],
    fontSize=11,
    leading=16,
    alignment=TA_CENTER,
    textColor=colors.black,
))
styles.add(ParagraphStyle(
    name="Section",
    parent=styles["Heading1"],
    fontName="Helvetica-Bold",
    fontSize=16,
    leading=20,
    textColor=colors.black,
    spaceBefore=0,
    spaceAfter=10,
))
styles.add(ParagraphStyle(
    name="Subsection",
    parent=styles["Heading2"],
    fontName="Helvetica-Bold",
    fontSize=10.5,
    leading=14,
    textColor=colors.black,
    spaceBefore=7,
    spaceAfter=4,
))
styles.add(ParagraphStyle(
    name="BodyCompact",
    parent=styles["BodyText"],
    fontName="Helvetica",
    fontSize=9,
    leading=12,
    textColor=colors.black,
))
styles.add(ParagraphStyle(
    name="TerminalCode",
    parent=styles["BodyText"],
    fontName="Courier",
    fontSize=7.5,
    leading=9.5,
    textColor=colors.black,
))


def heading(text):
    return Paragraph(text, styles["Subsection"])


def body(text):
    return Paragraph(text, styles["BodyCompact"])


def table(data, widths, header=True):
    result = Table(data, colWidths=widths, repeatRows=1 if header else 0)
    result.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#eeeeee")),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.black),
        ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
        ("FONTSIZE", (0, 0), (-1, -1), 7.8),
        ("LEADING", (0, 0), (-1, -1), 9.5),
        ("GRID", (0, 0), (-1, -1), 0.5, LINE),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 5),
        ("RIGHTPADDING", (0, 0), (-1, -1), 5),
        ("TOPPADDING", (0, 0), (-1, -1), 5),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
        ("BACKGROUND", (0, 1), (-1, -1), colors.white),
    ]))
    return result


story = []

# Optional cover page
story.append(Spacer(1, 0.55 * inch))
story.append(Paragraph(
    "FIRSTAIDGUIDE-BASIC-FIRST-AID-INFORMATION-SYSTEM USING PROLOG",
    ParagraphStyle(
        name="University",
        parent=styles["CoverSub"],
        fontName="Helvetica-Bold",
        fontSize=12,
        leading=16,
    ),
))
story.append(Spacer(1, 0.5 * inch))
story.append(Paragraph("FIRST AID GUIDE", styles["CoverTitle"]))
story.append(Paragraph(
    "Basic First Aid Information System",
    ParagraphStyle(
        name="CoverSubtitle",
        parent=styles["CoverSub"],
        fontName="Helvetica-Bold",
        fontSize=16,
        leading=22,
        alignment=TA_CENTER,
        textColor=colors.black,
    ),
))
story.append(Spacer(1, 0.35 * inch))
story.append(Paragraph(
    "PROJECT DOCUMENTATION<br/>"
    "Course: IT 405 - Logic Programming<br/>"
    "Programming Language: Prolog<br/>"
    "Development Environment: SWI-Prolog<br/>"
    "Operating System: Windows 11",
    ParagraphStyle(
        name="Course",
        parent=styles["CoverSub"],
        fontName="Helvetica-Bold",
        fontSize=13,
        leading=18,
        alignment=TA_CENTER,
        textColor=colors.black,
    ),
))
story.append(Spacer(1, 0.75 * inch))
story.append(Paragraph(
    "<b>Programming Language:</b> SWI-Prolog, PHP, JavaScript, HTML, and CSS<br/>"
    "<b>Development Environment:</b> Windows 11, XAMPP/PHP Server, and SWI-Prolog<br/>"
    "<b>Repository:</b> shienamarie1/FirstAidGuide-Basic-First-Aid-Information-System",
    ParagraphStyle(
        name="CoverDetails",
        parent=styles["CoverSub"],
        fontSize=10,
        leading=16,
        alignment=TA_CENTER,
    ),
))
story.append(Spacer(1, 0.65 * inch))
story.append(Paragraph(
    "<b>Project Documentation</b>",
    ParagraphStyle(
        name="DocumentLabel",
        parent=styles["CoverSub"],
        fontName="Helvetica-Bold",
        fontSize=12,
        leading=16,
        alignment=TA_CENTER,
        textColor=colors.black,
    ),
))

# Section 1
story.append(PageBreak())
story.append(Paragraph("1. PROJECT OVERVIEW", styles["Section"]))

heading("1.1 Project Description")
story.append(body(
    "The First Aid Guide - Basic First Aid Information System is a mixed-stack educational application that provides "
    "organized first-aid information for CPR, bleeding, burns, choking, shock, fractures, allergies, nosebleeds, heat "
    "exhaustion, hypothermia, poisoning, and seizures. The browser interface presents popular guides, symptom choices, "
    "ordered procedures, saved guides, emergency help, and preparedness-kit tracking."
))
story.append(body(
    "SWI-Prolog is the project's reasoning component. It stores guide facts and instructions, maps symptoms to guides, "
    "classifies urgent situations, returns first-matching recommendations recursively, checks preparedness items, and "
    "supports guide search."
))

heading("1.2 Project Objectives")
objectives = [
    "<b>1.</b> Represent first-aid knowledge using meaningful SWI-Prolog facts and rules.",
    "<b>2.</b> Apply logic programming concepts such as unification, recursion, backtracking, list processing, negation, cut/fail, and sorting.",
    "<b>3.</b> Develop a browser interface that communicates with actual Prolog decisions and verify its expected and invalid behavior through documented tests.",
]
for item in objectives:
    story.append(body(item))
    story.append(Spacer(1, 3))

heading("1.3 Main System Features")
features = [
    ["Feature", "Purpose"],
    ["Study-style guide dashboard", "Displays twelve popular first-aid topics and quick categories."],
    ["Symptom triage", "Uses JavaScript plus SWI-Prolog triage rules to recommend a relevant guide."],
    ["Guide search", "Retrieves matching guide IDs from the Prolog knowledge base."],
    ["Step viewer", "Shows ordered first-aid steps from Prolog facts."],
    ["Saved guides", "Stores selected guides on the current browser."],
    ["Preparedness checklist", "Tracks emergency-kit items and uses list processing for missing items."],
    ["Emergency help", "Confirms life-threatening situations and opens the configured telephone number."],
]
story.append(table(features, [1.65 * inch, 4.85 * inch]))

# Section 2
story.append(PageBreak())
story.append(Paragraph("2. IMPLEMENTATION AND PROLOG LOGIC", styles["Section"]))

heading("2.1 Development Environment")
story.append(body(
    "The application runs with SWI-Prolog for knowledge and reasoning, PHP for the web-to-Prolog bridge, and HTML, CSS, "
    "and vanilla JavaScript for the frontend. The PHP API uses the local SWI-Prolog executable and converts command output "
    "into JSON."
))
story.append(body(
    "<b>Architecture:</b> Browser interface -> JavaScript fetch -> PHP API -> SWI-Prolog module -> JSON response."
))

heading("2.2 Knowledge Base Representation")
story.append(body(
    "Guide facts use <b>guide/6</b>: identifier, title, category, summary, reading time, and display priority. Ordered actions "
    "use <b>step/3</b>: guide identifier, step number, and instruction."
))
story.append(Paragraph(
    "guide(cpr, 'CPR &amp; Chest Compressions', 'Emergency', Summary, '5 min read', 1).<br/>"
    "step(cpr, 1, 'Call emergency services or ask someone else to call.').",
    styles["TerminalCode"],
))

heading("2.3 Triage and Priority Logic")
story.append(body(
    "The <b>symptom_guide/2</b> predicate maps facts such as <b>not_breathing</b> to CPR, <b>heavy_bleeding</b> to bleeding, "
    "and <b>choking</b> to the choking guide. The recursive <b>recommend_for_symptoms/2</b> predicate evaluates the first "
    "recognized symptom. The cut prevents later matching clauses after a valid recommendation."
))
story.append(Paragraph(
    "recommend_for_symptoms([], general).<br/>"
    "recommend_for_symptoms([Symptom|_Rest], Guide) :-<br/>"
    "&nbsp;&nbsp;&nbsp;&nbsp;symptom_guide(Symptom, Guide), !.<br/>"
    "recommend_for_symptoms([_|Rest], Guide) :- recommend_for_symptoms(Rest, Guide).",
    styles["TerminalCode"],
))

heading("2.4 Important Prolog Predicates")
predicates = [
    ["Predicate", "Purpose"],
    ["guide/6", "Represents guide facts and priority order."],
    ["step/3", "Stores ordered instructions for a guide."],
    ["is_emergency/1", "Returns true when a guide belongs to the Emergency category."],
    ["find_guide/2", "Performs case-insensitive title, category, and summary search."],
    ["recommend_for_symptoms/2", "Recursively recommends a guide from a symptom list."],
    ["emergency_status/2", "Marks recognized emergency lists as urgent."],
    ["count_steps/2", "Counts instructions using list processing."],
    ["kit_status/2", "Lists the first-aid-kit items that are still missing."],
]
story.append(table(predicates, [2.25 * inch, 4.25 * inch]))

heading("2.5 Prolog Concepts Applied")
story.append(body(
    "<b>Facts and rules:</b> guide and symptom knowledge is represented by facts and deduction rules.<br/>"
    "<b>Unification:</b> predicates match guide IDs, step numbers, and symptom atoms.<br/>"
    "<b>Recursion:</b> symptom lists are processed one item at a time.<br/>"
    "<b>List processing and backtracking:</b> findall, keysort, member, and list patterns collect and test results.<br/>"
    "<b>Negation, cut, and fail:</b> invalid or missing facts are rejected and the first valid triage result is retained."
))

# Section 3
story.append(PageBreak())
story.append(Paragraph("3. HOW TO RUN AND TEST RESULTS", styles["Section"]))

heading("3.1 System Requirements")
story.append(body(
    "Required software: Windows, SWI-Prolog, PHP 8 or later, XAMPP or another local web server, and a modern browser."
))

heading("3.2 Instructions for Running the System")
steps = [
    ["Step", "Instruction"],
    ["1", "Install SWI-Prolog. Confirm swipl.exe exists in C:\\Program Files\\swipl\\bin."],
    ["2", "Place or clone the repository under XAMPP htdocs or run the PHP built-in server."],
    ["3", "Start Apache or run: php -S 127.0.0.1:8088 -t ."],
    ["4", "Open the frontend, for example: http://127.0.0.1:8088/frontend/index.html"],
    ["5", "Run the independent test command in SWI-Prolog or the direct test file."],
]
story.append(table(steps, [0.55 * inch, 5.95 * inch]))

heading("3.3 Automated and Manual Test Results")
test_results = [
    ["No.", "Test Scenario", "Expected Result", "Actual Result"],
    ["1", "CPR guide fact exists", "guide facts accepts cpr", "PASSED"],
    ["2", "count_steps(cpr, Count)", "Count = 4", "PASSED"],
    ["3", "Triage [not_breathing, heavy_bleeding]", "Guide = cpr", "PASSED"],
    ["4", "emergency_status([choking], Status)", "Status = urgent", "PASSED"],
    ["5", "Kit status with 2 ready items", "Four missing items returned", "PASSED"],
    ["6", "Unknown symptom fallback", "Guide = general", "PASSED"],
    ["7", "Invalid guide fact", "Invalid guide rejected", "PASSED"],
    ["8", "PHP API: triage choking", "{\"guide\":\"choking\",\"status\":\"urgent\"}", "PASSED"],
    ["9", "PHP API: search burn", "{\"guides\":[\"burns\"]}", "PASSED"],
    ["10", "PHP API: CPR steps", "Four ordered CPR steps returned", "PASSED"],
]
story.append(table(test_results, [0.35 * inch, 2.15 * inch, 2.15 * inch, 1.85 * inch]))

heading("3.4 Representative Terminal and API Output")
story.append(Paragraph(
    "PASS: CPR guide exists<br/>"
    "PASS: CPR has four steps<br/>"
    "PASS: Choking is an emergency<br/>"
    "PASS: Not-breathing triage selects CPR<br/>"
    "PASS: Emergency status detects choking<br/>"
    "PASS: Unknown symptom falls back safely<br/>"
    "All First Aid knowledge base tests passed.",
    styles["TerminalCode"],
))
story.append(Spacer(1, 5))
story.append(Paragraph(
    "Representative query:<br/>"
    "cpr|urgent|4",
    styles["TerminalCode"],
))

heading("3.5 Screenshots")
screenshots = [
    ("documentation-dashboard.png", "Figure 1. First Aid Guide Dashboard"),
    ("documentation-cpr-modal.png", "Figure 2. CPR Guide Modal"),
    ("documentation-emergency-help.png", "Figure 3. Emergency Help"),
    ("documentation-preparedness-checklist.png", "Figure 4. Preparedness Checklist"),
    ("documentation-profile.png", "Figure 5. Personal Profile"),
    ("documentation-saved-guides.png", "Figure 6. Saved Guides"),
    ("documentation-settings.png", "Figure 7. Settings"),
]
for index, (filename, caption) in enumerate(screenshots):
    screenshot = SCREENSHOT_DIR / filename
    if screenshot.exists():
        if index > 0:
            story.append(PageBreak())
        story.append(Image(str(screenshot), width=6.25 * inch, height=3.72 * inch))
        story.append(Spacer(1, 5))
        story.append(Paragraph(caption, styles["BodyCompact"]))

# Section 4
story.append(PageBreak())
story.append(Paragraph("4. TEAM CONTRIBUTIONS AND SOURCES", styles["Section"]))

heading("4.1 Team Contributions")
team = [
    ["Group Member", "Contribution"],
    ["Shiena Marie Cabeling", "Main system development, Prolog programming, and integration of system features."],
    ["Fil Edward Vino", "Preparation and editing of the project documentation and user's manual."],
    ["Jens Lim", "Frontend improvements and system interface maintenance, including fixing buttons, updating profile settings, implementing dark mode settings, and fixing emergency navigation."],
    ["Ellyssa Bendejo", "System testing, preparation of test scenarios, and recording of test results."],
    ["Alvin Caloglog", "Preparation of system screenshots and demonstration video."],
]
story.append(table(team, [2.1 * inch, 4.4 * inch]))

heading("4.2 Project Repository")
story.append(body(
    "<b>GitHub Repository:</b><br/>"
    "https://github.com/shienamarie1/FirstAidGuide-Basic-First-Aid-Information-System"
))
story.append(body(
    "The repository contains the Prolog knowledge base, frontend, PHP integration, test file, README, documentation PDF, "
    "and screenshot evidence."
))

heading("4.3 Sources")
sources = [
    "<b>SWI-Prolog:</b> SWI-Prolog documentation and standard predicate behavior.",
    "<b>PHP:</b> PHP documentation for process execution and JSON responses.",
    "<b>Web technologies:</b> Standard HTML, CSS, JavaScript, and browser APIs.",
    "<b>AI assistance:</b> Used to implement, verify, test, and document the project.",
]
for source in sources:
    story.append(body(source))
    story.append(Spacer(1, 3))

heading("4.4 Medical Disclaimer")
story.append(body(
    "This application provides general educational first-aid information and is not a substitute for professional medical "
    "care. Severe or life-threatening situations require immediate emergency services."
))

doc = SimpleDocTemplate(
    str(OUTPUT),
    pagesize=letter,
    rightMargin=0.55 * inch,
    leftMargin=0.55 * inch,
    topMargin=0.55 * inch,
    bottomMargin=0.55 * inch,
    title="First Aid Guide - Project Documentation",
    author="Southern Leyte State University - San Juan Campus",
)
doc.build(story)
print(OUTPUT)

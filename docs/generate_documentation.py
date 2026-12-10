from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak

ROOT = Path(__file__).resolve().parent
OUTPUT = ROOT / "Project_Documentation.pdf"

styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name="Section", parent=styles["Heading1"], fontSize=16, leading=20, textColor=colors.HexColor("#17352f"), spaceAfter=10))
styles.add(ParagraphStyle(name="BodyCompact", parent=styles["BodyText"], fontSize=9.5, leading=13))
styles.add(ParagraphStyle(name="Small", parent=styles["BodyText"], fontSize=8.5, leading=11))

story = []

story.append(Paragraph("First Aid Guide - Basic First Aid Information System", styles["Title"]))
story.append(Paragraph("IT 405 Logic Programming Project", styles["Heading2"]))
story.append(Spacer(1, 0.25 * inch))
story.append(Paragraph("Southern Leyte State University - San Juan Campus", styles["BodyText"]))
story.append(Spacer(1, 0.35 * inch))

story.append(Paragraph("1. Project overview", styles["Section"]))
story.append(Paragraph(
    "<b>Problem and purpose:</b> People in urgent situations need clear, organized first-aid guidance. "
    "The system provides topic search, symptom triage, ordered steps, saved guides, emergency help, and preparedness tracking.",
    styles["BodyCompact"],
))
story.append(Spacer(1, 8))
story.append(Paragraph("<b>Objectives:</b>", styles["BodyCompact"]))
story.append(Paragraph(
    "1. Represent first-aid guides and instructions as facts and rules in SWI-Prolog.<br/>"
    "2. Make real triage and urgency decisions with recursive and list-processing predicates.<br/>"
    "3. Provide a usable browser interface that calls the Prolog logic through PHP.",
    styles["BodyCompact"],
))
story.append(Spacer(1, 8))
story.append(Paragraph("<b>Key features:</b>", styles["BodyCompact"]))
story.append(Paragraph(
    "Twelve first-aid guides, symptom triage, SWI-Prolog search and step retrieval, saved guides, emergency-kit checklist, "
    "profile/settings controls, and a plot-twist Easter egg.",
    styles["BodyCompact"],
))
story.append(Spacer(1, 8))
story.append(Paragraph("<b>Intended users:</b>", styles["BodyCompact"]))
story.append(Paragraph(
    "General users seeking informational first-aid guidance, students learning logical reasoning, and instructors evaluating "
    "live SWI-Prolog behavior.",
    styles["BodyCompact"],
))

story.append(PageBreak())
story.append(Paragraph("2. Implementation and Prolog logic", styles["Section"]))
story.append(Paragraph(
    "<b>Tools and stack:</b> SWI-Prolog provides the knowledge base and decision rules; PHP executes SWI-Prolog queries and "
    "returns JSON; HTML, CSS, and JavaScript provide the browser interface.",
    styles["BodyCompact"],
))
story.append(Spacer(1, 8))
story.append(Paragraph(
    "<b>Architecture:</b> Browser interface -> JavaScript fetch requests -> PHP API -> SWI-Prolog module -> JSON response.",
    styles["BodyCompact"],
))
story.append(Spacer(1, 8))
predicates = [
    ["Predicate", "Purpose"],
    ["guide/6", "Stores guide facts and priority."],
    ["step/3", "Stores ordered instructions for each guide."],
    ["symptom_guide/2", "Maps symptoms to relevant guides."],
    ["recommend_for_symptoms/2", "Recursively finds the first matching guide."],
    ["emergency_status/2", "Uses list membership and backtracking to classify urgency."],
    ["count_steps/2", "Counts a guide's instructions."],
    ["kit_status/2", "Processes required and ready checklist items."],
]
table = Table(predicates, colWidths=[2.15 * inch, 4.35 * inch], repeatRows=1)
table.setStyle(TableStyle([
    ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#1d6b5a")),
    ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
    ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#b8c9c2")),
    ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
    ("FONTSIZE", (0, 0), (-1, -1), 8.5),
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ("BACKGROUND", (0, 1), (-1, -1), colors.HexColor("#f4f8f6")),
]))
story.append(table)
story.append(Spacer(1, 10))
story.append(Paragraph("<b>Representative rule:</b>", styles["BodyCompact"]))
story.append(Paragraph(
    "recommend_for_symptoms([], general).<br/>"
    "recommend_for_symptoms([Symptom|Rest], Guide) :- symptom_guide(Symptom, Guide), !.<br/>"
    "recommend_for_symptoms([_|Rest], Guide) :- recommend_for_symptoms(Rest, Guide).",
    styles["Small"],
))
story.append(Spacer(1, 8))
story.append(Paragraph(
    "<b>Logic concepts demonstrated:</b> unification, list processing, recursion, backtracking, negation, cut/fail, "
    "knowledge representation, and sorting.",
    styles["BodyCompact"],
))

story.append(PageBreak())
story.append(Paragraph("3. How to run and test results", styles["Section"]))
story.append(Paragraph(
    "<b>Installation:</b> Install SWI-Prolog and PHP 8, place the repository in XAMPP's <b>htdocs</b> folder, start Apache, "
    "and open the frontend URL. The PHP API executes <b>src/prolog_api.php</b>.",
    styles["BodyCompact"],
))
story.append(Spacer(1, 8))
tests = [
    ["Test", "Input or condition", "Actual / expected result"],
    ["1", "CPR guide fact exists", "PASS"],
    ["2", "CPR count_steps(cpr, Count)", "PASS, Count = 4"],
    ["3", "Triaging [not_breathing, heavy_bleeding]", "PASS, Guide = cpr"],
    ["4", "Emergency status [choking]", "PASS, Status = urgent"],
    ["5", "Kit status with two ready items", "PASS, four missing items returned"],
    ["6", "Unknown symptom", "PASS, Guide = general fallback"],
    ["7", "Invalid guide", "PASS, invalid_guide rejected"],
    ["API", "triage choking through PHP", "PASS, {guide: choking, status: urgent}"],
    ["API", "search burn through PHP", "PASS, {guides: [burns]}"],
]
test_table = Table(tests, colWidths=[0.55 * inch, 3.15 * inch, 2.8 * inch], repeatRows=1)
test_table.setStyle(TableStyle([
    ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#1d6b5a")),
    ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
    ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#b8c9c2")),
    ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
    ("FONTSIZE", (0, 0), (-1, -1), 7.8),
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
]))
story.append(test_table)
story.append(Spacer(1, 10))
story.append(Paragraph(
    "<b>Representative command:</b><br/>"
    "swipl -q -g \"consult('tests/sample_queries.pl'), run_basic_tests, halt\" -t halt",
    styles["BodyCompact"],
))
story.append(Spacer(1, 8))
story.append(Paragraph(
    "<b>Edge/failure case:</b> an unknown symptom produces the safe <b>general</b> fallback, while an invalid guide fact "
    "is rejected rather than accepted.",
    styles["BodyCompact"],
))

story.append(PageBreak())
story.append(Paragraph("4. Team contributions and sources", styles["Section"]))
story.append(Paragraph(
    "<b>Team member names:</b> Replace the role placeholders below with the actual group members before submission.",
    styles["BodyCompact"],
))
team = [
    ["Role", "Responsibilities"],
    ["Member 1 - Logic", "Knowledge base, symptom facts, triage rules, and Prolog testing."],
    ["Member 2 - Frontend", "HTML/CSS/JavaScript interface, modals, search, and responsive layout."],
    ["Member 3 - Integration", "PHP-SWI-Prolog API, bridge verification, and test evidence."],
    ["Member 4 - Documentation", "README, PDF report, screenshots, GitHub evidence, and defense preparation."],
]
team_table = Table(team, colWidths=[1.55 * inch, 4.95 * inch], repeatRows=1)
team_table.setStyle(TableStyle([
    ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#1d6b5a")),
    ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
    ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#b8c9c2")),
    ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
    ("FONTSIZE", (0, 0), (-1, -1), 8.5),
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
]))
story.append(team_table)
story.append(Spacer(1, 12))
story.append(Paragraph(
    "<b>GitHub repository:</b> https://github.com/shienamarie1/FirstAidGuide-Basic-First-Aid-Information-System",
    styles["BodyCompact"],
))
story.append(Spacer(1, 8))
story.append(Paragraph(
    "<b>Sources and reused tools:</b> SWI-Prolog documentation, PHP documentation, and standard HTML/CSS/JavaScript APIs. "
    "AI assistance was used to help implement, test, and document the project.",
    styles["BodyCompact"],
))
story.append(Spacer(1, 8))
story.append(Paragraph(
    "<b>Medical disclaimer:</b> The application provides general educational information and is not a substitute for professional "
    "medical care. Severe or life-threatening situations require emergency services.",
    styles["Small"],
))

doc = SimpleDocTemplate(
    str(OUTPUT),
    pagesize=letter,
    rightMargin=0.55 * inch,
    leftMargin=0.55 * inch,
    topMargin=0.55 * inch,
    bottomMargin=0.55 * inch,
    title="First Aid Guide - Project Documentation",
)
doc.build(story)
print(OUTPUT)

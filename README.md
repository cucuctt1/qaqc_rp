# LocalTour — SQA/QC Report & Repository (`qaqc_rp`)

Workspace and deliverables for the **Software Quality Assurance & Quality Control (SQA/QC)** course project (**UEH — Nhóm 03**). The team evaluated the **LocalTour** application for tour discovery, comparison, and booking.

## Final submission

Download [Nhóm03.zip](Nhóm03.zip) and extract the entire archive to keep the evidence links working. Start with the [report](Final/Nhóm03_RevisedReport.pdf), [response to the reviewer](Final/Nhóm03_ResponseToReviewer.pdf), or [evidence workbook](Final/Nhóm03_SupportingEvidence.xlsx). The [evidence guide](Final/Evidence/TraCuu/README.md) explains how to follow a test case from the workbook to its log.

The [Final folder](Final/) also contains both editable Word sources. The [handoff](handoff/HANDOFF_LocalTour_SQA_QC_Final.md) lists the integrity checks and the acceptance status of the evaluated build.

## Repository Structure

```text
qaqc_rp/
├── Nhóm03.zip                       # Submission package
├── Final/                           # Final documents, sources, and evidence
├── LocalTour_SQA_QC_Working/        # Core SQA/QC documentation, registers, metrics, and evidence
│   ├── 00_Project_Control/          # Baseline inventory, gap analysis, consistency & decision logs
│   ├── 01_SQA_Planning/             # SQA Plan, quality objectives, checklists, review records, NCR
│   ├── 02_Requirements_and_Design_Quality/  # Requirements baseline, RTM Master, design reviews
│   ├── 03_QC_Test_Management/       # Master Test Plan, TC catalog, defect register, UAT, test tools
│   ├── 04_Metrics_and_Quality_Evaluation/   # Metrics dictionary/dashboard, RCA, CAPA, evaluation report
│   ├── 05_Evidence/                 # Automated test logs, screenshots, and verification artifacts
│   ├── 06_Final_Audit/              # Final documentation audit, readiness checklist, open gaps
│   └── 07_Training_Repair_Cycle/    # Repair & re-verification cycle records
├── LocalTour_Project/               # Main LocalTour application source, docs, planning, and tests
├── localtour_project_base/          # Baseline snapshot prior to QA fixes
├── localtour_project_fix/           # Remediated snapshot after QA defect fixes
├── localtour_qa_instructor/         # Defect catalog, seed manifest, fix patches, verification tests
├── Nhóm01_Quản Lí Dự Án CNTT/       # Original QLDA course archive (Sprints 1–7, UAT, ProjectLibre, reports)
├── QAQC_Document/                   # Course lecture slides and SQA/QC reference materials
├── handoff/                         # Handoff notes and execution plans
├── outputs/                         # Generated WBS and report outputs
├── MAU_DO_AN_HOC_PHAN_SQA_QC_UEH.docx  # UEH SQA/QC final report Word template
├── QUY_CHUAN_FORMAT_BAO_CAO_DOCX.md # Formatting standards for the Word report
└── qa-qc-test-completion.md         # 32-criterion test & documentation completion checklist
```

## Key Deliverables

- **SQA Planning & Audits** (`LocalTour_SQA_QC_Working/01_SQA_Planning/`, `06_Final_Audit/`): SQA plan, quality objectives & acceptance criteria, review checklists, nonconformance register, and final documentation audit against the 32 completion criteria.
- **Requirements & Traceability** (`LocalTour_SQA_QC_Working/02_Requirements_and_Design_Quality/`): Requirements baseline, change history, and Master Requirements Traceability Matrix (RTM).
- **QC Test Management & Evidence** (`LocalTour_SQA_QC_Working/03_QC_Test_Management/`, `05_Evidence/`): Master Test Plan, Test Case Catalog (`TC-01`–`TC-069`), Defect Register (`DEF-01`–`DEF-21`), Retest & Regression Matrix, UAT Reconciliation (`UAT-01`–`UAT-64`), security/performance/installation checks, and automated CLI test outputs.
- **Metrics & Quality Evaluation** (`LocalTour_SQA_QC_Working/04_Metrics_and_Quality_Evaluation/`): Quality Metrics Dictionary & Dashboard, Root Cause Analysis (RCA), CAPA register, and Quality Evaluation Report.
- **Baseline vs. Fix Verification** (`localtour_project_base/`, `localtour_project_fix/`, `localtour_qa_instructor/`): Controlled comparison between baseline and remediated builds, including defect catalog, patches, and verification tests.

## Team — Nhóm 03

| Member | Role |
| :--- | :--- |
| **Lê Trung Phong** | Project Manager, Developer |
| **Hồ Duy Hải** | Business Analyst, QA/Documentation |
| **Nguyễn Tuấn Khôi** | UI/UX Designer, Developer |
| **Nguyễn Minh Thức** | Developer, UI/UX Designer |
| **Đỗ Sơn Thành** | QA/Documentation, Business Analyst |

## Notes

- Original project management archives in `Nhóm01_Quản Lí Dự Án CNTT/` are preserved intact as audit baselines.
- See [`LocalTour_SQA_QC_Working/README.md`](LocalTour_SQA_QC_Working/README.md) for a detailed breakdown of the SQA/QC working package and [`QUY_CHUAN_FORMAT_BAO_CAO_DOCX.md`](QUY_CHUAN_FORMAT_BAO_CAO_DOCX.md) for Word report formatting rules.

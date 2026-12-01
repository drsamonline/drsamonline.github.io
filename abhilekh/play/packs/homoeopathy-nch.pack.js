/* homoeopathy-nch.pack.js — the NCH MES document pack.
 * SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
 * (c) 2026 Dr Sohil Momin
 *
 * A script, not a JSON file, because fetch() is blocked on file:// and this app
 * has to open by double-click on a hospital PC with no server.
 * Node can require() it; the browser gets it as window.ABHILEKH_PACK.
 */
(function (root) {
  var PACK = {
 "id": "homoeopathy-nch",
 "name": "Homoeopathy — NCH MES",
 "short": "Homoeopathy",
 "standard": "NCH (Minimum Essential Standards for Homoeopathic Colleges and Attached Hospitals) Regulations, 2024",
 "effective": "11 March 2024",
 "note": "Requirement summaries are written in our own words. Purchase the regulation for the notified text. Staffing and bed requirements carry annual relaxation orders — record the order you are relying on in the compliance file. Hindi is provided for the patient-facing charter only; every other block falls back to English and the export gate lists what is missing.",
 "categories": [
  "Manual",
  "Policy",
  "SOP",
  "Form",
  "Register",
  "Checklist",
  "Committee Record",
  "HR File",
  "Audit Tool",
  "Statutory Licence"
 ],
 "templates": [
  {
   "id": "quality-manual",
   "code": "QM",
   "title": "Quality Manual",
   "category": "Manual",
   "chapter": "Governance",
   "summary": "Master document tying every policy, SOP and record together, with cross-references and a document control list.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Purpose"
    },
    {
     "type": "p",
     "text": "This manual sets out how {hospital_name} organises quality, patient safety and compliance with the standards it is assessed against. It names the person accountable for each system and points to the document that describes it.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Scope"
    },
    {
     "type": "p",
     "text": "It applies to every department, every shift and every category of staff, including those on contract, and to the attached hospital and its teaching functions.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Quality policy and objectives"
    },
    {
     "type": "p",
     "text": "The quality policy is issued separately and displayed at the reception and in each ward. Measurable objectives for the year are set in the annual quality calendar and reviewed at the quality and safety committee.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "4. Organisation and accountability"
    },
    {
     "type": "p",
     "text": "The organisational chart is issued as a controlled document. The quality manager coordinates the quality programme; department heads are accountable for compliance within their departments.",
     "exemplar": true
    },
    {
     "type": "table",
     "cols": [
      "Function",
      "Accountable post",
      "Document that describes it"
     ],
     "rows": [
      [
       "",
       "",
       ""
      ],
      [
       "",
       "",
       ""
      ],
      [
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "5. Document and record control"
    },
    {
     "type": "p",
     "text": "All controlled documents are listed in the master document list with an identifier, version, issue date and review date. Obsolete versions are withdrawn from use and archived.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "6. Committees"
    },
    {
     "type": "p",
     "text": "The committees required by the standards, their terms of reference and their reporting lines are listed below. Each committee maintains a file containing its constitution order, meeting notices, agenda, minutes, action taken report and attendance sheets.",
     "exemplar": true
    },
    {
     "type": "table",
     "cols": [
      "Committee",
      "Chairperson",
      "Frequency",
      "Reports to"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "7. Clinical governance"
    },
    {
     "type": "p",
     "text": "Clinical care follows the documented case-taking and prescription formats. Adverse events, remedy reactions and medication errors are reported on the incident form and reviewed at the medical audit and mortality meeting.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "8. Patient rights and responsibilities"
    },
    {
     "type": "p",
     "text": "The patient charter is displayed in the waiting area in the languages spoken locally. Complaints are received through the grievance box, the front office and the hospital helpline, and are closed within the stated turnaround time.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "9. Monitoring and improvement"
    },
    {
     "type": "p",
     "text": "Indicators are collected monthly, reviewed against the previous quarter and escalated when a target is missed for two consecutive months. Corrective action is recorded on the CAPA form.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "10. Reference documents"
    },
    {
     "type": "table",
     "cols": [
      "Document ID",
      "Title",
      "Version"
     ],
     "rows": [
      [
       "",
       "",
       ""
      ],
      [
       "",
       "",
       ""
      ],
      [
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: signed quality policy displayed on site, master document list, committee files for the current year, minutes of the last three quality and safety meetings."
    }
   ]
  },
  {
   "id": "quality-policy",
   "code": "QP",
   "title": "Quality Policy and Objectives",
   "category": "Policy",
   "chapter": "Governance",
   "summary": "One-page policy statement with the year's measurable objectives.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Policy statement"
    },
    {
     "type": "p",
     "text": "{hospital_name} is committed to providing homoeopathic care that is safe, effective, patient-centred and delivered with dignity. We will meet the standards we are assessed against, comply with the law, and improve what we measure.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. What this means in practice"
    },
    {
     "type": "list",
     "items": [
      "Every patient is assessed by a qualified practitioner before treatment begins.",
      "Every prescription is legible, dated, signed and traceable to a potency and batch.",
      "Every adverse event is reported, investigated and acted upon.",
      "Every member of staff is oriented, trained and assessed for competence.",
      "Every complaint is acknowledged and answered within the stated time."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Objectives for the current year"
    },
    {
     "type": "table",
     "cols": [
      "Objective",
      "Indicator",
      "Target",
      "Owner"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: policy signed by the head of the institution and displayed, objectives tracked monthly on the indicator sheet."
    }
   ]
  },
  {
   "id": "committee-file",
   "code": "CF",
   "title": "Committee File — Constitution, Minutes, Action Taken",
   "category": "Committee Record",
   "chapter": "Governance",
   "summary": "Complete file for one committee: terms of reference, constitution order, notice, agenda, minutes, action taken report and attendance.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Terms of reference"
    },
    {
     "type": "p",
     "text": "Committee: {committee_name}. Chairperson: {committee_chair}. Member secretary: {committee_secretary}.",
     "exemplar": true
    },
    {
     "type": "p",
     "text": "The committee is constituted to review and advise on the matters listed below, and reports to the head of the institution.",
     "exemplar": true
    },
    {
     "type": "list",
     "items": [
      "To meet at the stated frequency and record attendance.",
      "To review the indicators and incidents placed before it.",
      "To record every decision with an owner and a target date.",
      "To follow up open actions at the next meeting."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Constitution order"
    },
    {
     "type": "p",
     "text": "Constituted by order of the {superintendent_desig}, {hospital_name}, to constitute the {committee_name} with effect from the date shown below.",
     "exemplar": true
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Name",
      "Designation",
      "Role in committee",
      "Signature"
     ],
     "rows": [],
     "repeat": "committee_members"
    },
    {
     "type": "h2",
     "text": "3. Meeting notice and agenda"
    },
    {
     "type": "table",
     "cols": [
      "Item",
      "Subject for discussion",
      "Presented by"
     ],
     "rows": [
      [
       "1",
       "Confirmation of previous minutes",
       ""
      ],
      [
       "2",
       "Review of open actions",
       ""
      ],
      [
       "3",
       "",
       ""
      ],
      [
       "4",
       "Any other matter",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Minutes of meeting"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Issues discussed",
      "Action to be initiated",
      "Responsibility",
      "Target date",
      "Status"
     ],
     "rows": [
      [
       "1",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "2",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "3",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "4",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "5. Action taken report"
    },
    {
     "type": "table",
     "cols": [
      "Action from meeting dated",
      "Action",
      "Owner",
      "Completed on",
      "Verified by"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "6. Attendance"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Name",
      "Designation",
      "Role in committee",
      "Signature"
     ],
     "rows": [],
     "repeat": "committee_members"
    },
    {
     "type": "evidence",
     "text": "Evidence: one file per committee for the current and previous year, with minutes signed by the chairperson and member secretary."
    }
   ]
  },
  {
   "id": "document-control-sop",
   "code": "SOP-DC",
   "title": "SOP — Document and Record Control",
   "category": "SOP",
   "chapter": "Governance",
   "summary": "How documents are written, numbered, approved, issued, revised and withdrawn.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Purpose"
    },
    {
     "type": "p",
     "text": "To ensure that only current, approved documents are in use, and that records are legible, retrievable and retained for the required period.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Scope"
    },
    {
     "type": "p",
     "text": "All policies, SOPs, formats, registers, checklists and manuals issued by the institution.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Responsibility"
    },
    {
     "type": "table",
     "cols": [
      "Activity",
      "Responsible",
      "Accountable"
     ],
     "rows": [
      [
       "Drafting",
       "",
       ""
      ],
      [
       "Review",
       "",
       ""
      ],
      [
       "Approval",
       "",
       ""
      ],
      [
       "Issue and distribution",
       "",
       ""
      ],
      [
       "Withdrawal of obsolete copies",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Procedure"
    },
    {
     "type": "list",
     "items": [
      "4.1 A new or revised document is drafted by the owning department on the approved format.",
      "4.2 The document is reviewed by the quality manager for consistency with other documents and with the applicable standard.",
      "4.3 It is approved by the designated authority and given a document identifier from the master list.",
      "4.4 The identifier, version, issue date and review date are recorded in the master document list.",
      "4.5 Copies are issued to the departments named in the distribution list; the previous version is stamped superseded and withdrawn.",
      "4.6 Every controlled document is reviewed at least once in twelve months, or earlier if the standard, the law or the organisation changes."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "5. Numbering convention"
    },
    {
     "type": "table",
     "cols": [
      "Element",
      "Meaning",
      "Example"
     ],
     "rows": [
      [
       "Prefix",
       "Institution",
       "{hospital_short_name}"
      ],
      [
       "Category",
       "Document type",
       "SOP"
      ],
      [
       "Serial",
       "Running number",
       "012"
      ],
      [
       "Version",
       "Revision",
       "1.0"
      ]
     ]
    },
    {
     "type": "h2",
     "text": "6. Records"
    },
    {
     "type": "p",
     "text": "Master document list, distribution list, superseded copy archive, and the record retention schedule.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: master document list current within the last month, at least one superseded document in the archive, distribution list signed."
    }
   ]
  },
  {
   "id": "incident-form",
   "code": "FRM-INC",
   "title": "Incident Reporting Form",
   "category": "Form",
   "chapter": "Governance",
   "summary": "Single form for clinical and non-clinical incidents, including near misses.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Incident details"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Date and time of incident",
       ""
      ],
      [
       "Location / department",
       ""
      ],
      [
       "Patient name and IPD / OPD number (if applicable)",
       ""
      ],
      [
       "Reported by (name, designation)",
       ""
      ],
      [
       "Date and time reported",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Type and severity"
    },
    {
     "type": "table",
     "cols": [
      "Classification",
      "Tick"
     ],
     "rows": [
      [
       "Near miss (no harm)",
       ""
      ],
      [
       "No harm",
       ""
      ],
      [
       "Minor harm",
       ""
      ],
      [
       "Moderate harm",
       ""
      ],
      [
       "Severe harm / sentinel event",
       ""
      ],
      [
       "Death",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Description of what happened"
    },
    {
     "type": "p",
     "text": "State the facts in sequence. Do not record opinions or names of staff in this section.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "4. Immediate action taken"
    },
    {
     "type": "p",
     "text": "",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "5. Root cause analysis required?"
    },
    {
     "type": "table",
     "cols": [
      "Decision",
      "By whom",
      "Date"
     ],
     "rows": [
      [
       "Yes / No",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "6. CAPA reference"
    },
    {
     "type": "table",
     "cols": [
      "CAPA number",
      "Owner",
      "Target date",
      "Closed on"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: incident register with every entry traced to a CAPA number and a closure date, reviewed at the quality and safety committee."
    }
   ]
  },
  {
   "id": "capa-form",
   "code": "FRM-CAPA",
   "title": "CAPA Form and Register",
   "category": "Form",
   "chapter": "Governance",
   "summary": "Corrective and preventive action, with effectiveness check.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Source"
    },
    {
     "type": "table",
     "cols": [
      "Source",
      "Reference number",
      "Date"
     ],
     "rows": [
      [
       "Incident / audit / complaint / review",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Problem statement"
    },
    {
     "type": "p",
     "text": "Describe the problem in one paragraph, with the data that shows it is a problem.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Root cause"
    },
    {
     "type": "p",
     "text": "State the cause identified by the analysis, not the symptom.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "4. Action plan"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Action",
      "Type (corrective / preventive)",
      "Owner",
      "Target date",
      "Status"
     ],
     "rows": [
      [
       "1",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "2",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "5. Effectiveness check"
    },
    {
     "type": "table",
     "cols": [
      "Check",
      "Date",
      "Result",
      "Verified by"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: CAPA register showing at least one closed loop in the last six months, with an effectiveness check recorded after the action."
    }
   ]
  },
  {
   "id": "internal-audit",
   "code": "AUD-INT",
   "title": "Internal Audit Plan and Report",
   "category": "Audit Tool",
   "chapter": "Governance",
   "summary": "Annual audit plan, audit checklist, findings and closure.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Annual audit plan"
    },
    {
     "type": "table",
     "cols": [
      "Area",
      "Criteria",
      "Auditor",
      "Month",
      "Status"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Audit details"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Area audited",
       ""
      ],
      [
       "Date",
       ""
      ],
      [
       "Auditor",
       ""
      ],
      [
       "Departments covered",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Findings"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Requirement",
      "Observation",
      "Evidence seen",
      "Grade",
      "CAPA no."
     ],
     "rows": [
      [
       "1",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "2",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "3",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Summary"
    },
    {
     "type": "p",
     "text": "Record the number of findings by grade, the areas with repeated findings, and whether the previous audit's actions were closed.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: audit plan for the year, at least one completed audit report per quarter, closure evidence for the previous audit."
    }
   ]
  },
  {
   "id": "opd-case-record",
   "code": "CLN-OPD",
   "title": "OPD Case Record — Classical Case Taking",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "Full homoeopathic case record: complaint with chronology, generals, particulars, constitution, miasm, repertorisation, prescription.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient particulars"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "OPD number",
       ""
      ],
      [
       "Name",
       ""
      ],
      [
       "Age / sex",
       ""
      ],
      [
       "Occupation",
       ""
      ],
      [
       "Address and phone",
       ""
      ],
      [
       "Referred by",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Presenting complaint with chronology"
    },
    {
     "type": "table",
     "cols": [
      "Complaint",
      "Duration",
      "Onset",
      "Progress",
      "Modalities (better / worse)"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. History of present illness"
    },
    {
     "type": "p",
     "text": "Record the evolution of the complaint in the patient's own words, in sequence, with treatment taken so far and its effect.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "4. Past, family, personal and treatment history"
    },
    {
     "type": "table",
     "cols": [
      "Category",
      "Details"
     ],
     "rows": [
      [
       "Past illnesses and surgeries",
       ""
      ],
      [
       "Family history",
       ""
      ],
      [
       "Personal history (diet, sleep, bowel, bladder, menses)",
       ""
      ],
      [
       "Treatment history, including potencies and response",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "5. Generals"
    },
    {
     "type": "table",
     "cols": [
      "Mental generals",
      "Physical generals"
     ],
     "rows": [
      [
       "",
       ""
      ],
      [
       "",
       ""
      ],
      [
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "6. Particulars"
    },
    {
     "type": "table",
     "cols": [
      "System",
      "Symptoms",
      "Modalities"
     ],
     "rows": [
      [
       "",
       "",
       ""
      ],
      [
       "",
       "",
       ""
      ],
      [
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "7. Constitutional and miasmatic analysis"
    },
    {
     "type": "table",
     "cols": [
      "Finding",
      "Entry"
     ],
     "rows": [
      [
       "Constitution / temperament",
       ""
      ],
      [
       "Predominant miasm",
       ""
      ],
      [
       "Miasmatic analysis",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "8. Physical examination and investigations"
    },
    {
     "type": "table",
     "cols": [
      "Parameter",
      "Observation"
     ],
     "rows": [
      [
       "General examination",
       ""
      ],
      [
       "Systemic examination",
       ""
      ],
      [
       "Investigations advised",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "9. Repertorisation and remedy selection"
    },
    {
     "type": "table",
     "cols": [
      "Rubric",
      "Grade",
      "Remedy 1",
      "Remedy 2",
      "Remedy 3"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "p",
     "text": "Total score, remedy selected, and the reasoning for it.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "10. Prescription"
    },
    {
     "type": "table",
     "cols": [
      "Remedy",
      "Potency",
      "Dose",
      "Repetition",
      "Dispensed by"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "11. Advice and follow-up date"
    },
    {
     "type": "p",
     "text": "",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: case records signed and dated by the practitioner, with the prescription traceable to the dispensing register."
    }
   ]
  },
  {
   "id": "follow-up",
   "code": "CLN-FU",
   "title": "Follow-up Record — Response and Direction of Cure",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "Tracks response, aggravation and amelioration, potency change and the reason for it.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "OPD / IPD number",
       ""
      ],
      [
       "Name",
       ""
      ],
      [
       "Follow-up number",
       ""
      ],
      [
       "Date",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Response since last visit"
    },
    {
     "type": "table",
     "cols": [
      "Observation",
      "Entry"
     ],
     "rows": [
      [
       "Change in the presenting complaint",
       ""
      ],
      [
       "Aggravation — when, how long, what followed",
       ""
      ],
      [
       "Amelioration",
       ""
      ],
      [
       "New symptoms",
       ""
      ],
      [
       "Direction of cure (inside out, above down, reverse order)",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Assessment"
    },
    {
     "type": "p",
     "text": "State whether the response is as expected, and the evidence for that judgement.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "4. Plan"
    },
    {
     "type": "table",
     "cols": [
      "Decision",
      "Detail"
     ],
     "rows": [
      [
       "Continue / change potency / change remedy / stop",
       ""
      ],
      [
       "Reason for the decision",
       ""
      ],
      [
       "Next follow-up date",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: follow-up entries in date order, with the reason for each potency change recorded."
    }
   ]
  },
  {
   "id": "discharge-summary",
   "code": "CLN-DS",
   "title": "Discharge Summary",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "Summary of the admission, treatment given, outcome and advice.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "IPD number",
       ""
      ],
      [
       "Name, age, sex",
       ""
      ],
      [
       "Date of admission",
       ""
      ],
      [
       "Date of discharge",
       ""
      ],
      [
       "Consultant",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Diagnosis on admission"
    },
    {
     "type": "p",
     "text": "",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Course in hospital"
    },
    {
     "type": "p",
     "text": "Record the treatment given, the potencies used, the response and any adverse event.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "4. Condition at discharge"
    },
    {
     "type": "table",
     "cols": [
      "Parameter",
      "Observation"
     ],
     "rows": [
      [
       "General condition",
       ""
      ],
      [
       "Vitals",
       ""
      ],
      [
       "Investigations",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "5. Advice on discharge"
    },
    {
     "type": "table",
     "cols": [
      "Remedy",
      "Potency",
      "Dose",
      "Duration"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "p",
     "text": "Diet, activity, follow-up date and when to return urgently.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: discharge summary signed by the treating practitioner and countersigned where required, copy given to the patient."
    }
   ]
  },
  {
   "id": "consent-general",
   "code": "CLN-CON",
   "title": "Informed Consent for Treatment",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "Consent in language the patient understands, with the specific risks explained.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient",
     "text_hi": "1. मरीज",
     "text_mr": "1. रुग्ण",
     "text_gu": "1. દર્દી"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Name",
       ""
      ],
      [
       "Age / sex",
       ""
      ],
      [
       "OPD / IPD number",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. What has been explained",
     "text_hi": "2. क्या समझाया गया है",
     "text_mr": "2. काय स्पष्ट केले गेले आहे",
     "text_gu": "2. શું સમજાવવામાં આવ્યું છે"
    },
    {
     "type": "p",
     "text": "The nature of the condition, the treatment proposed, the expected benefit, the alternatives, and the possibility of aggravation in the initial period. The explanation was given in a language the patient understands.",
     "exemplar": true,
     "text_hi": "स्थिति की प्रकृति, प्रस्तावित उपचार, अपेक्षित लाभ, विकल्प, और शुरुआती अवधि में बिगड़ने की संभावना। यह स्पष्टीकरण ऐसी भाषा में दिया गया जिसे मरीज समझता है।",
     "text_gu": "બીજની પ્રકૃતિ, સૂચિત સારવાર, અપેક્ષિત લાભ, વિકલ્પો અને પ્રારંભિક સમયગાળામાં બીમારી વધવાની શક્યતા. સમજૂતી દર્દી સમજતો હોય તેવી ભાષામાં આપવામાં આવી હતી."
    },
    {
     "type": "h2",
     "text": "3. Consent",
     "text_hi": "3. सहमति",
     "text_mr": "3. संमती",
     "text_gu": "3. સંમતિ"
    },
    {
     "type": "p",
     "text": "I have understood the explanation and give my consent for the treatment proposed, and for the sharing of my records with those involved in my care.",
     "exemplar": true,
     "text_hi": "मैंने स्पष्टीकरण समझ लिया है और प्रस्तावित उपचार के लिए, तथा अपनी देखभाल में शामिल लोगों के साथ अपने रिकॉर्ड साझा करने के लिए अपनी सहमति देता हूँ।",
     "text_mr": "मला दिलेले स्पष्टीकरण समजले आहे आणि प्रस्तावित उपचारांसाठी, तसेच माझ्या काळजीमध्ये सामील असलेल्यांसोबत माझ्या नोंदी शेअर करण्यासाठी मी माझी संमती देत आहे.",
     "text_gu": "હું સમજૂતી સમજી ગયો છું અને સૂચિત સારવાર માટે, અને મારી સંભાળમાં સામેલ લોકો સાથે મારા રેકોર્ડ શેર કરવા માટે મારી સંમતિ આપું છું."
    },
    {
     "type": "table",
     "cols": [
      "Patient / guardian name",
      "Relation",
      "Signature",
      "Date and time"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "table",
     "cols": [
      "Explained by (name, designation)",
      "Signature",
      "Date and time"
     ],
     "rows": [
      [
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: consents filed in the case record, with the language of explanation noted and a witness signature where the patient cannot sign."
    }
   ]
  },
  {
   "id": "lama-dama",
   "code": "CLN-LAMA",
   "title": "LAMA / DAMA Record",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "Record of discharge against medical advice, with the risks explained.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient",
     "text_mr": ""
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "IPD number",
       ""
      ],
      [
       "Name",
       ""
      ],
      [
       "Date and time of request",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Risks explained",
     "text_hi": "2. जोखिम समझाए गए",
     "text_mr": "1. स्पष्ट केलेले धोके",
     "text_gu": "2. જોખમો સમજાવવામાં આવ્યા છે"
    },
    {
     "type": "p",
     "text": "The patient or guardian was told the likely consequences of leaving before the treating practitioner advises, and that care may be resumed on return.",
     "exemplar": true,
     "text_hi": "मरीज या अभिभावक को बताया गया कि इलाज करने वाले चिकित्सक की सलाह से पहले चले जाने के संभावित परिणाम हो सकते हैं, और लौटने पर देखभाल फिर से शुरू की जा सकती है।",
     "text_gu": "દર્દી અથવા વાલીને સારવાર કરતા પ્રેક્ટિશનરની સલાહ પહેલાં છોડી જવાના સંભવિત પરિણામો વિશે જણાવવામાં આવ્યું હતું, અને પાછા ફરવા પર સંભાળ ફરી શરૂ થઈ શકે છે."
    },
    {
     "type": "h2",
     "text": "3. Statement",
     "text_hi": "3. बयान",
     "text_mr": "3. निवेदन",
     "text_gu": "3. નિવેદન"
    },
    {
     "type": "p",
     "text": "I am leaving against medical advice of my own accord and take responsibility for the decision.",
     "exemplar": true,
     "text_hi": "मैं अपनी मर्जी से चिकित्सीय सलाह के खिलाफ जा रहा हूँ और इस निर्णय की जिम्मेदारी लेता हूँ।",
     "text_mr": "मी स्वतःच्या इच्छेने वैद्यकीय सल्ल्याच्या विरुद्ध जात आहे आणि या निर्णयाची जबाबदारी घेत आहे.",
     "text_gu": "હું મારી પોતાની ઇચ્છાથી તબીબી સલાહ વિરુદ્ધ જઈ રહ્યો છું અને આ નિર્ણયની જવાબદારી લઉં છું."
    },
    {
     "type": "table",
     "cols": [
      "Name",
      "Relation",
      "Signature",
      "Witness",
      "Date and time"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: LAMA register with entries traced to a signed form in the case record."
    }
   ]
  },
  {
   "id": "referral",
   "code": "CLN-REF",
   "title": "Referral and Transfer Form",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "Referral out and transfer, with the clinical summary the receiving facility needs.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Name, age, sex",
       ""
      ],
      [
       "OPD / IPD number",
       ""
      ],
      [
       "Referring practitioner",
       ""
      ],
      [
       "Receiving facility",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Reason for referral"
    },
    {
     "type": "p",
     "text": "",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Clinical summary"
    },
    {
     "type": "table",
     "cols": [
      "Parameter",
      "Entry"
     ],
     "rows": [
      [
       "Provisional diagnosis",
       ""
      ],
      [
       "Treatment given",
       ""
      ],
      [
       "Investigations",
       ""
      ],
      [
       "Condition at transfer",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Handover"
    },
    {
     "type": "table",
     "cols": [
      "Accompanied by",
      "Mode of transport",
      "Time of departure",
      "Time of handover"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: referral register, copies of the form, and confirmation of receipt from the receiving facility for transfers."
    }
   ]
  },
  {
   "id": "adr-report",
   "code": "CLN-ADR",
   "title": "Adverse Drug Reaction / Remedy Reaction Report",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "Reports an unexpected reaction, with the potency, batch and outcome.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient and remedy"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Patient",
       ""
      ],
      [
       "Remedy and potency",
       ""
      ],
      [
       "Batch / source",
       ""
      ],
      [
       "Dose and duration before reaction",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Reaction"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Date of onset",
       ""
      ],
      [
       "Description",
       ""
      ],
      [
       "Severity",
       ""
      ],
      [
       "Action taken",
       ""
      ],
      [
       "Outcome",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Assessment"
    },
    {
     "type": "p",
     "text": "Whether this was an expected aggravation, an idiosyncratic reaction or unrelated, and the basis for that view.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "4. Action"
    },
    {
     "type": "table",
     "cols": [
      "Action on remedy",
      "Action on batch",
      "CAPA number"
     ],
     "rows": [
      [
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: ADR register reviewed at the pharmacy and therapeutics meeting, batch withdrawn where a batch defect is suspected."
    }
   ]
  },
  {
   "id": "potency-register",
   "code": "PHR-POT",
   "title": "Potency Tracking Register",
   "category": "Register",
   "chapter": "Pharmacy",
   "summary": "Chain from mother tincture upward, with source, batch and preparer for each potency.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Purpose"
    },
    {
     "type": "p",
     "text": "To make it possible, for any potency in the pharmacy, to trace it back to the mother tincture or source drug, the batch it came from, who prepared it and when.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Register"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Date",
      "Remedy",
      "Potency prepared",
      "From potency / source",
      "Batch of source",
      "Vehicle used",
      "Quantity",
      "Prepared by",
      "Checked by"
     ],
     "rows": [
      [
       "1",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "2",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "3",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "4",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "5",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Back-potency register"
    },
    {
     "type": "p",
     "text": "Where a stock is built up from a higher potency down, record the direction, the reason and the practitioner who authorised it.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: register current to the last working day, spot-check any potency on the shelf back to its source in under five minutes."
    }
   ]
  },
  {
   "id": "mother-tincture",
   "code": "PHR-MT",
   "title": "Mother Tincture Register",
   "category": "Register",
   "chapter": "Pharmacy",
   "summary": "Source, alcohol percentage, batch, receipt and consumption of each mother tincture.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Register"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Remedy",
      "Manufacturer",
      "Batch no.",
      "Mfg date",
      "Expiry",
      "Alcohol %",
      "Qty received",
      "Date received",
      "Balance",
      "Received by"
     ],
     "rows": [
      [
       "1",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "2",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "3",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "4",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Vehicle quality"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Vehicle (ethanol strength)",
      "Batch",
      "Test performed",
      "Result",
      "By"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: purchase invoices reconciled against the register, vehicle quality records, expired stock segregated."
    }
   ]
  },
  {
   "id": "dispensing-log",
   "code": "PHR-DIS",
   "title": "Dispensing Log",
   "category": "Register",
   "chapter": "Pharmacy",
   "summary": "Every issue against a prescription, with remedy, potency, quantity and dispenser.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Register"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Date",
      "Patient name",
      "OPD / IPD no.",
      "Prescriber",
      "Remedy",
      "Potency",
      "Quantity",
      "Batch",
      "Dispensed by"
     ],
     "rows": [
      [
       "1",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "2",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "3",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "4",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "5",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Controls"
    },
    {
     "type": "p",
     "text": "Prescriptions are checked for legibility, dose and potency before issue. Discrepancies are recorded and referred to the prescriber the same day.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: log reconciled to the daily OPD and IPD census for a sample day."
    }
   ]
  },
  {
   "id": "expiry-register",
   "code": "PHR-EXP",
   "title": "Expiry and Destruction Register",
   "category": "Register",
   "chapter": "Pharmacy",
   "summary": "Near-expiry review, withdrawal and witnessed destruction.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Near-expiry review"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Remedy / item",
      "Batch",
      "Expiry",
      "Qty",
      "Action (use first / withdraw)"
     ],
     "rows": [
      [
       "1",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "2",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "3",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Destruction"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Item",
      "Batch",
      "Qty",
      "Reason",
      "Method",
      "Witnessed by"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "p",
     "text": "Destruction is recorded on the day it happens, with the signature of the person destroying and one witness.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: register signed by two persons, no expired item on the dispensing shelf on inspection."
    }
   ]
  },
  {
   "id": "nursing-assessment",
   "code": "NUR-ASM",
   "title": "Nursing Assessment and Care Plan",
   "category": "Form",
   "chapter": "Nursing",
   "summary": "Assessment on admission and the plan that follows from it.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Name",
       ""
      ],
      [
       "IPD number",
       ""
      ],
      [
       "Date and time of assessment",
       ""
      ],
      [
       "Assessed by",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Assessment"
    },
    {
     "type": "table",
     "cols": [
      "Parameter",
      "Observation"
     ],
     "rows": [
      [
       "General condition",
       ""
      ],
      [
       "Vitals",
       ""
      ],
      [
       "Mobility and fall risk",
       ""
      ],
      [
       "Pressure ulcer risk",
       ""
      ],
      [
       "Nutrition and hydration",
       ""
      ],
      [
       "Pain",
       ""
      ],
      [
       "Skin and hygiene",
       ""
      ],
      [
       "Elimination",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Care plan"
    },
    {
     "type": "table",
     "cols": [
      "Problem identified",
      "Goal",
      "Nursing action",
      "Frequency",
      "Evaluation"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: assessment completed within the stated time of admission, care plan reviewed and countersigned each shift."
    }
   ]
  },
  {
   "id": "vitals-chart",
   "code": "NUR-VIT",
   "title": "Vital Signs Chart",
   "category": "Form",
   "chapter": "Nursing",
   "summary": "Four-hourly observations with the range for escalation stated.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient"
    },
    {
     "type": "table",
     "cols": [
      "Name",
      "IPD no.",
      "Bed",
      "Consultant"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Observations"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Time",
      "Temp",
      "Pulse",
      "BP",
      "Resp",
      "SpO2",
      "Weight",
      "Nurse"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Escalation"
    },
    {
     "type": "p",
     "text": "Record the values at which the treating practitioner must be informed, and to whom the call is made.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: chart complete for every admission, gaps explained, escalation recorded where a value crossed the stated range."
    }
   ]
  },
  {
   "id": "medication-record",
   "code": "NUR-MAR",
   "title": "Medication Administration Record",
   "category": "Form",
   "chapter": "Nursing",
   "summary": "Every dose given, by whom, and any omission with the reason.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient"
    },
    {
     "type": "table",
     "cols": [
      "Name",
      "IPD no.",
      "Allergies",
      "Consultant"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Record"
    },
    {
     "type": "table",
     "cols": [
      "Remedy / medicine",
      "Potency / dose",
      "Route",
      "Frequency",
      "Date",
      "Time",
      "Given by",
      "Omitted — reason"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: record signed at the time of administration, omissions explained, allergies recorded on the front of the chart."
    }
   ]
  },
  {
   "id": "faculty-file",
   "code": "HR-FAC",
   "title": "Faculty / Staff Personal File Checklist",
   "category": "HR File",
   "chapter": "Teaching",
   "summary": "Everything the file must contain, mapped to the schedule requirement it satisfies.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Identification"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Name",
       ""
      ],
      [
       "Designation",
       ""
      ],
      [
       "Department",
       ""
      ],
      [
       "Date of joining",
       ""
      ],
      [
       "Employee code",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Qualifications and registration"
    },
    {
     "type": "table",
     "cols": [
      "Qualification",
      "Institution",
      "Year",
      "Registration no.",
      "Council",
      "Valid to"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. File checklist"
    },
    {
     "type": "table",
     "cols": [
      "Document",
      "Present (Y/N)",
      "Verified by"
     ],
     "rows": [
      [
       "Application and CV",
       "",
       ""
      ],
      [
       "Degree and postgraduate certificates",
       "",
       ""
      ],
      [
       "Council registration, current",
       "",
       ""
      ],
      [
       "Appointment order",
       "",
       ""
      ],
      [
       "Job description signed",
       "",
       ""
      ],
      [
       "Joining report",
       "",
       ""
      ],
      [
       "Orientation record",
       "",
       ""
      ],
      [
       "Teaching experience certificates",
       "",
       ""
      ],
      [
       "Research publications",
       "",
       ""
      ],
      [
       "Attendance and leave record",
       "",
       ""
      ],
      [
       "Annual appraisal",
       "",
       ""
      ],
      [
       "Training and continuing education record",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Notes"
    },
    {
     "type": "p",
     "text": "Record any shortfall against the schedule requirement and the plan to close it.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: file complete for every faculty member, registration current, appraisal for the last year on file."
    }
   ]
  },
  {
   "id": "mes-staff-list",
   "code": "NCH-STAFF",
   "title": "Staff List Against MES Requirement",
   "category": "Checklist",
   "chapter": "Teaching",
   "summary": "Required versus available strength by department, with the relaxation order relied upon stated.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Basis"
    },
    {
     "type": "p",
     "text": "Requirement as per the Second and Third Schedules of the MES Regulations 2024, read with the relaxation order in force for the current academic year. State the order number and date relied upon.",
     "exemplar": true
    },
    {
     "type": "table",
     "cols": [
      "Relaxation order no.",
      "Date",
      "Academic year",
      "Applies to"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Teaching staff"
    },
    {
     "type": "table",
     "cols": [
      "Department",
      "Required",
      "Relaxed requirement",
      "Available",
      "Shortfall",
      "Remark"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Non-teaching and hospital staff"
    },
    {
     "type": "table",
     "cols": [
      "Category",
      "Required",
      "Relaxed requirement",
      "Available",
      "Shortfall",
      "Remark"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Bed strength"
    },
    {
     "type": "table",
     "cols": [
      "Requirement",
      "Sanctioned",
      "Functional",
      "Phased target for this year",
      "Achieved"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: list reconciled to appointment orders and attendance, signed by the principal and the medical superintendent."
    }
   ]
  },
  {
   "id": "licence-register",
   "code": "STL-REG",
   "title": "Statutory Licence Register",
   "category": "Statutory Licence",
   "chapter": "Statutory",
   "summary": "Every licence, its authority, validity and renewal owner — with the alert date.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Register"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Licence",
      "Number",
      "Issuing authority",
      "Issued",
      "Valid to",
      "Renewal due",
      "Owner",
      "Status"
     ],
     "rows": [
      [
       "1",
       "Clinical Establishments registration",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "2",
       "Fire NOC",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "3",
       "Biomedical waste authorisation",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "4",
       "Pharmacy / drug licence",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "5",
       "AERB licence (if radiology)",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "6",
       "PC-PNDT registration (if applicable)",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "7",
       "Narcotic drugs licence (if applicable)",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "8",
       "Pollution board consent",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "9",
       "FSSAI (dietary)",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "10",
       "Lift and boiler inspection",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Renewal discipline"
    },
    {
     "type": "p",
     "text": "An application is filed at least ninety days before expiry. The owner confirms filing in writing to the head of the institution, and the confirmation is filed with the licence copy.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: original certificates available on site, no licence expired, renewal applications filed within the stated lead time."
    }
   ]
  },
  {
   "id": "pharmacy-audit",
   "code": "AUD-PHR",
   "title": "Pharmacy Department Audit Checklist",
   "category": "Audit Tool",
   "chapter": "Departments",
   "summary": "Department audit with the checkpoints an assessor walks.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Audit details"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Department",
       "Pharmacy"
      ],
      [
       "Date",
       ""
      ],
      [
       "Auditor",
       ""
      ],
      [
       "Accompanied by",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Checkpoints"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Checkpoint",
      "Observation",
      "Compliant (Y/N/NA)",
      "CAPA no."
     ],
     "rows": [
      [
       "1",
       "Valid drug licence displayed and current",
       "",
       "",
       ""
      ],
      [
       "2",
       "Pharmacist qualification and registration on file",
       "",
       "",
       ""
      ],
      [
       "3",
       "Potency tracking register complete to date",
       "",
       "",
       ""
      ],
      [
       "4",
       "Mother tincture register reconciled to invoices",
       "",
       "",
       ""
      ],
      [
       "5",
       "No expired stock on dispensing shelves",
       "",
       "",
       ""
      ],
      [
       "6",
       "Dispensing log reconciled to prescriptions",
       "",
       "",
       ""
      ],
      [
       "7",
       "Storage temperature and humidity recorded",
       "",
       "",
       ""
      ],
      [
       "8",
       "Narcotic and controlled stock in double lock",
       "",
       "",
       ""
      ],
      [
       "9",
       "Prescription screening documented",
       "",
       "",
       ""
      ],
      [
       "10",
       "Adverse drug reaction register maintained",
       "",
       "",
       ""
      ],
      [
       "11",
       "Vehicle and ethanol quality records",
       "",
       "",
       ""
      ],
      [
       "12",
       "Fire safety and electrical points clear",
       "",
       "",
       ""
      ],
      [
       "13",
       "Pest control record current",
       "",
       "",
       ""
      ],
      [
       "14",
       "Staff trained in this year's SOP revisions",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Summary and closure"
    },
    {
     "type": "p",
     "text": "Record the number of non-compliances, the CAPA numbers raised, and the date of re-audit.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: audit completed at the planned frequency, findings closed, re-audit recorded."
    }
   ]
  },
  {
   "id": "ward-audit",
   "code": "AUD-WARD",
   "title": "Ward and Nursing Audit Checklist",
   "category": "Audit Tool",
   "chapter": "Departments",
   "summary": "Ward-level audit covering records, safety, infection control and patient experience.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Audit details"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Ward",
       ""
      ],
      [
       "Date",
       ""
      ],
      [
       "Auditor",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Checkpoints"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Checkpoint",
      "Observation",
      "Compliant (Y/N/NA)",
      "CAPA no."
     ],
     "rows": [
      [
       "1",
       "Case records complete and legible",
       "",
       "",
       ""
      ],
      [
       "2",
       "Nursing assessment within the stated time",
       "",
       "",
       ""
      ],
      [
       "3",
       "Care plan current and countersigned",
       "",
       "",
       ""
      ],
      [
       "4",
       "Vital signs chart complete",
       "",
       "",
       ""
      ],
      [
       "5",
       "Medication record signed at administration",
       "",
       "",
       ""
      ],
      [
       "6",
       "Hand hygiene compliance observed",
       "",
       "",
       ""
      ],
      [
       "7",
       "Biomedical waste segregated at source",
       "",
       "",
       ""
      ],
      [
       "8",
       "Crash cart checked and sealed",
       "",
       "",
       ""
      ],
      [
       "9",
       "Oxygen and suction functional",
       "",
       "",
       ""
      ],
      [
       "10",
       "Patient charter displayed and understood",
       "",
       "",
       ""
      ],
      [
       "11",
       "Call bell within reach and working",
       "",
       "",
       ""
      ],
      [
       "12",
       "Fall and pressure ulcer risk assessed",
       "",
       "",
       ""
      ],
      [
       "13",
       "Cleaning schedule displayed and signed",
       "",
       "",
       ""
      ],
      [
       "14",
       "Staff on duty as per roster",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Summary"
    },
    {
     "type": "p",
     "text": "",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: audit frequency met, findings closed, improvement visible against the previous audit."
    }
   ]
  },
  {
   "id": "acute-case",
   "code": "CLN-ACU",
   "title": "Acute Case Record",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "The short record for an acute episode, without the full chronic work-up.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "OPD number",
       ""
      ],
      [
       "Name, age, sex",
       ""
      ],
      [
       "Date and time",
       ""
      ],
      [
       "Seen by",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Acute complaint"
    },
    {
     "type": "table",
     "cols": [
      "Complaint",
      "Onset",
      "Character",
      "Modalities",
      "Concomitants"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Examination"
    },
    {
     "type": "table",
     "cols": [
      "Parameter",
      "Observation"
     ],
     "rows": [
      [
       "General condition",
       ""
      ],
      [
       "Temperature, pulse, BP, respiration",
       ""
      ],
      [
       "Systemic examination",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Prescription"
    },
    {
     "type": "table",
     "cols": [
      "Remedy",
      "Potency",
      "Dose",
      "Repetition",
      "Advice"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "5. Review"
    },
    {
     "type": "p",
     "text": "Record the response at the stated interval and whether the patient needs admission or referral.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: acute records for a sample week, with the review recorded and referral used where indicated."
    }
   ]
  },
  {
   "id": "mlc",
   "code": "CLN-MLC",
   "title": "Medico-legal Case Register and Certificate",
   "category": "Register",
   "chapter": "Clinical",
   "summary": "What makes a case medico-legal, who is informed, and what is preserved.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. What makes it medico-legal"
    },
    {
     "type": "list",
     "items": [
      "Any injury or condition suggesting assault, poisoning or criminal abortion.",
      "Road traffic accident.",
      "Burns and suspected self-harm.",
      "Unnatural death or brought dead.",
      "Cases where the police, a court or a magistrate asks for a record."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Register"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Date and time",
      "Patient",
      "Hospital no.",
      "Nature",
      "Police informed",
      "Officer and station",
      "MLC number"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Certificate"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Patient",
       ""
      ],
      [
       "Date and time of examination",
       ""
      ],
      [
       "Injuries with type, size and site",
       ""
      ],
      [
       "Probable age of injury",
       ""
      ],
      [
       "Opinion",
       ""
      ],
      [
       "Examined by",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Preservation"
    },
    {
     "type": "p",
     "text": "Samples, clothing and documents are preserved as required and handed over against a receipt. Records are never altered after the fact; corrections are made by a dated addendum.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: MLC register, certificates signed, police intimation recorded, addenda used instead of overwriting."
    }
   ]
  },
  {
   "id": "birth-register",
   "code": "CLN-BIR",
   "title": "Birth Register",
   "category": "Register",
   "chapter": "Clinical",
   "summary": "Notification of a birth, as the Registration of Births and Deaths Act requires.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Register"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Date and time of birth",
      "Mother's name",
      "Sex",
      "Weight",
      "Place",
      "Attendant",
      "Registration number",
      "Notified on"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Notification"
    },
    {
     "type": "p",
     "text": "Every birth is notified to the local registrar within the period the Act allows, and the parents are told how to obtain the certificate.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: register current, notifications filed inside the statutory period, receipts kept."
    }
   ]
  },
  {
   "id": "death-summary",
   "code": "CLN-DTH",
   "title": "Death Summary and Death Register",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "The clinical summary and the statutory notification of a death.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Summary"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Patient and hospital number",
       ""
      ],
      [
       "Date and time of death",
       ""
      ],
      [
       "Admission diagnosis",
       ""
      ],
      [
       "Course in hospital",
       ""
      ],
      [
       "Cause of death, immediate and underlying",
       ""
      ],
      [
       "Interval between onset and death",
       ""
      ],
      [
       "Certified by",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Register"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Date and time",
      "Patient",
      "Age / sex",
      "Cause",
      "Medico-legal",
      "Notified on"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: summaries signed by the treating practitioner, register reconciled to case records, medico-legal deaths flagged."
    }
   ]
  },
  {
   "id": "restraint",
   "code": "CLN-RST",
   "title": "Restraint Use Record",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "Restraint is a clinical decision, recorded, monitored and reviewed.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Decision"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Patient",
       ""
      ],
      [
       "Reason",
       ""
      ],
      [
       "Alternatives tried",
       ""
      ],
      [
       "Ordered by",
       ""
      ],
      [
       "Start time",
       ""
      ],
      [
       "Planned review",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Monitoring"
    },
    {
     "type": "table",
     "cols": [
      "Time",
      "Observation",
      "Patient response",
      "Staff",
      "Signature"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Release"
    },
    {
     "type": "p",
     "text": "Restraint is released at the earliest safe moment, the reason is recorded, and the episode is reviewed at the clinical audit.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: restraint records with monitoring at the stated interval, review recorded, alternatives documented."
    }
   ]
  },
  {
   "id": "paediatric-consent",
   "code": "CLN-PED",
   "title": "Consent for a Minor",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "Who consents for a child, and what is explained to the guardian.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Child's name and age",
       ""
      ],
      [
       "OPD / IPD number",
       ""
      ],
      [
       "Guardian name and relation",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Explanation"
    },
    {
     "type": "p",
     "text": "The condition, the treatment proposed, the expected benefit, the alternatives and the risks were explained to the guardian in a language they understand.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Consent"
    },
    {
     "type": "table",
     "cols": [
      "Guardian name",
      "Relation",
      "Signature",
      "Date and time",
      "Witness"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: guardian consent in the paediatric record, relation recorded, witness where the guardian cannot read."
    }
   ]
  },
  {
   "id": "code-blue",
   "code": "CLN-CB",
   "title": "Code Blue Register",
   "category": "Register",
   "chapter": "Clinical",
   "summary": "Every resuscitation, what was done and what was learned.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Register"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Date",
      "Time called",
      "Ward",
      "Time team arrived",
      "Outcome",
      "Reviewed on"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Review"
    },
    {
     "type": "p",
     "text": "Every event is reviewed within the stated time, with the timeline reconstructed from the record and the crash cart log.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: register complete, at least one event reviewed with a debrief note."
    }
   ]
  },
  {
   "id": "ambulance",
   "code": "CLN-AMB",
   "title": "Ambulance and Transport Record",
   "category": "Register",
   "chapter": "Clinical",
   "summary": "Vehicle, crew, equipment and the patient carried.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Vehicle"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Registration",
       ""
      ],
      [
       "Type",
       ""
      ],
      [
       "Equipment check date",
       ""
      ],
      [
       "Oxygen",
       ""
      ],
      [
       "Driver and EMT",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Trip register"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Patient",
      "From",
      "To",
      "Crew",
      "Oxygen given",
      "Time out",
      "Time in"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: equipment check current, trip register complete, crew trained in basic life support."
    }
   ]
  },
  {
   "id": "posh",
   "code": "GOV-POSH",
   "title": "Committee File — Prevention of Sexual Harassment",
   "category": "Committee Record",
   "chapter": "Governance",
   "summary": "The internal committee the 2013 Act requires, and what it must keep.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Constitution"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Name",
      "Designation",
      "Role in committee",
      "Signature"
     ],
     "rows": [
      [
       "1",
       "",
       "",
       "Presiding officer",
       ""
      ],
      [
       "2",
       "",
       "",
       "Member",
       ""
      ],
      [
       "3",
       "",
       "",
       "Member",
       ""
      ],
      [
       "4",
       "",
       "",
       "External member",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. What the committee does"
    },
    {
     "type": "list",
     "items": [
      "Receives complaints in writing within the limitation period.",
      "Completes inquiry within the statutory timeline.",
      "Maintains confidentiality.",
      "Submits the annual report to the employer and the district officer."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Case register"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Date received",
      "Nature (no names)",
      "Inquiry closed on",
      "Outcome",
      "Reported on"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: committee constituted with an external member, annual report filed, register kept without identifying details."
    }
   ]
  },
  {
   "id": "mr-retention",
   "code": "MRD-RET",
   "title": "Record Retention and Destruction Policy",
   "category": "Policy",
   "chapter": "MRD",
   "summary": "How long each record is kept, and how it is destroyed.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Retention"
    },
    {
     "type": "table",
     "cols": [
      "Record type",
      "Retention",
      "Authority for the period"
     ],
     "rows": [
      [
       "Adult in-patient",
       "",
       ""
      ],
      [
       "Paediatric in-patient",
       ""
      ],
      [
       "Medico-legal",
       ""
      ],
      [
       "Out-patient",
       ""
      ],
      [
       "Registers",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Destruction"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Record range",
      "Count",
      "Method",
      "Authorised by",
      "Witness"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: policy approved, destruction register signed by two persons, no medico-legal record destroyed."
    }
   ]
  },
  {
   "id": "mrd-filing",
   "code": "MRD-FIL",
   "title": "Filing, Assembly and Deficiency SOP",
   "category": "SOP",
   "chapter": "MRD",
   "summary": "How a discharged record becomes a filed record.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Assembly order"
    },
    {
     "type": "list",
     "items": [
      "Identification and consent.",
      "Admission record and initial assessment.",
      "Progress notes in date order.",
      "Investigations.",
      "Medication chart.",
      "Discharge summary."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Deficiency check"
    },
    {
     "type": "table",
     "cols": [
      "Deficiency",
      "Cases",
      "Returned to",
      "Returned on",
      "Closed on"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: filing backlog inside target, deficiency list closed, sample record assembled in the stated order."
    }
   ]
  },
  {
   "id": "appraisal-hom",
   "code": "HR-APP",
   "title": "Staff Performance Appraisal",
   "category": "HR File",
   "chapter": "HR",
   "summary": "Annual appraisal with a development plan.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Employee"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Name",
       ""
      ],
      [
       "Designation",
       ""
      ],
      [
       "Department",
       ""
      ],
      [
       "Period",
       ""
      ],
      [
       "Appraiser",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Assessment"
    },
    {
     "type": "table",
     "cols": [
      "Area",
      "Rating",
      "Comment"
     ],
     "rows": [
      [
       "Clinical or technical competence",
       "",
       ""
      ],
      [
       "Case documentation",
       "",
       ""
      ],
      [
       "Teamwork",
       "",
       ""
      ],
      [
       "Attendance",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Development plan"
    },
    {
     "type": "table",
     "cols": [
      "Need",
      "Action",
      "By when"
     ],
     "rows": [
      [
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: appraisal for every employee for the last year, signed by both."
    }
   ]
  },
  {
   "id": "training-calendar",
   "code": "TRN-CAL",
   "title": "Training Calendar",
   "category": "Register",
   "chapter": "Training",
   "summary": "What is planned for the year, for whom, and who teaches it.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Calendar"
    },
    {
     "type": "table",
     "cols": [
      "Month",
      "Topic",
      "Audience",
      "Trainer",
      "Mandatory",
      "Done"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Mandatory topics"
    },
    {
     "type": "list",
     "items": [
      "Infection control and hand hygiene.",
      "Fire and evacuation.",
      "Patient rights and consent.",
      "Incident reporting.",
      "Biomedical waste segregation.",
      "Code blue and basic life support."
     ],
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: calendar for the year, mandatory topics covered, attendance sheets on file."
    }
   ]
  },
  {
   "id": "training-attendance",
   "code": "TRN-ATT",
   "title": "Training Attendance and Effectiveness",
   "category": "Register",
   "chapter": "Training",
   "summary": "Who attended, what they scored, and whether practice changed.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Attendance"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Topic",
      "Name",
      "Designation",
      "Pre-test",
      "Post-test",
      "Signature"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Effectiveness"
    },
    {
     "type": "table",
     "cols": [
      "Topic",
      "Method of evaluation",
      "Result",
      "Action taken"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Note"
    },
    {
     "type": "p",
     "text": "A pre and post score shows knowledge moved. It does not show practice moved; the effectiveness row is where that is recorded, by observation or audit.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: attendance sheets for the year, scores recorded, at least one effectiveness evaluation with an action."
    }
   ]
  },
  {
   "id": "orientation",
   "code": "TRN-ORI",
   "title": "Orientation Checklist for a New Joiner",
   "category": "HR File",
   "chapter": "Training",
   "summary": "What a new person is shown before working unsupervised.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Details"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Name",
       ""
      ],
      [
       "Designation",
       ""
      ],
      [
       "Department",
       ""
      ],
      [
       "Joining date",
       ""
      ],
      [
       "Oriented by",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Checklist"
    },
    {
     "type": "table",
     "cols": [
      "Item",
      "Done",
      "Date",
      "Signed by"
     ],
     "rows": [
      [
       "Hospital tour and facilities",
       "",
       "",
       ""
      ],
      [
       "Fire exits and evacuation",
       "",
       "",
       ""
      ],
      [
       "Infection control and hand hygiene",
       "",
       "",
       ""
      ],
      [
       "Patient rights and consent",
       "",
       "",
       ""
      ],
      [
       "Incident and ADR reporting",
       "",
       "",
       ""
      ],
      [
       "Records and documentation",
       "",
       "",
       ""
      ],
      [
       "Job-specific training",
       "",
       "",
       ""
      ],
      [
       "Supervised practice completed",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: checklist complete and signed before independent practice, kept in the personal file."
    }
   ]
  },
  {
   "id": "hr-personal-file",
   "code": "HR-PF",
   "title": "Personal File Checklist",
   "category": "HR File",
   "chapter": "HR",
   "summary": "What every staff file must contain.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Employee"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Name",
       ""
      ],
      [
       "Designation",
       ""
      ],
      [
       "Department",
       ""
      ],
      [
       "Employee code",
       ""
      ],
      [
       "Date of joining",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Contents"
    },
    {
     "type": "table",
     "cols": [
      "Document",
      "Present",
      "Verified by",
      "Date"
     ],
     "rows": [
      [
       "Application and CV",
       "",
       "",
       ""
      ],
      [
       "Qualification certificates",
       "",
       "",
       ""
      ],
      [
       "Council registration, current",
       "",
       "",
       ""
      ],
      [
       "Appointment order",
       "",
       "",
       ""
      ],
      [
       "Job description signed",
       "",
       "",
       ""
      ],
      [
       "Joining report",
       "",
       "",
       ""
      ],
      [
       "Orientation checklist",
       "",
       "",
       ""
      ],
      [
       "Attendance and leave record",
       "",
       "",
       ""
      ],
      [
       "Appraisal",
       "",
       "",
       ""
      ],
      [
       "Training record",
       "",
       "",
       ""
      ],
      [
       "Health record",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: file complete for every employee, registration current, appraisal for the last year."
    }
   ]
  },
  {
   "id": "mrd-retrieval",
   "code": "MRD-RTV",
   "title": "SOP — Record Retrieval and Confidentiality",
   "category": "SOP",
   "chapter": "MRD",
   "summary": "Who may pull a record, how it is tracked, and what leaves the department.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Request"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Requester",
       ""
      ],
      [
       "Purpose",
       ""
      ],
      [
       "Record",
       ""
      ],
      [
       "Authorised by",
       ""
      ],
      [
       "Date out",
       ""
      ],
      [
       "Due back",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Rules"
    },
    {
     "type": "list",
     "items": [
      "Records leave only against a signed request.",
      "The signing-out register is completed before the record leaves.",
      "Photocopies are made by MRD staff, not by the requester.",
      "Court and insurance requests are routed through the head of the institution."
     ],
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: signing-out register complete, no record out beyond the due date, copies accounted for."
    }
   ]
  },
  {
   "id": "icd-coding",
   "code": "MRD-ICD",
   "title": "ICD Coding Record",
   "category": "Register",
   "chapter": "MRD",
   "summary": "The diagnosis code for each discharge, and who assigned it.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Record"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "IPD no.",
      "Discharge date",
      "Principal diagnosis",
      "ICD code",
      "Secondary diagnosis",
      "Code",
      "Coded by",
      "Checked by"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Quality"
    },
    {
     "type": "p",
     "text": "A sample is checked monthly against the case record; disagreements are resolved with the treating practitioner and recorded.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: coding complete for discharged patients, monthly check recorded, agreement rate tracked."
    }
   ]
  },
  {
   "id": "kpi-sheet",
   "code": "QS-KPI",
   "title": "Quality Indicator Tracking Sheet",
   "category": "Register",
   "chapter": "Quality",
   "summary": "Monthly indicator data with target, variance and action.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Indicators"
    },
    {
     "type": "table",
     "cols": [
      "Indicator",
      "Target",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
      "Jan",
      "Feb",
      "Mar"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Analysis"
    },
    {
     "type": "p",
     "text": "Where a target is missed for two consecutive months, the reason and the action are recorded against the indicator and reported to the quality committee.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: twelve months of data, variance explained, action recorded where missed."
    }
   ]
  },
  {
   "id": "quality-calendar",
   "code": "QS-CAL",
   "title": "Annual Quality Calendar",
   "category": "Policy",
   "chapter": "Quality",
   "summary": "The year at a glance: audits, committee meetings, reviews and drills.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Calendar"
    },
    {
     "type": "table",
     "cols": [
      "Month",
      "Activity",
      "Owner",
      "Output"
     ],
     "rows": [
      [
       "April",
       "",
       "",
       ""
      ],
      [
       "May",
       "",
       "",
       ""
      ],
      [
       "June",
       "",
       "",
       ""
      ],
      [
       "July",
       "",
       "",
       ""
      ],
      [
       "August",
       "",
       "",
       ""
      ],
      [
       "September",
       "",
       "",
       ""
      ],
      [
       "October",
       "",
       "",
       ""
      ],
      [
       "November",
       "",
       "",
       ""
      ],
      [
       "December",
       "",
       "",
       ""
      ],
      [
       "January",
       "",
       "",
       ""
      ],
      [
       "February",
       "",
       "",
       ""
      ],
      [
       "March",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: calendar approved and displayed, activities held at the stated frequency."
    }
   ]
  },
  {
   "id": "bmw-register",
   "code": "IPC-BMW",
   "title": "Biomedical Waste Register",
   "category": "Register",
   "chapter": "Infection Control",
   "summary": "Segregation and handover to the common facility.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Authorisation"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Authorisation number",
       ""
      ],
      [
       "Valid to",
       ""
      ],
      [
       "Common facility",
       ""
      ],
      [
       "Nodal officer",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Register"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Category",
      "Weight (kg)",
      "Handed to",
      "Vehicle no.",
      "Signature"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: authorisation valid, register reconciled to the facility's receipts, staff trained this year."
    }
   ]
  },
  {
   "id": "hospital-stats",
   "code": "NCH-STAT",
   "title": "Hospital Statistics for the Teaching Requirement",
   "category": "Register",
   "chapter": "Teaching",
   "summary": "The numbers the council asks for: beds, occupancy, out-patients, teaching load.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Monthly figures"
    },
    {
     "type": "table",
     "cols": [
      "Month",
      "Sanctioned beds",
      "Functional beds",
      "Admissions",
      "Discharges",
      "Bed occupancy %",
      "OPD new",
      "OPD follow-up",
      "Deaths"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Teaching load"
    },
    {
     "type": "table",
     "cols": [
      "Department",
      "Teaching beds",
      "Faculty",
      "Students posted",
      "OPD sessions"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Reconciliation"
    },
    {
     "type": "p",
     "text": "Figures are reconciled monthly to the admission register, the discharge register and the death register before submission.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: monthly figures reconciled to the registers, signed by the medical superintendent, retained for the period the council asks for."
    }
   ]
  },
  {
   "id": "handover",
   "code": "NUR-HND",
   "title": "Shift Handover Record",
   "category": "Form",
   "chapter": "Nursing",
   "summary": "What passes from one shift to the next, and who signed for it.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Shift"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Date",
       ""
      ],
      [
       "Shift",
       ""
      ],
      [
       "Ward",
       ""
      ],
      [
       "Outgoing nurse",
       ""
      ],
      [
       "Incoming nurse",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Patients of concern"
    },
    {
     "type": "table",
     "cols": [
      "Bed",
      "Patient",
      "Issue",
      "Action taken",
      "Action needed"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Ward status"
    },
    {
     "type": "table",
     "cols": [
      "Item",
      "Count / status",
      "Remark"
     ],
     "rows": [
      [
       "Beds occupied",
       "",
       ""
      ],
      [
       "Admissions this shift",
       "",
       ""
      ],
      [
       "Discharges",
       "",
       ""
      ],
      [
       "Critical results pending",
       "",
       ""
      ],
      [
       "Equipment out of order",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: handover recorded every shift and signed by both nurses."
    }
   ]
  },
  {
   "id": "intake-output",
   "code": "NUR-IO",
   "title": "Intake and Output Chart",
   "category": "Form",
   "chapter": "Nursing",
   "summary": "Fluid balance, when it matters and how it is totalled.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient"
    },
    {
     "type": "table",
     "cols": [
      "Name",
      "IPD no.",
      "Bed",
      "Consultant"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Intake"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Time",
      "Oral",
      "IV",
      "Other",
      "Total",
      "Nurse"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Output"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Time",
      "Urine",
      "Vomit",
      "Drain",
      "Other",
      "Total",
      "Nurse"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Daily total"
    },
    {
     "type": "p",
     "text": "Record the 24-hour total and whether it was reported to the treating practitioner.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: charts complete for patients on fluid monitoring, 24-hour totals reported."
    }
   ]
  },
  {
   "id": "risk-assessment",
   "code": "NUR-RSK",
   "title": "Fall and Pressure Ulcer Risk Assessment",
   "category": "Form",
   "chapter": "Nursing",
   "summary": "The score on admission, the prevention that follows, and the reassessment.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Fall risk"
    },
    {
     "type": "table",
     "cols": [
      "Factor",
      "Score",
      "Notes"
     ],
     "rows": [
      [
       "History of falls",
       "",
       ""
      ],
      [
       "Mobility aid or unsteady gait",
       "",
       ""
      ],
      [
       "Sedation or medication",
       "",
       ""
      ],
      [
       "Confusion",
       "",
       ""
      ],
      [
       "Total",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Pressure ulcer risk"
    },
    {
     "type": "table",
     "cols": [
      "Factor",
      "Score",
      "Notes"
     ],
     "rows": [
      [
       "Mobility",
       "",
       ""
      ],
      [
       "Moisture",
       "",
       ""
      ],
      [
       "Nutrition",
       "",
       ""
      ],
      [
       "Friction and shear",
       "",
       ""
      ],
      [
       "Total",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Prevention"
    },
    {
     "type": "table",
     "cols": [
      "Measure",
      "In place",
      "Reviewed on"
     ],
     "rows": [
      [
       "Bed rails",
       "",
       ""
      ],
      [
       "Call bell in reach",
       "",
       ""
      ],
      [
       "Repositioning schedule",
       "",
       ""
      ],
      [
       "Pressure-relieving mattress",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: assessment within the stated time of admission, prevention recorded, reassessment at the stated frequency."
    }
   ]
  },
  {
   "id": "ward-cleaning",
   "code": "NUR-CLN",
   "title": "Ward Cleaning and Housekeeping Log",
   "category": "Register",
   "chapter": "Nursing",
   "summary": "What is cleaned, how often, and who signs for it.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Schedule"
    },
    {
     "type": "table",
     "cols": [
      "Area",
      "Method",
      "Frequency",
      "Done on",
      "By"
     ],
     "rows": [
      [
       "Floor",
       "",
       "",
       "",
       ""
      ],
      [
       "Beds and rails",
       "",
       "",
       "",
       ""
      ],
      [
       "Toilet",
       "",
       "",
       "",
       ""
      ],
      [
       "High-touch surfaces",
       "",
       "",
       "",
       ""
      ],
      [
       "Linen change",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Terminal cleaning"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Bed",
      "Reason",
      "Done by",
      "Checked by"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: log current, terminal cleaning recorded after discharge or death."
    }
   ]
  },
  {
   "id": "stock-register",
   "code": "PHR-STK",
   "title": "Pharmacy Stock Register",
   "category": "Register",
   "chapter": "Pharmacy",
   "summary": "Receipt, issue and balance for every item held.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Register"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Item",
      "Batch",
      "Receipt",
      "Issue",
      "Balance",
      "Date",
      "Checked by"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Reconciliation"
    },
    {
     "type": "p",
     "text": "Physical stock is counted monthly and reconciled to the register; differences are investigated and recorded with the reason.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: register current, monthly reconciliation signed, differences explained."
    }
   ]
  },
  {
   "id": "procedure-consent",
   "code": "CLN-PCS",
   "title": "Consent for a Procedure",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "The consent a procedure needs, beyond general treatment consent.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Name",
       ""
      ],
      [
       "OPD / IPD number",
       ""
      ],
      [
       "Procedure proposed",
       ""
      ],
      [
       "Practitioner",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Explanation"
    },
    {
     "type": "p",
     "text": "The reason for the procedure, what it involves, the expected benefit, the risks, the alternatives, and what happens if it is not done.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Consent"
    },
    {
     "type": "table",
     "cols": [
      "Name",
      "Relation",
      "Signature",
      "Date and time",
      "Witness"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: procedure consent in the record before the procedure, in the language of explanation."
    }
   ]
  },
  {
   "id": "mortuary",
   "code": "CLN-MOR",
   "title": "Mortuary and Body Handover Record",
   "category": "Register",
   "chapter": "Clinical",
   "summary": "Where the body is kept, who released it, and to whom.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Register"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Patient",
      "Date and time of death",
      "Mortuary number",
      "Kept in",
      "Released on",
      "Released to",
      "Relation",
      "Signature"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Identification"
    },
    {
     "type": "p",
     "text": "Identity is confirmed with two identifiers before handover, and the person receiving signs for it.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: register complete, identity confirmed, handover signed, medico-legal cases released only to the authority."
    }
   ]
  },
  {
   "id": "posting-log",
   "code": "NCH-POST",
   "title": "Clinical Posting and Teaching Log",
   "category": "Register",
   "chapter": "Teaching",
   "summary": "Who was posted where, taught by whom, and how attendance was taken.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Posting"
    },
    {
     "type": "table",
     "cols": [
      "Month",
      "Department",
      "Students",
      "Faculty in charge",
      "Hours"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Teaching sessions"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Topic",
      "Faculty",
      "Students present",
      "Signature"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: log for the year, attendance signed, hours meet the curriculum requirement."
    }
   ]
  },
  {
   "id": "feedback",
   "code": "QS-FDB",
   "title": "Patient Feedback Survey",
   "category": "Form",
   "chapter": "Quality",
   "summary": "What patients are asked, in a form they can actually finish.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. About your visit"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "OPD / IPD number (optional)",
       ""
      ],
      [
       "Department",
       ""
      ],
      [
       "Date",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Rate each"
    },
    {
     "type": "table",
     "cols": [
      "Question",
      "Very good",
      "Good",
      "Fair",
      "Poor"
     ],
     "rows": [
      [
       "Waiting time at registration",
       "",
       "",
       "",
       ""
      ],
      [
       "Time before you were seen",
       "",
       "",
       "",
       ""
      ],
      [
       "How clearly the doctor explained",
       "",
       "",
       "",
       ""
      ],
      [
       "Privacy during examination",
       "",
       "",
       "",
       ""
      ],
      [
       "Behaviour of nursing staff",
       "",
       "",
       "",
       ""
      ],
      [
       "Cleanliness of the ward or room",
       "",
       "",
       "",
       ""
      ],
      [
       "Pharmacy: availability of medicine",
       "",
       "",
       "",
       ""
      ],
      [
       "Billing: clarity of the bill",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. In your words"
    },
    {
     "type": "table",
     "cols": [
      "Question",
      "Answer"
     ],
     "rows": [
      [
       "What went well?",
       ""
      ],
      [
       "What should we improve?",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Would you recommend us?"
    },
    {
     "type": "table",
     "cols": [
      "Yes",
      "No",
      "Not sure"
     ],
     "rows": [
      [
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: surveys collected at the stated frequency, results summarised monthly and reported to the quality committee."
    }
   ]
  },
  {
   "id": "complaint-letter",
   "code": "QS-LTR",
   "title": "Complaint Acknowledgement and Reply Letter",
   "category": "Letter",
   "chapter": "Quality",
   "summary": "The written reply a complaint is owed, on hospital letterhead.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Reference"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Complaint register number",
       ""
      ],
      [
       "Date received",
       ""
      ],
      [
       "Date of reply",
       ""
      ],
      [
       "Addressed to",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Body"
    },
    {
     "type": "p",
     "text": "Dear Sir or Madam,\n\nThank you for writing to us on {issue_date}. We have looked into the matter you raised about the care received in our {department} department.\n\n[State what was found, without naming staff or breaching anyone's confidentiality.]\n\n[State what has been done, and what will change.]\n\nIf you would like to discuss this further, please contact the grievance officer at the number below.\n\nYours sincerely,\n{grievance_officer}\nGrievance Officer, {hospital_name}",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Contact"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Grievance officer",
       ""
      ],
      [
       "Phone",
       ""
      ],
      [
       "Email",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: every complaint in the register has a dated written reply on file."
    }
   ]
  },
  {
   "id": "referral-in",
   "code": "CLN-REFI",
   "title": "Referral-in Register",
   "category": "Register",
   "chapter": "Clinical",
   "summary": "Patients sent to the hospital by another facility, and what happened to them.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Register"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Date received",
      "Patient",
      "Referred by",
      "Reason",
      "Seen by",
      "Outcome",
      "Date of reply to referrer"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Reply to the referrer"
    },
    {
     "type": "p",
     "text": "Where the referring practitioner asked for an opinion, a written reply is sent and a copy kept with the record.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: register current, replies sent where requested, outcomes recorded."
    }
   ]
  },
  {
   "id": "lecture-schedule",
   "code": "NCH-LEC",
   "title": "Lecture and Teaching Schedule",
   "category": "Register",
   "chapter": "Teaching",
   "summary": "The timetable the council asks to see, by department and by faculty.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Schedule"
    },
    {
     "type": "table",
     "cols": [
      "Day",
      "Time",
      "Department",
      "Subject",
      "Faculty",
      "Year / batch",
      "Room"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Verification"
    },
    {
     "type": "p",
     "text": "The schedule is displayed on the notice board and reconciled each month against the teaching log actually signed by faculty.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: schedule published, teaching log signed for the same sessions, hours meet the curriculum requirement."
    }
   ]
  },
  {
   "id": "student-attendance",
   "code": "NCH-ATT",
   "title": "Student Attendance Register",
   "category": "Register",
   "chapter": "Teaching",
   "summary": "Attendance per subject, with the shortfall list.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Register"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Roll number",
      "Name",
      "Batch",
      "Subject",
      "Classes held",
      "Attended",
      "Percentage",
      "Signature"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Shortfall"
    },
    {
     "type": "p",
     "text": "Students below the required attendance are listed, informed in writing, and their remediation recorded.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: register current, shortfall list issued, remediation recorded, percentages reconciled to the timetable."
    }
   ]
  },
  {
   "id": "internal-assessment",
   "code": "NCH-IA",
   "title": "Internal Assessment Record",
   "category": "Form",
   "chapter": "Teaching",
   "summary": "Marks, the paper they came from, and how the marks were moderated.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Assessment"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Subject",
       ""
      ],
      [
       "Batch",
       ""
      ],
      [
       "Assessment type",
       ""
      ],
      [
       "Date",
       ""
      ],
      [
       "Faculty",
       ""
      ],
      [
       "Maximum marks",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Marks"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Roll number",
      "Name",
      "Marks obtained",
      "Remark"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Moderation"
    },
    {
     "type": "p",
     "text": "Marks are moderated against the paper's difficulty, and the reason for any change is recorded and signed.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: marksheets signed by faculty and head of department, moderation recorded, marks carried into the university submission."
    }
   ]
  },
  {
   "id": "faculty-leave",
   "code": "HR-LVE",
   "title": "Faculty Attendance and Leave Record",
   "category": "HR File",
   "chapter": "HR",
   "summary": "Present, absent, on leave — the record the council inspects.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Monthly register"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Name",
      "Designation",
      "Working days",
      "Present",
      "Leave (type)",
      "Absent without leave",
      "Signature"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Approval"
    },
    {
     "type": "p",
     "text": "Leave is approved in writing before it is taken, except in an emergency, and the approval is filed with this register.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: register complete for the year, leave approvals on file, no unauthorised absence unrecorded."
    }
   ]
  },
  {
   "id": "ic-surveillance",
   "code": "IPC-SUR",
   "title": "Infection Surveillance Sheet",
   "category": "Register",
   "chapter": "Infection Control",
   "summary": "Monthly infection data by ward, with the action when a rate rises.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Data"
    },
    {
     "type": "table",
     "cols": [
      "Month",
      "Ward",
      "Admissions",
      "Catheter days",
      "Catheter infections",
      "Surgical cases",
      "Surgical site infections",
      "Needle stick injuries"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Action"
    },
    {
     "type": "table",
     "cols": [
      "Indicator",
      "Rate",
      "Change from last month",
      "Action",
      "Owner"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: data collected monthly, rates calculated against device days, action recorded where a rate rose."
    }
   ]
  },
  {
   "id": "drug-recall",
   "code": "PHR-RCL",
   "title": "Drug Recall and Withdrawal Record",
   "category": "Register",
   "chapter": "Pharmacy",
   "summary": "When a batch has to come back, who was told, and what was done with it.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Recall"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Date initiated",
       ""
      ],
      [
       "Item and batch",
       ""
      ],
      [
       "Reason",
       ""
      ],
      [
       "Quantity in stock",
       ""
      ],
      [
       "Quantity issued",
       ""
      ],
      [
       "Initiated by",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Tracing"
    },
    {
     "type": "table",
     "cols": [
      "Patient",
      "Hospital no.",
      "Issued on",
      "Informed on",
      "Outcome"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Disposal"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Quantity recovered",
      "Method",
      "Witnessed by"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: recall completed within the stated time, every patient traced from the dispensing log, disposal witnessed."
    }
   ]
  },
  {
   "id": "photo-consent",
   "code": "CLN-PHO",
   "title": "Consent for Photography and Publication",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "Clinical images are part of care and part of teaching; both need consent.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Name",
       ""
      ],
      [
       "OPD / IPD number",
       ""
      ],
      [
       "Guardian if a minor",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Purpose"
    },
    {
     "type": "table",
     "cols": [
      "Purpose",
      "Consented",
      "Not consented"
     ],
     "rows": [
      [
       "Record in the case file",
       "",
       ""
      ],
      [
       "Teaching within the institution",
       "",
       ""
      ],
      [
       "Publication or conference",
       "",
       ""
      ],
      [
       "Social media or website",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Terms"
    },
    {
     "type": "p",
     "text": "Images are stored with the medical record, are not shared beyond what is ticked above, and consent can be withdrawn in writing at any time.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "4. Signature"
    },
    {
     "type": "table",
     "cols": [
      "Name",
      "Relation",
      "Signature",
      "Date",
      "Witness"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: consent on file for every image kept, purpose recorded, withdrawal honoured and the image removed."
    }
   ]
  },
  {
   "id": "nch-checklist",
   "code": "NCH-CHK",
   "title": "NCH Compliance Checklist",
   "category": "Checklist",
   "chapter": "Teaching",
   "summary": "The regulation walked clause by clause, with where the evidence sits.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Institution"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "College",
       ""
      ],
      [
       "Seats sanctioned",
       ""
      ],
      [
       "Year of establishment",
       ""
      ],
      [
       "Last assessment grade",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Checklist"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Requirement",
      "Schedule",
      "Complied",
      "Evidence held at",
      "Gap"
     ],
     "rows": [
      [
       "1",
       "Land and built-up area",
       "First",
       "",
       "",
       ""
      ],
      [
       "2",
       "Lecture halls and laboratories",
       "First",
       "",
       "",
       ""
      ],
      [
       "3",
       "Library with the required titles",
       "First",
       "",
       "",
       ""
      ],
      [
       "4",
       "Teaching staff strength",
       "Third",
       "",
       "",
       ""
      ],
      [
       "5",
       "Non-teaching staff strength",
       "Third",
       "",
       "",
       ""
      ],
      [
       "6",
       "Attached hospital beds",
       "Second",
       "",
       "",
       ""
      ],
      [
       "7",
       "Hospital staff and equipment",
       "Second",
       "",
       "",
       ""
      ],
      [
       "8",
       "Biometric attendance",
       "First",
       "",
       "",
       ""
      ],
      [
       "9",
       "Skill laboratory",
       "Second",
       "",
       "",
       ""
      ],
      [
       "10",
       "Emergency equipment",
       "Second",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Relaxations relied upon"
    },
    {
     "type": "table",
     "cols": [
      "Order",
      "Date",
      "Applies to",
      "Valid for"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: checklist current, gaps with a dated plan, relaxation orders on file."
    }
   ]
  },
  {
   "id": "dept-inventory",
   "code": "NCH-INV",
   "title": "Department Staff and Equipment Inventory",
   "category": "Register",
   "chapter": "Teaching",
   "summary": "What each department must hold, against what it holds.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Staff"
    },
    {
     "type": "table",
     "cols": [
      "Department",
      "Required (schedule)",
      "Available",
      "Shortfall",
      "Remark"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Equipment"
    },
    {
     "type": "table",
     "cols": [
      "Department",
      "Item",
      "Required",
      "Available",
      "Working",
      "Remark"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: inventory reconciled to the schedule, non-working equipment marked and replaced."
    }
   ]
  },
  {
   "id": "nch-submission",
   "code": "NCH-SUB",
   "title": "Annual Assessment and Rating Submission File",
   "category": "Manual",
   "chapter": "Teaching",
   "summary": "What goes to the board each year, in the order it is asked for.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Index"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Document",
      "Reference",
      "Attached"
     ],
     "rows": [
      [
       "1",
       "Application form",
       "",
       ""
      ],
      [
       "2",
       "Affiliation certificate",
       "",
       ""
      ],
      [
       "3",
       "Staff list with qualifications",
       "",
       ""
      ],
      [
       "4",
       "Hospital statistics",
       "",
       ""
      ],
      [
       "5",
       "Infrastructure statement",
       "",
       ""
      ],
      [
       "6",
       "Equipment list",
       "",
       ""
      ],
      [
       "7",
       "Fee receipt",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Declarations"
    },
    {
     "type": "p",
     "text": "The head of institution certifies that the information submitted is true, and that any change in staff or infrastructure will be reported within the period the regulation allows.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: submission file complete and dated, acknowledgements kept, changes reported in time."
    }
   ]
  },
  {
   "id": "pg-research",
   "code": "NCH-PGR",
   "title": "Postgraduate Dissertation and Research Record",
   "category": "Register",
   "chapter": "Teaching",
   "summary": "Every PG student, their topic, guide and progress.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Register"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Student",
      "Guide",
      "Topic",
      "Registration date",
      "Protocol approved",
      "Progress",
      "Submitted on"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Ethics"
    },
    {
     "type": "p",
     "text": "Every protocol goes to the ethics committee before data collection, and the approval number is recorded here.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: register complete, ethics approval before collection, guides assigned and signed."
    }
   ]
  },
  {
   "id": "publications",
   "code": "NCH-PUB",
   "title": "Faculty Publication Record",
   "category": "Register",
   "chapter": "Teaching",
   "summary": "What the faculty published, where, and with what affiliation.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Record"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Faculty",
      "Title",
      "Journal",
      "Year",
      "Indexed",
      "Affiliation shown",
      "Copy filed"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: record current, copies filed, affiliation naming the college verified."
    }
   ]
  },
  {
   "id": "library",
   "code": "NCH-LIB",
   "title": "Library Record",
   "category": "Register",
   "chapter": "Teaching",
   "summary": "Titles, additions, usage and the periodicals actually received.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Stock"
    },
    {
     "type": "table",
     "cols": [
      "Category",
      "Titles required",
      "Titles held",
      "Addition this year",
      "Remark"
     ],
     "rows": [
      [
       "Homoeopathy",
       "",
       "",
       "",
       ""
      ],
      [
       "Anatomy and physiology",
       "",
       "",
       "",
       ""
      ],
      [
       "Pathology",
       "",
       "",
       "",
       ""
      ],
      [
       "Journals",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Usage"
    },
    {
     "type": "table",
     "cols": [
      "Month",
      "Issues",
      "New members",
      "Lost books",
      "Fine collected"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: accession register, issue register, periodicals filed, required titles present."
    }
   ]
  },
  {
   "id": "student-leave",
   "code": "NCH-SLV",
   "title": "Student Leave Record",
   "category": "Register",
   "chapter": "Teaching",
   "summary": "Leave taken, approved by whom, and the effect on attendance.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Register"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Roll number",
      "Name",
      "From",
      "To",
      "Days",
      "Reason",
      "Approved by",
      "Attendance after"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: leave approved in writing, attendance recalculated, shortfall flagged."
    }
   ]
  },
  {
   "id": "chronic-case",
   "code": "CLN-CHR",
   "title": "Chronic Disease Case Record",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "The long-form record for a chronic case, kept across visits.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "OPD number",
       ""
      ],
      [
       "Name, age, sex",
       ""
      ],
      [
       "Occupation",
       ""
      ],
      [
       "First visit",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. History"
    },
    {
     "type": "table",
     "cols": [
      "Category",
      "Detail"
     ],
     "rows": [
      [
       "Chief complaint and duration",
       ""
      ],
      [
       "History of present illness",
       ""
      ],
      [
       "Past history and treatment taken",
       ""
      ],
      [
       "Family history",
       ""
      ],
      [
       "Personal history",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Totality"
    },
    {
     "type": "table",
     "cols": [
      "Mental generals",
      "Physical generals",
      "Particulars"
     ],
     "rows": [
      [
       "",
       "",
       ""
      ],
      [
       "",
       "",
       ""
      ],
      [
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Analysis"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Constitution",
       ""
      ],
      [
       "Miasm",
       ""
      ],
      [
       "Repertorisation summary",
       ""
      ],
      [
       "Remedy and potency",
       ""
      ],
      [
       "Basis for the choice",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "5. Plan"
    },
    {
     "type": "table",
     "cols": [
      "Phase",
      "Remedy",
      "Potency",
      "Duration",
      "Review on"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: chronic records complete, totality recorded before the prescription, reviews documented."
    }
   ]
  },
  {
   "id": "patient-leaflet",
   "code": "CLN-LFT",
   "title": "Patient Information Leaflet — Using Your Medicine",
   "category": "Letter",
   "chapter": "Clinical",
   "summary": "What the patient takes home, in words they can follow.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Your medicine",
     "text_hi": "1. आपकी दवा",
     "text_mr": "1. तुमचे औषध",
     "text_gu": "1. તમારી દવા"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Remedy",
       ""
      ],
      [
       "Potency",
       ""
      ],
      [
       "How many pills or drops",
       ""
      ],
      [
       "How many times a day",
       ""
      ],
      [
       "For how many days",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. How to take it",
     "text_hi": "2. इसे कैसे लें",
     "text_mr": "2. ते कसे घ्यावे",
     "text_gu": "2. તેને કેવી રીતે લેવી"
    },
    {
     "type": "list",
     "items": [
      "Place the pills under the tongue and let them dissolve.",
      "Do not take them with food, tea or coffee; leave fifteen minutes either side.",
      "Keep the bottle closed and away from strong smells, heat and direct sunlight.",
      "Do not touch the pills with your fingers; tip them into the cap."
     ],
     "exemplar": true,
     "items_hi": [
      "गोलियों को जीभ के नीचे रखें और उन्हें घुलने दें।",
      "इन्हें खाने, चाय या कॉफी के साथ न लें; दोनों तरफ से 15 मिनट का अंतर रखें।",
      "बोतल को बंद रखें और तेज़ गंध, गर्मी और सीधी धूप से दूर रखें।",
      "गोलियों को अपनी उंगलियों से न छुएं; उन्हें ढक्कन में डाल दें।"
     ],
     "items_mr": [
      "गोळ्या जिभेखाली ठेवा आणि त्या विरघळू द्या.",
      "त्या अन्न, चहा किंवा कॉफीसोबत घेऊ नका; १५ मिनिटे आधी आणि नंतर काहीही खाऊ नका.",
      "बाटली बंद ठेवा आणि तीव्र वास, उष्णता आणि थेट सूर्यप्रकाशापासून दूर ठेवा.",
      "गोळ्यांना बोटांनी स्पर्श करू नका; त्या टोपात ओता."
     ],
     "items_gu": [
      "ગોળીઓને જીભ નીચે મૂકો અને તેને ઓગળવા દો.",
      "તેને ખોરાક, ચા અથવા કોફી સાથે ન લો; બંને બાજુ પંદર મિનિટનો સમય રાખો.",
      "બોટલ બંધ રાખો અને તેને તીવ્ર ગંધ, ગરમી અને સીધા સૂર્યપ્રકાશથી દૂર રાખો.",
      "ગોળીઓને તમારી આંગળીઓથી સ્પર્શ કરશો નહીં; તેને કેપમાં નાખો."
     ]
    },
    {
     "type": "h2",
     "text": "3. What to expect",
     "text_hi": "3. क्या उम्मीद करें",
     "text_mr": "3. काय अपेक्षा करावी",
     "text_gu": "3. શું અપેક્ષા રાખવી"
    },
    {
     "type": "p",
     "text": "In the first few days your symptoms may worsen briefly before they improve. This is expected and usually passes. If it is severe, or if you develop something new, contact us.",
     "exemplar": true,
     "text_hi": "शुरुआती कुछ दिनों में आपके लक्षण बेहतर होने से पहले थोड़े समय के लिए बिगड़ सकते हैं। यह सामान्य है और आमतौर पर ठीक हो जाता है। यदि यह गंभीर है, या आपको कोई नई समस्या महसूस होती है, तो हमसे संपर्क करें।",
     "text_mr": "पहिल्या काही दिवसांत तुमची लक्षणे सुधारण्यापूर्वी थोड्या काळासाठी वाढू शकतात. हे अपेक्षित आहे आणि सहसा निघून जाते. जर ते तीव्र असेल, किंवा तुम्हाला काही नवीन लक्षणे दिसली, तर आमच्याशी संपर्क साधा.",
     "text_gu": "પહેલા થોડા દિવસોમાં તમારા લક્ષણો સુધરે તે પહેલાં થોડા સમય માટે વધુ ખરાબ થઈ શકે છે. આ અપેક્ષિત છે અને સામાન્ય રીતે પસાર થઈ જાય છે. જો તે ગંભીર હોય, અથવા જો તમને કંઈક નવું થાય, તો અમારો સંપર્ક કરો."
    },
    {
     "type": "h2",
     "text": "4. When to come back",
     "text_hi": "4. कब वापस आएं",
     "text_mr": "4. कधी परत यावे",
     "text_gu": "4. ક્યારે પાછા આવવું"
    },
    {
     "type": "table",
     "cols": [
      "Situation",
      "What to do"
     ],
     "rows": [
      [
       "Follow-up date",
       ""
      ],
      [
       "Symptoms much worse",
       ""
      ],
      [
       "New symptoms",
       ""
      ],
      [
       "Emergency",
       "Go to the nearest hospital"
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: leaflet given with the medicine, language of the patient, follow-up date filled in."
    }
   ]
  },
  {
   "id": "discharge-meds",
   "code": "CLN-DMI",
   "title": "Discharge Medication Instructions",
   "category": "Letter",
   "chapter": "Clinical",
   "summary": "The medicine list the patient leaves with, in plain language.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient",
     "text_hi": "1. मरीज़",
     "text_mr": "1. रुग्ण",
     "text_gu": "1. દર્દી"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Name",
       ""
      ],
      [
       "IPD number",
       ""
      ],
      [
       "Discharge date",
       ""
      ],
      [
       "Consultant",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Medicines",
     "text_hi": "2. दवाएं",
     "text_mr": "2. औषधे",
     "text_gu": "2. દવાઓ"
    },
    {
     "type": "table",
     "cols": [
      "Medicine",
      "Potency / dose",
      "When",
      "How long",
      "Notes"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Instructions",
     "text_hi": "3. निर्देश",
     "text_mr": "3. सूचना",
     "text_gu": "3. સૂચનાઓ"
    },
    {
     "type": "list",
     "items": [
      "Take the medicine at the times written above.",
      "Do not stop early because you feel better.",
      "Bring this sheet and your case file to the follow-up.",
      "If you cannot get the medicine, contact the pharmacy before stopping."
     ],
     "exemplar": true,
     "items_hi": [
      "ऊपर लिखे समय पर दवा लें।",
      "बेहतर महसूस होने पर भी इसे बीच में न छोड़ें।",
      "फॉलो-अप के लिए इस शीट और अपनी केस फाइल को साथ लाएं।",
      "यदि आपको दवा नहीं मिल पाती है, तो इसे छोड़ने से पहले फार्मेसी से संपर्क करें।"
     ],
     "items_mr": [
      "वरील वेळेनुसार औषध घ्या.",
      "तुम्हाला बरे वाटत असल्यामुळे लवकर थांबवू नका.",
      "फॉलो-अपसाठी ही चिठ्ठी आणि तुमची केस फाईल सोबत आणा.",
      "जर तुम्हाला औषध मिळत नसेल, तर थांबवण्यापूर्वी फार्मसीशी संपर्क साधा."
     ],
     "items_gu": [
      "ઉપર લખેલા સમયે દવા લો.",
      "તમને સારું લાગે છે તેથી વહેલા બંધ કરશો નહીં.",
      "ફોલો-અપમાં આ શીટ અને તમારી કેસ ફાઇલ લાવો.",
      "જો તમને દવા ન મળે, તો બંધ કરતા પહેલા ફાર્મસીનો સંપર્ક કરો."
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: instructions given in writing at discharge, patient able to repeat the schedule."
    }
   ]
  },
  {
   "id": "referral-reply",
   "code": "CLN-RRL",
   "title": "Reply to a Referring Practitioner",
   "category": "Letter",
   "chapter": "Clinical",
   "summary": "The written opinion the referring doctor is owed.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Reference"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Patient",
       ""
      ],
      [
       "Referred by",
       ""
      ],
      [
       "Date received",
       ""
      ],
      [
       "Date of reply",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Opinion"
    },
    {
     "type": "p",
     "text": "Dear Doctor,\n\nThank you for referring this patient, whom we saw on [date].\n\nFindings: [assessment].\n\nTreatment given: [remedy, potency, plan].\n\nOur advice to the patient: [follow-up, investigations].\n\nWe have asked them to return to you for continued care / we will continue to follow them up and will write again.\n\nWith regards,\n{treating_practitioner}",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Enclosure"
    },
    {
     "type": "table",
     "cols": [
      "Item",
      "Attached"
     ],
     "rows": [
      [
       "Discharge summary or case note",
       ""
      ],
      [
       "Investigation reports",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: replies sent where an opinion was requested, copy filed with the record."
    }
   ]
  },
  {
   "id": "prescription-audit",
   "code": "PHR-AUD",
   "title": "Prescription Audit Format",
   "category": "Audit Tool",
   "chapter": "Pharmacy",
   "summary": "A sample of prescriptions scored against the rules.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Sample"
    },
    {
     "type": "table",
     "cols": [
      "Month",
      "Prescriptions sampled",
      "Auditor"
     ],
     "rows": [
      [
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Criteria"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Criterion",
      "Met",
      "Not met",
      "Remark"
     ],
     "rows": [
      [
       "1",
       "Patient identification on the prescription",
       "",
       "",
       ""
      ],
      [
       "2",
       "Date and signature",
       "",
       "",
       ""
      ],
      [
       "3",
       "Remedy and potency legible",
       "",
       "",
       ""
      ],
      [
       "4",
       "Dose and repetition stated",
       "",
       "",
       ""
      ],
      [
       "5",
       "No prohibited abbreviations",
       "",
       "",
       ""
      ],
      [
       "6",
       "Follow-up date given",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Action"
    },
    {
     "type": "p",
     "text": "Record the compliance percentage, the commonest failure and the feedback given to the prescribers.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: audits at the stated frequency, results shared with prescribers, compliance trending up."
    }
   ]
  },
  {
   "id": "narcotic-register",
   "code": "PHR-NAR",
   "title": "Narcotic and Controlled Drug Register",
   "category": "Register",
   "chapter": "Pharmacy",
   "summary": "Double-locked stock, counted and signed for.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Stock"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Drug",
      "Strength",
      "Opening balance",
      "Received",
      "Issued",
      "Closing balance",
      "Checked by"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Issue"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Patient",
      "Hospital no.",
      "Prescriber",
      "Quantity",
      "Balance",
      "Issued by",
      "Witness"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Control"
    },
    {
     "type": "p",
     "text": "The cupboard is opened only in the presence of two authorised persons, and the balance is verified at every shift change.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: register balanced daily, two signatures on every entry, stock matches the register on inspection."
    }
   ]
  },
  {
   "id": "temp-log",
   "code": "PHR-TMP",
   "title": "Temperature and Humidity Log",
   "category": "Register",
   "chapter": "Pharmacy",
   "summary": "The daily reading that keeps the stock usable.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Log"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Time",
      "Room temperature (°C)",
      "Humidity (%)",
      "Within range",
      "Action if not",
      "Recorded by"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Range"
    },
    {
     "type": "table",
     "cols": [
      "Store",
      "Temperature range",
      "Humidity range",
      "Source of the range"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: log complete for the period, out-of-range readings with the action taken."
    }
   ]
  },
  {
   "id": "wound-care",
   "code": "NUR-WND",
   "title": "Wound Care Record",
   "category": "Form",
   "chapter": "Nursing",
   "summary": "The wound described the same way every time, so change can be seen.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Wound"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Site",
       ""
      ],
      [
       "Type",
       ""
      ],
      [
       "Size (cm)",
       ""
      ],
      [
       "Depth",
       ""
      ],
      [
       "Discharge",
       ""
      ],
      [
       "Odour",
       ""
      ],
      [
       "Surrounding skin",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Care"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Dressing used",
      "Cleaning agent",
      "Done by",
      "Patient tolerance"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Progress"
    },
    {
     "type": "p",
     "text": "Record whether the wound is improving, static or deteriorating, with the measurement that shows it.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: measurements recorded at each dressing, progress stated, deterioration escalated."
    }
   ]
  },
  {
   "id": "catheter-care",
   "code": "NUR-CAT",
   "title": "Catheter and Device Care Record",
   "category": "Form",
   "chapter": "Nursing",
   "summary": "Insertion, daily check and the reason it is still there.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Insertion"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Date and time",
       ""
      ],
      [
       "Type and size",
       ""
      ],
      [
       "Inserted by",
       ""
      ],
      [
       "Indication",
       ""
      ],
      [
       "Consent",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Daily check"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Site condition",
      "Urine character",
      "Bag below bladder",
      "Still needed",
      "Nurse"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Removal"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Reason",
      "Post-removal check",
      "By"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: indication recorded, daily checks signed, device removed as soon as it is not needed."
    }
   ]
  },
  {
   "id": "mortality-review",
   "code": "QS-MOR",
   "title": "Mortality Review Minutes",
   "category": "Committee Record",
   "chapter": "Quality",
   "summary": "Every death reviewed, with what was avoidable and what changes.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Deaths reviewed"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "IPD no.",
      "Date",
      "Diagnosis",
      "Reviewed on",
      "Avoidable",
      "Action"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Discussion"
    },
    {
     "type": "table",
     "cols": [
      "Case",
      "Issue identified",
      "Change agreed",
      "Owner",
      "Target"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: every death reviewed within the stated time, avoidability recorded, changes tracked."
    }
   ]
  },
  {
   "id": "audit-plan",
   "code": "QS-APL",
   "title": "Clinical Audit Plan",
   "category": "Policy",
   "chapter": "Quality",
   "summary": "What will be audited this year, against which criteria.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Plan"
    },
    {
     "type": "table",
     "cols": [
      "Quarter",
      "Topic",
      "Criteria source",
      "Sample",
      "Auditor",
      "Re-audit"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. How topics are chosen"
    },
    {
     "type": "p",
     "text": "Topics come from the indicators that are missing target, from incidents, and from the standards the institution is assessed against.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: plan approved, audits held as planned, at least one re-audit showing improvement."
    }
   ]
  },
  {
   "id": "statutory-calendar",
   "code": "GOV-STA",
   "title": "Statutory Return Calendar",
   "category": "Policy",
   "chapter": "Governance",
   "summary": "Every return, its due date, and who files it.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Calendar"
    },
    {
     "type": "table",
     "cols": [
      "Return",
      "Authority",
      "Due",
      "Owner",
      "Filed on",
      "Acknowledgement"
     ],
     "rows": [
      [
       "Clinical Establishments renewal",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "Biomedical waste annual report",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "Fire NOC renewal",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "NCH annual submission",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "Income tax and GST",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "Lift and boiler inspection",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: calendar current, every return filed on time with the acknowledgement kept."
    }
   ]
  },
  {
   "id": "distribution-list",
   "code": "GOV-DST",
   "title": "Controlled Document Distribution List",
   "category": "Register",
   "chapter": "Governance",
   "summary": "Who holds a copy of each controlled document, and which version.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Distribution"
    },
    {
     "type": "table",
     "cols": [
      "Document ID",
      "Version",
      "Issued to",
      "Department",
      "Copy number",
      "Issued on",
      "Returned on"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Withdrawal"
    },
    {
     "type": "p",
     "text": "When a version is superseded, every copy on this list is collected and replaced, and the return is recorded.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: distribution list matches the copies in circulation, superseded copies collected."
    }
   ]
  },
  {
   "id": "obsolete-archive",
   "code": "GOV-OBS",
   "title": "Obsolete Document Archive Register",
   "category": "Register",
   "chapter": "Governance",
   "summary": "Superseded documents kept for reference, and why they are kept.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Archive"
    },
    {
     "type": "table",
     "cols": [
      "Document ID",
      "Version",
      "Superseded on",
      "Superseded by",
      "Reason kept",
      "Location",
      "Destroyed on"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: archive register complete, superseded copies marked, destruction authorised and witnessed."
    }
   ]
  },
  {
   "id": "training-needs",
   "code": "TRN-NED",
   "title": "Training Needs Analysis",
   "category": "Policy",
   "chapter": "Training",
   "summary": "Where the gaps are, before the calendar is written.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Sources"
    },
    {
     "type": "list",
     "items": [
      "Incidents and their root causes.",
      "Audit findings.",
      "Appraisal outcomes.",
      "New staff and new equipment.",
      "Changes in the standards or the law."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Analysis"
    },
    {
     "type": "table",
     "cols": [
      "Need",
      "Source",
      "Who",
      "Priority",
      "Planned action"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: analysis recorded before the calendar, needs traced to sources, priority justified."
    }
   ]
  },
  {
   "id": "immunisation",
   "code": "HR-IMM",
   "title": "Staff Immunisation Record",
   "category": "HR File",
   "chapter": "HR",
   "summary": "Who is protected against what, and when the next dose is due.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Record"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Name",
      "Designation",
      "Hepatitis B (dates)",
      "Tetanus (date)",
      "Other",
      "Next due",
      "Remark"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Post-exposure"
    },
    {
     "type": "p",
     "text": "A staff member exposed to blood or body fluid is offered post-exposure prophylaxis within the stated time and followed up until closed.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: record complete for clinical staff, boosters current, post-exposure follow-up documented."
    }
   ]
  },
  {
   "id": "equipment-inventory",
   "code": "FMS-INV",
   "title": "Equipment Inventory",
   "category": "Register",
   "chapter": "Facility",
   "summary": "Every device the hospital owns, where it is and whether it works.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Inventory"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Equipment",
      "Make and model",
      "Asset no.",
      "Location",
      "Purchased on",
      "Warranty to",
      "Status"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Disposal"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Equipment",
      "Reason",
      "Method",
      "Authorised by"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: inventory matches the ward round, nothing in use that is condemned, disposal authorised."
    }
   ]
  }
 ]
};
  if (typeof module !== "undefined" && module.exports) module.exports = PACK;
  if (root) { root.ABHILEKH_PACK = PACK; root.ABHILEKH_PACKS = (root.ABHILEKH_PACKS || []).concat([PACK]); }
})(typeof self !== "undefined" ? self : null);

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
 "note": "Requirement summaries are written in our own words. Purchase the regulation for the notified text. Staffing and bed requirements carry annual relaxation orders — record the order you are relying on in the compliance file.",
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
     "text": "2. What has been explained"
    },
    {
     "type": "p",
     "text": "The nature of the condition, the treatment proposed, the expected benefit, the alternatives, and the possibility of aggravation in the initial period. The explanation was given in a language the patient understands.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Consent"
    },
    {
     "type": "p",
     "text": "I have understood the explanation and give my consent for the treatment proposed, and for the sharing of my records with those involved in my care.",
     "exemplar": true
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
     "text": "2. Risks explained"
    },
    {
     "type": "p",
     "text": "The patient or guardian was told the likely consequences of leaving before the treating practitioner advises, and that care may be resumed on return.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Statement"
    },
    {
     "type": "p",
     "text": "I am leaving against medical advice of my own accord and take responsibility for the decision.",
     "exemplar": true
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
  }
 ]
};
  if (typeof module !== "undefined" && module.exports) module.exports = PACK;
  if (root) { root.ABHILEKH_PACK = PACK; root.ABHILEKH_PACKS = (root.ABHILEKH_PACKS || []).concat([PACK]); }
})(typeof self !== "undefined" ? self : null);

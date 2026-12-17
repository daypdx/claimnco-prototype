const screens = [
  "Welcome",
  "Stage",
  "Basics",
  "Conditions",
  "Evidence",
  "Readiness",
  "VSO Help",
  "VSO Summary",
];

const resources = [
  ["Eligibility", "https://www.va.gov/disability/eligibility/"],
  ["How to file", "https://www.va.gov/disability/how-to-file-claim/"],
  ["Evidence needed", "https://www.va.gov/disability/how-to-file-claim/evidence-needed/"],
  ["Intent to File", "https://www.va.gov/resources/your-intent-to-file-a-va-claim/"],
  ["VA.gov sign-in", "https://www.va.gov/sign-in/"],
  ["Signing in to VA.gov", "https://www.va.gov/resources/signing-in-to-vagov/"],
  ["Sign-in account support", "https://www.va.gov/resources/support-for-common-sign-in-account-issues/"],
  ["Verify your identity", "https://www.va.gov/resources/verifying-your-identity-on-vagov/"],
  ["Find accredited help", "https://www.va.gov/get-help-from-accredited-representative/"],
  ["Verify accreditation", "https://www.va.gov/ogc/apps/accreditation/index.asp"],
  ["Claim status", "https://www.va.gov/claim-or-appeal-status/"],
  ["Upload evidence", "https://www.va.gov/disability/upload-supporting-evidence/"],
  ["VA claim exam", "https://www.va.gov/resources/va-claim-exam/"],
  ["Decision reviews", "https://www.va.gov/decision-reviews/"],
  ["Review deadlines", "https://www.va.gov/resources/decision-reviews-faqs/"],
  ["Representatives and fees", "https://www.va.gov/resources/va-accredited-representative-faqs/"],
  ["VA contact options", "https://www.va.gov/contact-us/"],
];

const nationalVsoOptions = [
  {
    name: "Disabled American Veterans (DAV)",
    note: "Find a DAV office or chapter and ask about claims help.",
    url: "https://www.dav.org/find-your-local-office/",
  },
  {
    name: "Veterans of Foreign Wars (VFW)",
    note: "Claims and separation information from VFW.",
    url: "https://www.vfw.org/assistance/va-claims-separation-benefits",
  },
  {
    name: "American Legion",
    note: "Benefits help and a service officer directory.",
    url: "https://www.legion.org/member-services/veterans-services/veterans-benefits",
  },
  {
    name: "Vietnam Veterans of America (VVA)",
    note: "Search the VVA service officer directory.",
    url: "https://vva.org/what-we-do/veteran-services/service-officer-locator/",
  },
  {
    name: "Paralyzed Veterans of America (PVA)",
    note: "Benefits help from PVA national service officers.",
    url: "https://pva.org/find-support/veterans-benefits/",
  },
  {
    name: "AMVETS",
    note: "AMVETS claims assistance and service officer contacts.",
    url: "https://www.amvets.org/free-help-filing-va-claims",
  },
];

const evidenceStatusOptions = ["Have it", "Need it", "Not sure", "Need to ask VSO"];

const evidenceRequirementFields = [
  {
    key: "currentCondition",
    label: "Current condition",
    helper: "Symptoms in your own words, any diagnosis and current records. These notes are not a diagnosis.",
  },
  {
    key: "serviceEvent",
    label: "Service event/exposure",
    helper: "A record, event, injury, exposure, aggravation, deployment detail, or duty history.",
  },
  {
    key: "nexusLink",
    label: "Nexus/link",
    helper: "A possible connection to service or another service-connected condition. Ask whether a presumption applies.",
  },
  {
    key: "severityImpact",
    label: "Severity/current impact",
    helper: "How often it happens, how bad it gets, and how it affects work or daily life.",
  },
  {
    key: "treatmentHistory",
    label: "Treatment history",
    helper: "VA, private, urgent care, prescriptions, therapy, tests, or self-care notes.",
  },
  {
    key: "layBuddy",
    label: "Lay/buddy statement",
    helper: "A personal, spouse, family, coworker, or buddy statement if it helps explain what changed.",
  },
];

const evidenceSupportTags = [
  "Current condition",
  "Service event/exposure",
  "Nexus/link",
  "Severity/current impact",
  "Treatment history",
  "VA request",
  "Decision/review issue",
  "Lay/buddy statement",
];

const askNcoScenarios = [
  {
    id: "dont-know-claim",
    category: "Start here",
    title: "I do not know what to claim.",
    plain: "Start with one concern in your own words. You do not need to choose a diagnosis or claim type to make a note here.",
    why: "A VA-accredited representative can help you discuss the claim process. ClaimNCO cannot tell you what to claim or decide eligibility.",
    next: "Write down what changed, when you noticed it and any records you know about. Use fictional examples in this prototype.",
    checks: ["Symptoms or diagnoses", "Service events, exposures, injuries, or aggravation", "Current treatment or records", "Work and daily-life impact", "Any prior VA letters or decisions"],
    vso: "Which details should I bring to our first appointment?",
    sourceLabel: "VA: Accredited help",
    sourceUrl: "https://www.va.gov/get-help-from-accredited-representative/",
    routing: "If a deadline is near, contact VA or accredited help promptly. Do not wait for a complete packet.",
    actions: [
      { label: "Add possible condition", icon: "plus", screen: 3 },
      { label: "Find accredited help", icon: "user-search", screen: 6 },
    ],
  },
  {
    id: "intent",
    category: "Before filing",
    title: "I am thinking about filing, but I am not ready.",
    plain: "An Intent to File can preserve a possible start date for benefits (the effective date). It is not a completed claim, and it is not a guarantee of payment.",
    why: "Starting a disability compensation claim or a disability Supplemental Claim on VA.gov while signed in with an identity-verified account automatically notifies VA. No separate intent form is needed for those starts.",
    next: "Confirm the date with VA. The status tool shows active intent expiration dates, not expired intents. Complete and file the claim within 1 year of notifying VA to use that potential date. Check any decision review deadline separately; do not assume it moved.",
    checks: ["Which VA form did I start, if any?", "Was I signed in with a verified account?", "VA confirmation and date", "Any decision letter for this issue"],
    vso: "What date does VA have on record, is that intent still active, and what do I need to file by when?",
    sourceLabel: "VA: Intent to File",
    sourceUrl: "https://www.va.gov/resources/your-intent-to-file-a-va-claim/",
    actions: [
      { label: "Learn Intent to File", icon: "external-link", url: "https://www.va.gov/resources/your-intent-to-file-a-va-claim/" },
      { label: "Start evidence checklist", icon: "folder-check", screen: 4 },
      { label: "Find a VSO", icon: "user-search", screen: 6 },
      { label: "Check active intent dates", icon: "external-link", url: "https://www.va.gov/claim-or-appeal-status/" },
    ],
  },
  {
    id: "evidence-basics",
    category: "Evidence",
    title: "I am gathering evidence, but I do not know what proves what.",
    plain: "For a direct service connection, think about three things: a current disability, an event, injury or illness in service, and a link between them. VA usually needs medical evidence of that link.",
    why: "For a presumptive condition, qualifying service and the specific criteria matter. You may not need to prove the link yourself. Training periods and other claim types can have different rules.",
    next: "Note which records or firsthand accounts support each point. Separate how it affects you today from why you think it happened. If VA is to request private medical records, give VA permission through the official process.",
    checks: ["Service dates, duty status and relevant events", "Current condition and treatment", "Private records or permission for VA to request them", "Effect on daily life and work"],
    vso: "Which evidence rules apply to my service and this issue? Is there anything VA can request for me?",
    sourceLabel: "VA: Evidence by claim type",
    sourceUrl: "https://www.va.gov/disability/how-to-file-claim/evidence-needed/",
    actions: [
      { label: "Add condition", icon: "plus", screen: 3 },
      { label: "Open evidence checklist", icon: "folder-check", screen: 4 },
      { label: "Ask VSO", icon: "user-search", screen: 6 },
      { label: "Presumptive conditions", icon: "external-link", url: "https://www.va.gov/disability/eligibility/" },
    ],
  },
  {
    id: "submitted-waiting",
    category: "After filing",
    title: "I already submitted and there is no update.",
    plain: "Check for a VA request or exam notice first. A quiet status screen alone does not mean a claim was lost, approved or denied.",
    why: "A disability claim can go back to evidence gathering if VA needs more information or receives more evidence.",
    next: "Compare the status with your mail and contact information. Keep your confirmation. If a request is unclear or overdue, contact VA promptly at 800-827-1000 or ask an accredited representative.",
    checks: ["Current VA.gov status", "Any VA request or deadline", "Any exam notice", "Current address, phone, and email with VA"],
    vso: "Can you check whether VA needs anything from me and whether there is a deadline?",
    sourceLabel: "VA: What a claim status means",
    sourceUrl: "https://www.va.gov/resources/what-your-claim-status-means/",
    actions: [
      { label: "Check status", icon: "external-link", url: "https://www.va.gov/claim-or-appeal-status/" },
      { label: "Find a VSO", icon: "user-search", screen: 6 },
    ],
  },
  {
    id: "va-request",
    category: "VA letter",
    title: "VA asked me for evidence or forms.",
    plain: "Read what VA requested, how to respond and the date on the notice. A request for information is not a denial.",
    why: "VA may decide a claim if you don’t respond within 30 days to a notice under 38 CFR 3.159(b)(1). That rule measures its 1-year evidence period from the date of the notice. VA’s separate upload guide describes up to 1 year from receipt of a standard disability claim. Don’t wait or assume either period applies to every letter.",
    next: "Follow the letter promptly and keep proof. If the date is close, past or unclear, contact VA or accredited help now. After a decision, check the required review form and deadline. An evidence upload is not a decision review request.",
    checks: ["Letter date", "Response deadline", "Requested evidence or form", "Condition or claim issue involved", "Whether you understand what VA is asking for"],
    vso: "What does this notice require, by when, and can VA help obtain the records?",
    sourceLabel: "VA: Evidence timing for disability claims",
    sourceUrl: "https://www.va.gov/disability/upload-supporting-evidence/",
    routing: "For a decision review or appeal, check its specific evidence rules instead of using the standard claim timetable.",
    actions: [
      { label: "Upload evidence guidance", icon: "external-link", url: "https://www.va.gov/disability/upload-supporting-evidence/" },
      { label: "Find a VSO", icon: "user-search", screen: 6 },
      { label: "Review evidence rules", icon: "external-link", url: "https://www.va.gov/resources/decision-reviews-faqs/" },
      { label: "Evidence notices and responses: 38 CFR 3.159(b)", icon: "external-link", url: "https://www.ecfr.gov/current/title-38/chapter-I/part-3/subpart-A/subject-group-ECFR7629a1b1e9bf6f8/section-3.159" },
    ],
  },
  {
    id: "more-evidence",
    category: "After filing",
    title: "I found more evidence after filing.",
    plain: "First check whether the issue is still pending or has a decision. The submission rules differ.",
    why: "Sending more evidence after a Fully Developed Claim moves it into the standard process. This is not a denial.",
    next: "For an open claim, follow VA instructions promptly and keep confirmation. For a decided issue, check review options and dates instead of relying on an upload.",
    checks: ["Is it for a condition already claimed?", "Is it new or just a duplicate?", "Does it support diagnosis, service event, nexus, severity, or impact?", "Was this filed as a Fully Developed Claim?"],
    vso: "Which submission route applies and what receipt should I keep?",
    sourceLabel: "VA: Fully Developed Claims",
    sourceUrl: "https://www.va.gov/disability/how-to-file-claim/evidence-needed/fully-developed-claims/",
    routing: "Follow the notice even if you cannot reach a representative.",
    actions: [
      { label: "Evidence checklist", icon: "folder-check", screen: 4 },
      { label: "Find a VSO", icon: "user-search", screen: 6 },
      { label: "Pending claim uploads", icon: "external-link", url: "https://www.va.gov/disability/upload-supporting-evidence/" },
    ],
  },
  {
    id: "cp-exam",
    category: "C&P exam",
    title: "I have a C&P exam and need to prepare.",
    plain: "A compensation and pension (C&P) exam helps VA evaluate a claim. It is not a treatment visit. Confirm the appointment and ask about any accommodations you need.",
    why: "If you need a change, call the number on the letter at least 48 hours ahead. If there is less time, call now. For a contractor exam, VA allows one reschedule per exam. The new appointment must be within 5 days of the original appointment. If that will not work, tell the contractor and call VA at 800-827-1000.",
    next: "Send new non-VA medical records to VA before the exam. Do not rely on the examiner to submit them. Describe typical days, flare-ups and effects on work and daily activities accurately.",
    checks: ["When, where and how to attend", "Conditions being evaluated", "Changes since treatment or the last exam", "Frequency, duration and impact"],
    vso: "How can I confirm VA has my records before the exam?",
    sourceLabel: "VA: Claim exams and rescheduling",
    sourceUrl: "https://www.va.gov/resources/va-claim-exam/",
    routing: "If the appointment already passed, tell VA why you missed it and ask about a new exam.",
    actions: [
      { label: "VA claim exam info", icon: "external-link", url: "https://www.va.gov/resources/va-claim-exam/" },
      { label: "Find a VSO", icon: "user-search", screen: 6 },
    ],
  },
  {
    id: "missed-exam",
    category: "Urgent",
    title: "I missed a C&P exam.",
    plain: "Tell VA promptly why you missed the exam and ask for another appointment. Call VA at 800-827-1000 (TTY: 711), or send a letter through the claim status tool or by mail using the VA instructions below.",
    why: "VA decides whether your reason counts as good cause. Without it, missing a necessary exam may lead to a decision on the existing record or a denial, depending on the type of claim.",
    next: "Record when you contacted VA, what you explained and any instructions. Check the status even if you spoke to the contractor. If you already got a decision, check its deadlines now.",
    checks: ["Exam notice and date", "Why you missed it", "Contact details on file with VA", "Confirmation and any new notice"],
    vso: "Can you check whether VA received my explanation and whether there is a decision or a new appointment?",
    sourceLabel: "VA: How to report a missed exam",
    sourceUrl: "https://www.va.gov/resources/va-claim-exam/",
    routing: "Do not wait for a representative appointment to notify VA.",
    actions: [
      { label: "Find a VSO now", icon: "user-search", screen: 6 },
      { label: "VA claim exam info", icon: "external-link", url: "https://www.va.gov/resources/va-claim-exam/" },
      { label: "VA claim status", icon: "external-link", url: "https://www.va.gov/claim-or-appeal-status/" },
    ],
  },
  {
    id: "pfn",
    category: "After filing",
    title: "VA is preparing my decision letter.",
    plain: "For disability compensation, VA lists preparing the decision letter, final review and claim decided as distinct steps. Other claim types may show Preparation for notification.",
    why: "The status alone does not say which issues VA granted or denied.",
    next: "Look for the actual letter online and by mail. Check each issue, its reasons and any response date.",
    checks: ["Decision letter availability", "Mail and VA.gov messages", "Conditions granted, denied, or deferred", "Ratings, effective dates, and deadlines"],
    vso: "What has VA decided and are any issues still pending?",
    sourceLabel: "VA: Steps by claim type",
    sourceUrl: "https://www.va.gov/resources/what-your-claim-status-means/",
    actions: [
      { label: "Decision reviews", icon: "external-link", url: "https://www.va.gov/decision-reviews/" },
      { label: "Find a VSO", icon: "user-search", screen: 6 },
    ],
  },
  {
    id: "denied",
    category: "Decision",
    title: "A condition was denied.",
    plain: "Check why VA denied this issue. Higher-Level Review uses the existing record with no new evidence. A Supplemental Claim generally requires you to provide or identify new and relevant evidence: information not already in the prior record that helps prove or disprove a point. An item is not new just because the letter does not mention it. A change in law can affect the rules.",
    why: "A Board Appeal goes to a Veterans Law Judge. Direct Review takes no new evidence; Evidence Submission and Hearing have specific windows. Not every route is available after every decision.",
    next: "Check your letter now. A Supplemental Claim is generally possible later, but filing within 1 year of the decision letter can matter for an earlier effective date. Neither a date nor an outcome is guaranteed.",
    checks: ["Decision date", "Denial reason", "Evidence VA reviewed", "Review deadline", "Whether you have new and relevant evidence"],
    vso: "What reasons did VA give, which review options remain open and what evidence can each consider?",
    sourceLabel: "VA: Review and evidence rules",
    sourceUrl: "https://www.va.gov/resources/decision-reviews-faqs/",
    routing: "You cannot request Higher-Level Review of another Higher-Level Review or a Board decision on the same issue. A contested claim has a separate Board-only route: check the 60-day limit now.",
    actions: [
      { label: "Contested claims", icon: "external-link", url: "https://www.va.gov/decision-reviews/contested-claims/" },
      { label: "Decision reviews", icon: "external-link", url: "https://www.va.gov/decision-reviews/" },
      { label: "Find accredited help", icon: "user-search", screen: 6 },
      { label: "Compare review options", icon: "external-link", url: "https://www.va.gov/resources/choosing-a-decision-review-option/" },
      { label: "Supplemental Claims", icon: "external-link", url: "https://www.va.gov/decision-reviews/supplemental-claim/" },
      { label: "New and relevant evidence: 38 CFR 3.2501(a)", icon: "external-link", url: "https://www.ecfr.gov/current/title-38/chapter-I/part-3/subpart-D/subject-group-ECFR005f4054f4b08c3/section-3.2501" },
      { label: "Higher-Level Review", icon: "external-link", url: "https://www.va.gov/decision-reviews/higher-level-review/" },
      { label: "Board Appeals", icon: "external-link", url: "https://www.va.gov/decision-reviews/board-appeal/" },
    ],
  },
  {
    id: "need-vso",
    category: "Trusted help",
    title: "I need a VSO or accredited help.",
    plain: "An accredited Veterans Service Organization (VSO) representative helps with VA benefit claims for free. An accredited attorney or claims agent is different.",
    why: "For disability claims before VA, fees generally require notice of the initial decision and VA receipt of a fee agreement signed by both parties and the appointment (VA Form 21-22a). Ask about costs before signing.",
    next: "Use VA’s finder, verify the person in VA’s accreditation database and ask if they are available. Choosing a name in ClaimNCO is only a note. It does not appoint or contact anyone.",
    checks: ["ZIP code or city/state", "Claim stage", "Conditions list", "Evidence gaps", "Questions you want answered"],
    vso: "Are you VA-accredited, what services and costs are involved, and how can I share documents safely?",
    sourceLabel: "VA: Representatives and fees",
    sourceUrl: "https://www.va.gov/resources/va-accredited-representative-faqs/",
    actions: [
      { label: "Go to VSO help", icon: "user-search", screen: 6 },
      { label: "VA representative search", icon: "external-link", url: "https://www.va.gov/get-help-from-accredited-representative/find-rep/" },
      { label: "Check accreditation", icon: "external-link", url: "https://www.va.gov/ogc/apps/accreditation/index.asp" },
    ],
  },
  {
    id: "decision-received",
    category: "Decision",
    title: "I got a decision.",
    plain: "Check the date on the decision letter. For most initial disability decisions, you have 1 year from that date to request a Higher-Level Review or Board Appeal. Read the enclosed rights for each issue now.",
    why: "Some deadlines are shorter. For a contested claim (competing for one benefit), the only review of the initial decision is a Board Appeal within 60 days of the letter date. To appeal a final Board decision to the U.S. Court of Appeals for Veterans Claims, generally file a Notice of Appeal with the Court, not VA, within 120 days of the Board mailing its decision. Check the Court’s filing rules.",
    next: "List each decision, any deferred issues, reasons, ratings and effective dates. If anything is unclear or time is short, get qualified help now. Do not wait for a pending issue.",
    checks: ["Decision date", "Granted, denied, or deferred conditions", "Ratings and effective dates", "Reason for any denial", "Review deadline"],
    vso: "Who issued this decision, which options are available for each issue, and what deadlines apply?",
    sourceLabel: "VA: Review options and deadlines",
    sourceUrl: "https://www.va.gov/resources/decision-reviews-faqs/",
    routing: "For a Board decision, check the enclosed Court rights immediately. For an older appeal, use its own instructions.",
    actions: [
      { label: "Decision reviews", icon: "external-link", url: "https://www.va.gov/decision-reviews/" },
      { label: "Find accredited help", icon: "user-search", screen: 6 },
      { label: "Contested claims", icon: "external-link", url: "https://www.va.gov/decision-reviews/contested-claims/" },
      { label: "After a Board decision", icon: "external-link", url: "https://www.va.gov/decision-reviews/board-appeal/after-board-appeal-decision/" },
      { label: "Veterans Court filing instructions", icon: "external-link", url: "https://www.uscourts.cavc.gov/appeal.php" },
      { label: "Veterans Court Rule 4: timing and receipt", icon: "external-link", url: "https://www.uscourts.cavc.gov/rule4.php" },
      { label: "Effective dates", icon: "external-link", url: "https://www.va.gov/disability/effective-date/" },
    ],
  },
  {
    id: "not-sure",
    category: "Start here",
    title: "I am not sure where I am.",
    plain: "Look for a submission receipt, VA request, exam notice or decision letter. Start with any deadline or appointment.",
    why: "Some records may not appear online, including documents sent by mail or fax.",
    next: "Check your mail and the VA status tool. If you cannot confirm what VA received, call 800-827-1000. Do not rely on this prototype to check your case.",
    checks: ["Any Intent to File or claim confirmation", "Any VA letter or deadline", "Any C&P exam notice", "Any decision letter", "Whether you can sign in to VA.gov"],
    vso: "Which issues are pending, which have decisions and what needs attention first?",
    sourceLabel: "VA: Status and document limits",
    sourceUrl: "https://www.va.gov/claim-or-appeal-status/",
    routing: "VSO or accredited help is recommended if you have a deadline, decision letter, missed exam, or cannot tell what VA is asking for.",
    actions: [
      { label: "Check claim status", icon: "external-link", url: "https://www.va.gov/claim-or-appeal-status/" },
      { label: "Go to stage questions", icon: "map", screen: 1 },
      { label: "Find a VSO", icon: "user-search", screen: 6 },
    ],
  },
  {
    id: "benefits-not-sure",
    category: "Start here",
    title: "I am not sure what to organize.",
    plain: "Start with the question you want answered. A symptom is an observation, not a diagnosis. A note here is not a claim.",
    why: "You may be trying to understand a letter, explain a change or ask about a possible benefit. Those are different conversations.",
    next: "If you have a notice, check its date and instructions first. Otherwise, note one concern and the records you know about. Ask an accredited representative for help.",
    checks: ["Any symptoms or problems you want to ask about", "Any service events, exposures, or injuries you remember", "Any VA letters or prior decisions", "Whether you need a VSO to help identify possible paths"],
    vso: "Can we sort out which issue needs attention first and what to bring?",
    sourceLabel: "VA: Help with benefits questions",
    sourceUrl: "https://www.va.gov/get-help-from-accredited-representative/",
    routing: "ClaimNCO keeps the prep organized; accredited help should review unclear or high-stakes questions.",
    actions: [
      { label: "Find accredited help", icon: "user-search", screen: 6 },
      { label: "Add possible condition", icon: "plus", screen: 3 },
    ],
  },
  {
    id: "possible-conditions",
    category: "VSO prep",
    title: "I have possible conditions from a VSO, VA letter, checklist, records, or notes.",
    plain: "Use one note per concern. Keep what you experienced separate from anything a clinician diagnosed or VA already decided.",
    why: "A secondary claim concerns a different disability linked to one VA has already found service connected. Ask about causes or worsening rather than assuming a medical connection.",
    next: "Start with one concern. Describe what changed, when, what records exist and any previous VA decision. Mark uncertainty instead of guessing.",
    checks: ["List of possible conditions", "Current symptoms or diagnosis", "Service event, exposure, or aggravation", "Possible connection to service", "Evidence you already have"],
    vso: "How does the prior decision affect what information would help for this issue?",
    sourceLabel: "VA: Direct and secondary claims",
    sourceUrl: "https://www.va.gov/disability/how-to-file-claim/evidence-needed/",
    routing: "Use accredited help before acting on confusing or high-stakes claim paths.",
    actions: [
      { label: "Add condition cards", icon: "plus", screen: 3 },
      { label: "Open evidence checklist", icon: "folder-check", screen: 4 },
      { label: "Find a VSO", icon: "user-search", screen: 6 },
    ],
  },
  {
    id: "increase",
    category: "Current rating",
    title: "Has a service-connected condition gotten worse?",
    plain: "An increase concerns a condition VA already found service connected that has since gotten worse. If you disagree with what VA decided at the time, check the decision review instructions and dates now.",
    why: "VA’s guide asks for current evidence of worsening from a medical professional. It also lists lay evidence, such as a buddy statement, and says one document type can be submitted. Ask what evidence is needed for your specific issue.",
    next: "Make a short timeline of symptoms, flare-ups, treatment and limits on work and daily tasks. Compare it with the decision letter.",
    checks: ["Current symptoms and bad days", "Recent VA or private treatment", "Medication or assistive devices", "Work and daily-life impact", "Any recent exam or decision letter"],
    vso: "Am I describing a change since the decision, a disagreement with it, or both? Which deadlines apply?",
    sourceLabel: "VA: Evidence of worsening",
    sourceUrl: "https://www.va.gov/disability/how-to-file-claim/evidence-needed/",
    routing: "Ask a VA-accredited representative about both questions. Do not assume an increase request preserves review rights.",
    actions: [
      { label: "Add condition card", icon: "plus", screen: 3 },
      { label: "Open evidence checklist", icon: "folder-check", screen: 4 },
      { label: "Find accredited help", icon: "user-search", screen: 6 },
      { label: "Decision review deadlines", icon: "external-link", url: "https://www.va.gov/resources/decision-reviews-faqs/" },
    ],
  },
  {
    id: "no-sick-call",
    category: "Evidence",
    title: "I never went to sick call.",
    plain: "No sick-call entry? Describe what happened and what you noticed afterward. A missing entry alone does not tell you what VA will decide.",
    why: "A firsthand account from you or someone who saw the event or its effects is called lay evidence. It may help establish observations, but it does not always establish a medical link.",
    next: "Note approximate dates as estimates, duty records, witnesses and later treatment. Distinguish what you remember from what the records say.",
    checks: ["Service event or exposure", "People who saw the event or symptoms", "Private or VA treatment after service", "Work/life changes", "Buddy or family statement options"],
    vso: "Which service records, observations or medical evidence would address the missing information?",
    sourceLabel: "VA: Lay and medical evidence",
    sourceUrl: "https://www.va.gov/disability/how-to-file-claim/evidence-needed/",
    routing: "If a deadline is close, check it now. Do not wait for every record before asking for help.",
    actions: [
      { label: "Add condition", icon: "plus", screen: 3 },
      { label: "Open evidence checklist", icon: "folder-check", screen: 4 },
    ],
  },
  {
    id: "sign-in-trouble",
    category: "VA.gov access",
    title: "I cannot sign in to VA.gov.",
    plain: "Start on VA.gov. VA lists CLEAR, IDMe (ID.me) and Login.gov. Choose your account on the official sign-in page. For a password reset, use that provider’s official support.",
    why: "The provider verifies your identity. Do not put passwords, codes or identity documents in ClaimNCO or give a helper your sign-in credentials.",
    next: "Use VA’s support page for verification and recovery options. If a deadline is near, contact VA at 800-827-1000 about another way to respond now.",
    checks: ["Account provider", "Access to email and verification method", "Error message without personal details", "Any response date"],
    vso: "What other way can I respond to this notice while I fix my sign-in?",
    sourceLabel: "VA: Sign-in support",
    sourceUrl: "https://www.va.gov/resources/support-for-common-sign-in-account-issues/",
    actions: [
      { label: "VA.gov sign-in", icon: "external-link", url: "https://www.va.gov/sign-in/" },
      { label: "Sign-in account support", icon: "external-link", url: "https://www.va.gov/resources/support-for-common-sign-in-account-issues/" },
      { label: "VA contact options", icon: "external-link", url: "https://www.va.gov/contact-us/" },
    ],
  },
  {
    id: "zero-percent",
    category: "Decision",
    title: "I got 0%.",
    plain: "A 0% rating for a service-connected condition is not a denial. VA recognizes the connection but that rating alone does not pay monthly disability compensation.",
    why: "Other benefits may be available under separate rules. Disagreeing with the original rating and reporting later worsening are different concerns.",
    next: "Note the decision date and reasons. Check review deadlines now. Write down what the condition was like then and what, if anything, has changed since.",
    checks: ["Decision date", "Condition listed at 0%", "Reasons VA gave", "Evidence VA reviewed", "Symptoms and work/life impact since the exam"],
    vso: "Which facts relate to the original decision, which show later changes and what dates should I check?",
    sourceLabel: "VA: What a 0% rating means",
    sourceUrl: "https://www.va.gov/resources/non-compensable-disability/",
    routing: "Ask a VSO, accredited claims agent, or attorney before choosing a review path.",
    actions: [
      { label: "Decision reviews", icon: "external-link", url: "https://www.va.gov/decision-reviews/" },
      { label: "Find accredited help", icon: "user-search", screen: 6 },
    ],
  },
  {
    id: "deferred",
    category: "Decision",
    title: "My issue was deferred.",
    plain: "Deferred means VA has not made a final decision on that issue. It is not a grant or a denial.",
    why: "Other issues in the same letter may already have decisions and running deadlines. Do not wait for a deferred issue before checking them.",
    next: "List the pending issue separately. Check mail, status and any exam or evidence request. Ask VA what is outstanding rather than guessing.",
    checks: ["Which issue was deferred", "Any VA request or exam notice", "Evidence already listed in the decision", "Any deadline", "Current contact information with VA"],
    vso: "What is still pending, and which decisions or requests need attention now?",
    sourceLabel: "Veterans Court: Shipley on deferral (PDF)",
    sourceUrl: "https://www.uscourts.cavc.gov/documents/Shipley_09-197_opinion_June_30.pdf",
    routing: "Contact VA or an accredited representative promptly if the letter is unclear.",
    actions: [
      { label: "Check claim status", icon: "external-link", url: "https://www.va.gov/claim-or-appeal-status/" },
      { label: "Find a VSO", icon: "user-search", screen: 6 },
    ],
  },
];

const askNcoEntryOptions = [
  { labelHtml: "I don&rsquo;t know what to claim", scenarioId: "dont-know-claim" },
  { labelHtml: "I already have possible conditions", scenarioId: "possible-conditions" },
  { labelHtml: "I&rsquo;m not sure what to organize", scenarioId: "benefits-not-sure" },
  { labelHtml: "My condition has gotten worse", scenarioId: "increase" },
  { labelHtml: "I&rsquo;m thinking about filing", scenarioId: "intent" },
  { labelHtml: "I&rsquo;m gathering evidence", scenarioId: "evidence-basics" },
  { labelHtml: "I never went to sick call", scenarioId: "no-sick-call" },
  { labelHtml: "I can&rsquo;t sign in to VA.gov", scenarioId: "sign-in-trouble" },
  { labelHtml: "I already submitted", scenarioId: "submitted-waiting" },
  { labelHtml: "I got a VA letter", scenarioId: "va-request" },
  { labelHtml: "I have a C&amp;P exam", scenarioId: "cp-exam" },
  { labelHtml: "I missed a C&amp;P exam", scenarioId: "missed-exam" },
  { labelHtml: "I got a decision", scenarioId: "decision-received" },
  { labelHtml: "A condition was denied", scenarioId: "denied" },
  { labelHtml: "I got 0%", scenarioId: "zero-percent" },
  { labelHtml: "My issue was deferred", scenarioId: "deferred" },
  { labelHtml: "I need a VSO", scenarioId: "need-vso" },
  { labelHtml: "I&rsquo;m not sure", scenarioId: "not-sure" },
];

const initialState = () => ({
  screen: 0,
  stage: "",
  pathwayMode: null,
  basics: {
    filedBefore: "",
    serviceStatus: "",
    vaGovAccess: "",
    intentToFile: "",
    representative: "",
  },
  conditions: [],
  selectedConditionId: null,
  vso: {
    searchLocation: "",
    savedOption: "",
  },
  editingCondition: null,
  editingEvidenceItem: false,
  reviewerGuide: false,
  lastFeedback: null,
  resetArmed: false,
  askNco: {
    open: false,
    scenarioId: null,
  },
});

let state = initialState();

const screenEl = document.querySelector("#screen");
const titleEl = document.querySelector("#screenTitle");
const binder = document.querySelector("#binder");
const backButton = document.querySelector("#backButton");
const askNcoButton = document.querySelector("#askNcoButton");
const resourcesButton = document.querySelector("#resourcesButton");
const drawer = document.querySelector("#resourceDrawer");
const drawerBackdrop = document.querySelector("#drawerBackdrop");
const closeResourcesButton = document.querySelector("#closeResourcesButton");
const resourceList = document.querySelector("#resourceList");
const miniMap = document.querySelector("#miniMap");
const askNcoPanel = document.querySelector("#askNcoPanel");
const askNcoBackdrop = document.querySelector("#askNcoBackdrop");
const askNcoContent = document.querySelector("#askNcoContent");
const closeAskNcoButton = document.querySelector("#closeAskNcoButton");

const paths = {
  "arrow-right": "M4 12h16m-7-7 7 7-7 7",
  "arrow-left": "M20 12H4m7-7-7 7 7 7",
  "chevron-right": "m9 5 7 7-7 7",
  "chevron-down": "m5 9 7 7 7-7",
  "external-link": "M10 5H4v15h15v-7M11 13 21 3m-7 0h7v7",
  "check": "M4 12l5 5L20 6",
  "circle-dot": "M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
  "file-text": "M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h6",
  "folder-check": "M2 6Q2 4 4 4h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2z M9 14l2 2 4-5",
  "note": "M6 4H4v17h15v-8M13 4H9M8 14l1-3 9-9 3 3-9 9-4 1zM16 4l3 3",
  "plus": "M12 4v16M4 12h16",
  "help": "M21 10q0 8-9 8H9l-5 3 1-6Q2 13 3 9q1-7 9-7 9 0 9 8zM10 8a2 2 0 1 1 3 1.8l-1 1V11m0 3v.1",
  "lock": "M6 10h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2z M7 10V7a5 5 0 0 1 10 0v3m-5 5v2",
  "book-open": "M12 6Q7 2 2 4v15q6-2 10 1 4-3 10-1V4Q17 2 12 6v14",
  "letter": "M2 5h20v14H2z M2 6l10 8L22 6",
  "list-checks": "m3 6 2 2 3-4m-5 8 2 2 3-4m-5 8 2 2 3-4M11 6h10m-10 6h10m-10 6h10",
  "calendar": "M3 5h18v16H3zM7 2v5m10-5v5M3 10h18m-12 5 2 2 4-4",
  "user-search": "M14 21H2a7 7 0 0 1 12-5M12 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M20 15a3 3 0 1 1-6 0 3 3 0 1 1 6 0m-1 2 3 3",
  "route": "M5 19h12a4 4 0 0 0 0-8H7a3 3 0 0 1 0-6h12m-3-3 3 3-3 3M6 19a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  "check-circle": "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7 12l3 3 6-6",
  "shield-alert": "M12 2 3 5q0 12 9 17 9-5 9-17zM12 8v4m0 4v.1",
  "download": "M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5",
  "printer": "M7 8V3h10v5M7 17H3V8h18v9h-4M7 13h10v8H7z",
  "copy": "M8 8h12v13H8z M4 16V3h12",
  "x": "M6 6l12 12m0-12L6 18",
  "rotate-ccw": "M3 10a9 9 0 1 1 1 7M3 4v6h6",
  "bookmark": "M6 3h12v18l-6-4-6 4z",
  "map-pin": "M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
  "info": "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5m0-9v.2"
};
function icon(name) {
  const key = ({pencil:'note',save:'check','message-circle-question':'help','user-check':'user-search','clipboard-clock':'calendar','file-down':'download','map-pinned':'map-pin','triangle-alert':'shield-alert','badge-check':'check-circle','clipboard-check':'list-checks','clipboard-list':'file-text','file-search':'file-text','file-plus':'plus','shield-check':'check-circle'})[name] || name;
  return `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24"><path d="${paths[key] || paths.info}"/></svg>`;
}
function hydrateIcons() {
  for(const el of document.querySelectorAll('[data-draw]')) el.outerHTML=icon(el.dataset.draw);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function currentCondition() {
  return state.conditions.find((condition) => condition.id === state.selectedConditionId) || state.conditions[0];
}

function conditionValue(condition, key, fallback = "Not listed") {
  const value = condition[key];
  return value && String(value).trim() ? value : fallback;
}

function evidenceStatus(condition, key) {
  return condition.evidence?.[key] || "Not answered";
}

function conditionEvidenceEntries(condition) {
  return evidenceRequirementFields.map((field) => ({
    ...field,
    status: evidenceStatus(condition, field.key),
  }));
}

// Entered questions are never capped or silently replaced by generated text.
function conditionVsoQuestions(condition) {
  return condition.vsoQuestions?.filter(Boolean) || [];
}

function suggestedQuestion(condition) {
  const gap = conditionEvidenceEntries(condition).find((entry) => entry.status !== "Have it");
  const prompt = gap
    ? `Does ${gap.label.toLowerCase()} matter for ${condition.name}, and if so, what would help?`
    : `Which records should I bring for ${condition.name}?`;
  return conditionVsoQuestions(condition).includes(prompt) ? "" : prompt;
}

function discussionTopics(condition) {
  const topics = conditionVsoQuestions(condition).map((question) => `Entered for ${condition.name}: ${question}`);
  const prompt = suggestedQuestion(condition);
  if (prompt) topics.push(`Suggested: ${prompt}`);
  return topics;
}

function evidenceItemsFor(condition) {
  return condition.evidenceItems || condition.items || [];
}

function documentsToGather(condition) {
  const gapDocs = conditionEvidenceEntries(condition)
    .filter((entry) => entry.status !== "Have it")
    .map((entry) => `${condition.name}: ${entry.label}`);
  const itemDocs = evidenceItemsFor(condition)
    .filter((item) => item.status !== "Have it")
    .map((item) => `${condition.name}: ${item.title || "Untitled evidence item"}`);
  return [...gapDocs, ...itemDocs];
}

function packetStats() {
  const evidenceEntries = state.conditions.flatMap(conditionEvidenceEntries);
  const evidenceItems = state.conditions.flatMap(evidenceItemsFor);
  const documents = state.conditions.flatMap(documentsToGather);

  return {
    conditions: state.conditions.length,
    have: evidenceEntries.filter((entry) => entry.status === "Have it").length,
    needsReview: evidenceEntries.filter((entry) => entry.status !== "Have it").length,
    evidenceItems: evidenceItems.length,
    documents: documents.length,
    questions: state.conditions.flatMap(discussionTopics).length + vsoQuestions().length,
  };
}

function resetPrototype() {
  prior.length=0;cameFrom=null;editorSeed=null;requestedExit=null;returnFocus=null;
  state = initialState();
  state.resetArmed = false;
  state.lastFeedback = "Test entries cleared.";
  render();
  screenEl.scrollTop = 0;
  showToast("Test entries cleared.");
}

function setFeedback(message) {
  state.lastFeedback = message;
}

function setScreen(index) {
  visit(index);
  state.askNco.open = false;
  state.askNco.scenarioId = null;
  state.pathwayMode = null;
  state.reviewerGuide = false;
  state.resetArmed = false;
  state.screen = Math.max(0, Math.min(index, screens.length - 1));
  render();
  screenEl.scrollTop = 0;
}

function openAskNco(scenarioId = null) {
  returnFocus=document.activeElement;
  state.askNco.open = true;
  state.askNco.scenarioId = scenarioId;
  renderAskNcoPanel();
  closeAskNcoButton.focus();
}

function nextScreen() {
  setScreen(state.screen + 1);
}

function continueFromStage() {
  if (state.stage === "submitted" || state.stage === "decision") {
    visit(2);
    state.pathwayMode = state.stage;
    state.reviewerGuide = false;
    state.editingCondition = null;
    state.editingEvidenceItem = false;
    render();
    screenEl.scrollTop = 0;
    showToast(state.stage === "submitted" ? "After-filing help opened." : "Decision help opened.");
    return;
  }

  nextScreen();
}

const prior=[];
let cameFrom=null,editorSeed=null,requestedExit=null;
const guard=document.querySelector('#discardDialog');
function locationNow(){
  return {screen:state.screen,pathwayMode:state.pathwayMode,reviewerGuide:state.reviewerGuide,selectedConditionId:state.selectedConditionId};
}
function visit(next){
  const current=cameFrom || locationNow();
  if(next===0) prior.length=0;
  else if(next!==current.screen || current.pathwayMode || current.reviewerGuide) prior.push(current);
  cameFrom=null;
  state.editingCondition=null;
  state.editingEvidenceItem=false;
  state.lastFeedback=null;
  document.querySelector('.toast')?.remove();
}
function restoreView(origin){
  Object.assign(state,origin,{editingCondition:null,editingEvidenceItem:false,resetArmed:false,lastFeedback:null});
  cameFrom=null;
  render();
}
function previousScreen(){
  let origin=cameFrom || prior.pop();
  // The user can change their stage while correcting a packet. Older help no longer applies.
  while(origin?.pathwayMode && origin.pathwayMode!==state.stage)origin=prior.pop();
  restoreView(origin || {screen:0,reviewerGuide:false,pathwayMode:null});
}
function editorValues(){
  const edit=screenEl.querySelector('[data-condition-form],[data-evidence-item-form]');
  return edit ? JSON.stringify(Array.from(new FormData(edit))) : null;
}
// Require a deliberate choice before discarding an unfinished text entry.
document.addEventListener('click',event=>{
  const button=event.target.closest('#backButton,[data-screen],[data-screen-jump],[data-add-condition],[data-cancel-edit],[data-cancel-evidence-item],[data-open-reviewer-guide]');
  if(!button || !editorSeed || editorValues()===editorSeed)return;
  event.preventDefault();event.stopImmediatePropagation();
  requestedExit=button;
  guard.showModal();
},true);
guard.addEventListener('cancel',()=>{requestedExit=null;});
guard.querySelector('form').addEventListener('submit',event=>{
  event.preventDefault();
  const target=requestedExit;
  requestedExit=null;
  guard.close();
  if(event.submitter?.value==='discard' && target?.isConnected){editorSeed=null;target.click();}
});

function updateShell() {
  const label = state.reviewerGuide ? 'Reviewer guide' : state.pathwayMode ? (state.pathwayMode === 'submitted' ? 'After Filing':'Decision Help') : ['ClaimNCO','Claim stage','Basics','Conditions','Evidence','Questions','VSO help','My packet'][state.screen];
  const home = state.screen===0 && !state.reviewerGuide;
  titleEl.textContent=label;
  const root=document.querySelector('#main');
  root.dataset.view=state.reviewerGuide?'guide':state.pathwayMode || (state.editingCondition || state.editingEvidenceItem?'editor':String(state.screen));
  document.querySelector('.trail').hidden=home;
  document.querySelector('#packetButton').setAttribute('aria-current',root.dataset.view==='7'?'page':'false');
  binder.hidden=home || state.reviewerGuide || state.screen===7;
}
function renderMiniMap() {
  const mainLinks = [[0,'Overview'],[3,'Conditions'],[4,'Evidence'],[6,'VSO help']];
  miniMap.innerHTML=mainLinks.map(([i,name])=>`<button data-screen="${i}"${!state.reviewerGuide && i===state.screen?' aria-current="page"':''}>${name}</button>`).join('');
  const stats=packetStats();
  const entered=state.conditions.flatMap(conditionVsoQuestions).length;
  binder.innerHTML=`<div class="aside-pad">
    <h2>${icon('file-text')} My packet</h2>
    <p>This session only</p>
    <div class="stats">
      ${[[1,'Claim stage',stageLabel(state.stage)],[2,'Basics',Object.values(state.basics).filter(Boolean).length+' of 5'],[3,'Conditions',stats.conditions],[4,'Evidence items',stats.evidenceItems],[5,'My questions',entered],[6,'VSO help',state.vso.savedOption?'Selected':'Optional']].map(([i,label,v])=>`<button data-screen-jump="${i}" ${state.screen===i?'aria-current="step"':''}><span>${label}</span><b>${escapeHtml(v)}</b>${icon('chevron-right')}</button>`).join('')}
    </div>
    <button class="button secondary" data-screen-jump="7">Review packet ${icon('arrow-right')}</button>
    <p class="aside-tip">This is your preparation list, not VA claim status. Check your notice for deadlines.</p></div>`;
}

function renderInlineFeedback() {
  if (!state.lastFeedback || state.screen===7 || state.screen===0 || state.editingCondition || state.editingEvidenceItem) return;
  const stack = screenEl.querySelector(".screen-stack");
  if (!stack) return;
  const anchor = stack.querySelector(".hero-block");
  const feedbackHtml = `
    <div class="notice save-banner" role="status" aria-live="polite">
      ${icon("check-circle")}
      <p><strong>This session only — reload clears entries</strong> ${escapeHtml(state.lastFeedback)}</p>
    </div>
  `;

  if (anchor) {
    anchor.insertAdjacentHTML("afterend", feedbackHtml);
  } else {
    stack.insertAdjacentHTML("afterbegin", feedbackHtml);
  }
}

function renderResources() {
  resourceList.innerHTML = resources
    .map(
      ([label, url]) => `
        <a class="resource-link" href="${url}" target="_blank" rel="noreferrer">
          ${icon("external-link")}
          <span>${label}</span>
        </a>
      `,
    )
    .join("");
}

function inlineResourceItems() {
  const items = [
    ["Evidence needed", "https://www.va.gov/disability/how-to-file-claim/evidence-needed/"],
    ...(state.stage === "decision"
      ? [["Review dates and options", "https://www.va.gov/resources/decision-reviews-faqs/"], ["After a Board decision", "https://www.va.gov/decision-reviews/board-appeal/after-board-appeal-decision/"]]
      : state.stage === "submitted"
        ? [["Claim status", "https://www.va.gov/claim-or-appeal-status/"], ["VA claim exam", "https://www.va.gov/resources/va-claim-exam/"]]
        : [["Intent to File", "https://www.va.gov/resources/your-intent-to-file-a-va-claim/"]]),
    ["Find accredited help", "https://www.va.gov/get-help-from-accredited-representative/"],
  ];

  if (["No", "I need help with sign-in"].includes(state.basics.vaGovAccess)) {
    items.splice(2, 0, ["VA.gov sign-in help", "https://www.va.gov/resources/support-for-common-sign-in-account-issues/"]);
  }

  return items;
}

function renderInlineResources(items = inlineResourceItems()) {
  return items
    .map(
      ([label, url]) => `
        <a class="resource-link" href="${url}" target="_blank" rel="noreferrer">
          ${icon("external-link")}
          <span>${label}</span>
        </a>
      `,
    )
    .join("");
}

function renderPossibleConditionsCard() {
  return `
    <section class="info-panel handoff-card">
      <div class="condition-head">
        <div>
          <p class="eyebrow">Condition organizer</p>
          <h3>Already have possible conditions?</h3>
        </div>
        ${icon("route")}
      </div>
      <p>If you already have possible conditions from a VSO, VA letter, medical records, symptoms, or another checklist, ClaimNCO can help organize them into evidence gaps and VSO questions.</p>
      <div class="action-row">
        <button class="button secondary" type="button" data-add-condition>${icon("plus")} Add possible condition</button>
        <button class="button secondary" type="button" data-screen-jump="5">${icon("list-checks")} Prepare VSO questions</button>
        <button class="button secondary" type="button" data-screen-jump="6">${icon("user-search")} Find accredited help</button>
        <button class="button secondary" type="button" data-open-ask-nco data-ask-open-scenario="possible-conditions">${icon("clipboard-list")} I already have notes</button>
      </div>
      <p class="source-note">This is not a recommendation to file anything. Bring the organized packet to a VSO or accredited representative.</p>
    </section>
  `;
}

function reviewerFeedbackText() {
  return [
    "ClaimNCO Reviewer Feedback",
    "",
    "Reviewer role: Veteran / VSO / accredited representative / family helper / other",
    "",
    "1. In one sentence, what do you think ClaimNCO is for?",
    "",
    "2. Would the VSO prep summary make an appointment easier? Why or why not?",
    "",
    "3. What is confusing, missing, or too much?",
    "",
    "4. Which screen felt most useful?",
    "",
    "5. Which screen would make a veteran nervous or uncertain?",
    "",
    "6. Did ClaimNCO clearly avoid telling the user what to claim or promising outcomes?",
    "",
    "7. What would you change before showing this to more veterans?",
    "",
    "Safety note: Use fake/sample information only. Do not enter SSNs, claim numbers, banking information, full medical records, or private identifiers.",
  ].join("\n");
}

function renderReviewerGuide() {
  return `
    <div class="screen-stack">
      <div class="hero-block">
        <p class="eyebrow">Feedback mode</p>
        <h2>VSO reviewer guide.</h2>
        <p>Use this script to test whether ClaimNCO makes a veteran more organized before a VSO or accredited representative appointment.</p>
      </div>

      <div class="notice warning">
        ${icon("lock")}
        <p><strong>Use fake information</strong>This is still a static prototype. Do not enter SSNs, claim numbers, banking information, full medical records, or private identifiers.</p>
      </div>

      <section class="info-panel">
        <h3>What we are testing</h3>
        <ul class="guidance-list">
          <li>${icon("circle-dot")}<span>Can a veteran understand where they are in the process?</span></li>
          <li>${icon("circle-dot")}<span>Can they organize 1-3 possible conditions without feeling told what to claim?</span></li>
          <li>${icon("circle-dot")}<span>Can they mark evidence they have and gaps they need to ask about?</span></li>
          <li>${icon("circle-dot")}<span>Would the final VSO prep summary make an appointment easier?</span></li>
        </ul>
      </section>

      <section class="info-panel">
        <h3>5-minute walk-through</h3>
        <ol class="question-list">
          <li>From Overview, choose <strong>Guide me through it</strong>.</li>
          <li>Add or edit one fake condition.</li>
          <li>Mark one evidence area as <strong>Have it</strong>.</li>
          <li>Mark one evidence area as <strong>Need it</strong> or <strong>Not sure</strong>.</li>
          <li>Generate the VSO prep summary.</li>
          <li>Ask: would this help a real VSO appointment?</li>
        </ol>
      </section>

      <section class="info-panel">
        <h3>Feedback questions</h3>
        <pre class="feedback-prompts">${escapeHtml(reviewerFeedbackText())}</pre>
      </section>

      <div class="actions">
        <button class="button primary full" type="button" data-reviewer-start>${icon("play")} Start reviewer walk-through</button>
        <button class="button secondary full" type="button" data-reviewer-summary>${icon("file-text")} View current summary</button>
        <button class="button secondary full" type="button" data-copy-reviewer-feedback>${icon("copy")} Copy feedback questions</button>
        <button class="button secondary full" type="button" data-close-reviewer-guide>${icon("arrow-left")} Back to prototype</button>
      </div>
    </div>
  `;
}

function renderWelcome() {
  const n=state.conditions.length;
  const questions=state.conditions.flatMap(conditionVsoQuestions).length;
  const active=Boolean(n||state.stage||Object.values(state.basics).some(Boolean)||state.vso.searchLocation||state.vso.savedOption);
  const row=(attr,symbol,title,sub)=>`<button class="task" ${attr}><span class="stamp">${icon(symbol)}</span><span>${title}<small>${sub}</small></span>${icon('chevron-right')}</button>`;
  return `<div class="screen-stack start">
    <div class="landscape">
      <div class="intro">
        <p class="folio"><span></span> ${active?'This session':'VA disability claim prep'}</p>
        <h2>${active?'Your appointment<br>notes so far.':'Get ready for your<br>VSO meeting.'}</h2>
        <p>${active?`${n} ${n===1?'condition':'conditions'} and ${questions} ${questions===1?'question':'questions'} of your own. Review your packet or keep adding notes.`:'Organize your notes, evidence and questions for a Veterans Service Organization (VSO) representative.'}</p>
        <div class="inline">${active?`<button class="button primary" data-screen-jump="7">Review my packet ${icon('arrow-right')}</button><button class="under" data-next>Change stage</button>`:`<button class="button primary" data-next>Guide me through it ${icon('arrow-right')}</button>`}</div>
      </div>
    </div>
    <div class="worklists">
      <section class="notes-tasks"><h3>${active?'Continue preparing':'Start with your notes'}</h3>
        ${row('data-add-condition','note','Add a condition','Write down a concern in your own words.')}
        ${row('data-screen-jump="4"','folder-check','Organize evidence','List records and flag what you’re unsure of.')}
        ${row('data-screen-jump="6"','user-search','Find accredited help','Check a representative through VA.')}
      </section>
      <section class="notice-tasks"><h3>Have a letter or exam?</h3>
        ${row('data-notice data-open-ask-nco data-ask-open-scenario="va-request"','letter','VA sent a request letter','Check the request and response date.')}
        ${row('data-open-ask-nco data-ask-open-scenario="decision-received"','file-text','I received a decision','Review each issue and its deadline.')}
        ${row('data-open-ask-nco data-ask-open-scenario="cp-exam"','calendar','I have a claim exam','Learn what a C&P exam is for.')}
      </section>
    </div>
    <div class="fine">${icon('info')}<p>ClaimNCO helps you prepare. It doesn’t tell you what to claim, predict a rating or replace accredited help. Use fictional details only, never real medical or identifying information.</p></div>
  </div>`;
}

function renderStage() {
  const options = [
    ["not-started", "I have not started yet", "Start with the basics and build your condition list."],
    ["intent", "I started an application or Intent to File", "Check what VA recorded and when."],
    ["gathering", "I am gathering evidence", "Organize evidence by condition."],
    ["submitted", "I already submitted a claim", "Review claim status and C&P exam basics."],
    ["decision", "I got a decision", "Decision review choices can be complex."],
    ["unsure", "I am not sure", "The app can help you sort the stage out."],
  ];

  return `
    <div class="screen-stack">
      <div class="hero-block">
        <h2>Where are you right now?</h2>
        <p>Choose the closest answer. Not sure is okay, and you can change this later.</p>
      </div>

      <div class="option-group">
        ${options
          .map(
            ([value, label, note]) => `
              <label class="option-card">
                <input type="radio" name="stage" value="${value}" ${state.stage === value ? "checked" : ""}>
                <span>${label}<small>${note}</small></span>
              </label>
            `,
          )
          .join("")}
      </div>

      <div class="notice">
        ${icon("user-check")}
        <p><strong>Good help matters</strong>If you got a decision or are unsure about review options, talk with a VA-accredited representative or VSO.</p>
      </div>

      <div class="actions">
        <button class="button primary full" type="button" data-stage-continue>Continue ${icon("arrow-right")}</button>
      </div>
    </div>
  `;
}

function renderStageBranch() {
  if (state.pathwayMode === "submitted") {
    return `
      <div class="screen-stack">
        <div class="hero-block">
          <h2>After you submit a claim</h2>
          <p>Check for requests and exam notices. ClaimNCO cannot see your file or tell you the outcome.</p>
        </div>

        <div class="notice">
          ${icon("clipboard-clock")}
          <p><strong>What may happen next</strong>VA may ask for more evidence, request records, or ask you to attend a claim exam. Not everyone needs an exam if VA has enough evidence.</p>
        </div>

        <div class="notice">
          ${icon("search-check")}
          <p><strong>First question</strong>Is VA waiting on you, or are you waiting on VA? Check VA.gov, mail, email, phone messages, and exam notices for requests or deadlines.</p>
        </div>

        <div class="notice warning">
          ${icon("stethoscope")}
          <p><strong>Exam note</strong>A C&amp;P exam is for your claim, not treatment. If you cannot attend, contact the scheduler now. If you missed it, tell VA promptly why at 800-827-1000 (TTY: 711).</p>
        </div>

        <section class="info-panel">
          <h3>What to look for</h3>
          <ul class="plain-list">
            <li>Current VA.gov claim status.</li>
            <li>Any VA letter asking for evidence, forms, or records.</li>
            <li>Any response deadline or C&P exam appointment.</li>
            <li>Whether your address, phone, and email are current with VA.</li>
            <li>Whether a VSO or accredited representative should review the claim now.</li>
          </ul>
        </section>

        <section class="info-panel">
          <h3>Helpful official links</h3>
          <div class="resource-list">
            <a class="resource-link" href="https://www.va.gov/claim-or-appeal-status/" target="_blank" rel="noreferrer">
              ${icon("external-link")}
              <span>Check claim status</span>
            </a>
            <a class="resource-link" href="https://www.va.gov/disability/after-you-file-claim/" target="_blank" rel="noreferrer">
              ${icon("external-link")}
              <span>What happens after filing</span>
            </a>
            <a class="resource-link" href="https://www.va.gov/disability/upload-supporting-evidence/" target="_blank" rel="noreferrer">
              ${icon("external-link")}
              <span>Upload evidence for a claim</span>
            </a>
            <a class="resource-link" href="https://www.va.gov/resources/va-claim-exam/" target="_blank" rel="noreferrer">
              ${icon("external-link")}
              <span>VA claim exam / C&P exam</span>
            </a>
            ${renderInlineResources([
              ["Fully Developed Claims and additional evidence", "https://www.va.gov/disability/how-to-file-claim/evidence-needed/fully-developed-claims/"],
            ])}
          </div>
        </section>

        <section class="info-panel">
          <h3>More evidence?</h3>
          <p>Sending more evidence after a Fully Developed Claim moves it to standard processing. Follow VA requests promptly. If VA has decided, check review instructions instead of relying on an upload.</p>
        </section>

        <div class="actions">
          <button class="button primary full" type="button" data-screen-jump="6">${icon("user-search")} Find VSO/accredited help</button>
          <button class="button secondary full" type="button" data-open-ask-nco>${icon("message-circle-question")} Ask NCO about this</button>
          <button class="button secondary full" type="button" data-clear-pathway>${icon("arrow-left")} Back to stage choices</button>
        </div>
      </div>
    `;
  }

  return `
    <div class="screen-stack">
      <div class="hero-block">
        <h2>Understanding a decision</h2>
        <p>Read the date and review rights in the actual notice. Check each decided issue now, even if another is deferred.</p>
      </div>

      <div class="notice warning">
        ${icon("scale")}
        <p><strong>Review options depend on your last decision</strong>A Supplemental Claim generally needs new and relevant evidence; a change in law can affect that rule. Higher-Level Review uses the existing record, with no new evidence. Board Appeal evidence rules depend on the option you choose.</p>
      </div>

      <div class="notice">
        ${icon("file-text")}
        <p><strong>Check the deadline</strong>Most initial disability decisions allow 1 year from the letter date for Higher-Level Review or a Board Appeal. Other limits can be shorter. A later Supplemental Claim may affect the effective date.</p>
      </div>

      <div class="notice">
        ${icon("user-check")}
        <p><strong>Shorter deadlines</strong>For contested claims, only a Board Appeal is available to challenge the initial decision. The limit is 60 days from the letter date. For a final Board decision, generally file a Notice of Appeal with the Veterans Court, not VA, within 120 days of the Board mailing its decision. Check the Court’s filing rules.</p>
      </div>

      <section class="info-panel">
        <h3>Bring these points to help</h3>
        <ul class="plain-list">
          <li>Which conditions were granted, denied, or deferred.</li>
          <li>Any rating or effective date that does not look right.</li>
          <li>The reason VA gave for each denial.</li>
          <li>The evidence VA says it reviewed.</li>
          <li>The decision date and any review deadline.</li>
        </ul>
      </section>

      <section class="info-panel">
        <h3>Helpful official links</h3>
        <div class="resource-list">
          <a class="resource-link" href="https://www.va.gov/decision-reviews/" target="_blank" rel="noreferrer">
            ${icon("external-link")}
            <span>Decision reviews and appeals</span>
          </a>
          <a class="resource-link" href="https://www.va.gov/resources/choosing-a-decision-review-option/" target="_blank" rel="noreferrer">
            ${icon("external-link")}
            <span>Choosing a decision review option</span>
          </a>
          ${renderInlineResources([
            ["Review deadlines and evidence", "https://www.va.gov/resources/decision-reviews-faqs/"],
            ["Contested claims", "https://www.va.gov/decision-reviews/contested-claims/"],
            ["Veterans Court filing instructions", "https://www.uscourts.cavc.gov/appeal.php"],
            ["Veterans Court Rule 4: timing and receipt", "https://www.uscourts.cavc.gov/rule4.php"],
          ])}
          <a class="resource-link" href="https://www.va.gov/get-help-from-accredited-representative/" target="_blank" rel="noreferrer">
            ${icon("external-link")}
            <span>Find accredited help</span>
          </a>
        </div>
      </section>

      <section class="info-panel">
        <h3>Questions about a date?</h3>
        <p>Check with VA or an accredited representative promptly. For a Court appeal, see the Court instructions in the Board notice. Do not assume a call, upload or appointment extends a deadline.</p>
      </section>

      <div class="actions">
        <button class="button primary full" type="button" data-screen-jump="6">${icon("user-search")} Find VSO/accredited help</button>
        <button class="button secondary full" type="button" data-open-ask-nco>${icon("message-circle-question")} Ask NCO about this</button>
        <button class="button secondary full" type="button" data-clear-pathway>${icon("arrow-left")} Back to stage choices</button>
      </div>
    </div>
  `;
}

function renderSignInHelpPrompt() {
  if (state.basics.vaGovAccess === "Yes") {
    return "";
  }

  return `
    <div class="notice warning">
      ${icon("key-round")}
      <p><strong>VA.gov sign-in help</strong>If signing in is a blocker, use this guide to see what each item means, what you may need, and where to go.</p>
    </div>
    <section class="info-panel sign-in-guide" aria-label="VA.gov sign-in guide">
      <details class="guide-disclosure" open>
        <summary>
          <span>1. What account do I need?</span>
          ${icon("chevron-down")}
        </summary>
        <div class="guide-body">
          <p>Choose an account shown on the official VA sign-in page, such as Login.gov, ID.me or CLEAR where available. You do not sign in through ClaimNCO.</p>
          <ul>
            <li>Use VA.gov's sign-in page to start.</li>
            <li>Select the provider for your account.</li>
            <li>If you do not have one, the sign-in flow will let you create one.</li>
            <li>Check your email inbox and spam folder for confirmation messages.</li>
          </ul>
          <a class="link-button full" href="https://www.va.gov/sign-in/" target="_blank" rel="noreferrer">
            ${icon("external-link")} Go to VA.gov sign-in
          </a>
        </div>
      </details>

      <details class="guide-disclosure">
        <summary>
          <span>2. What should I have ready?</span>
          ${icon("chevron-down")}
        </summary>
        <div class="guide-body">
          <p>Identity verification is usually a one-time process. It protects your benefits information from someone pretending to be you.</p>
          <ul>
            <li>An email address you can open and confirm.</li>
            <li>Use only the provider’s own sign-in page. Never share a password or code.</li>
            <li>A second way to confirm it’s you (multifactor authentication, or MFA). Options vary by provider.</li>
            <li>Identity documents if VA.gov asks you to verify your identity.</li>
            <li>If a provider asks for equipment you do not have, check VA’s alternatives before creating another account.</li>
          </ul>
          <a class="link-button full" href="https://www.va.gov/resources/verifying-your-identity-on-vagov/" target="_blank" rel="noreferrer">
            ${icon("external-link")} Learn about identity verification
          </a>
        </div>
      </details>

      <details class="guide-disclosure">
        <summary>
          <span>3. What if I do not have a phone or current ID?</span>
          ${icon("chevron-down")}
        </summary>
        <div class="guide-body">
          <p>Identity verification and sign-in security are different steps. Check both with your account provider.</p>
          <ul>
            <li>Login.gov may offer in-person verification at participating U.S. post offices or address verification by mail.</li>
            <li>ID.me has video and in-person options. Check current locations and accepted documents before traveling.</li>
            <li>Available sign-in methods depend on your provider. Check its options if you do not have a mobile phone.</li>
            <li>If your ID is missing or expired, check which documents your provider accepts. These alternatives may still require current ID.</li>
          </ul>
          <a class="link-button full" href="https://www.va.gov/resources/support-for-common-sign-in-account-issues/" target="_blank" rel="noreferrer">
            ${icon("external-link")} Get sign-in account support
          </a>
        </div>
      </details>

      <details class="guide-disclosure">
        <summary>
          <span>4. Where do I go?</span>
          ${icon("chevron-down")}
        </summary>
        <div class="guide-body">
          <p>Use official VA pages first. These links open in a new tab.</p>
          <div class="resource-list">
            <a class="resource-link" href="https://www.va.gov/sign-in/" target="_blank" rel="noreferrer">
              ${icon("external-link")}
              <span>VA.gov sign-in page</span>
            </a>
            <a class="resource-link" href="https://www.va.gov/resources/signing-in-to-vagov/" target="_blank" rel="noreferrer">
              ${icon("external-link")}
              <span>Signing in to VA.gov</span>
            </a>
            <a class="resource-link" href="https://www.va.gov/resources/support-for-common-sign-in-account-issues/" target="_blank" rel="noreferrer">
              ${icon("external-link")}
              <span>Sign-in account support</span>
            </a>
            <a class="resource-link" href="https://www.va.gov/resources/verifying-your-identity-on-vagov/" target="_blank" rel="noreferrer">
              ${icon("external-link")}
              <span>Verify your identity on VA.gov</span>
            </a>
          </div>
        </div>
      </details>
    </section>
  `;
}

function signSupport(){
  const access=state.basics.vaGovAccess;
  if(access==='Yes')return '';
  return `<details ${access?'open':''}><summary>Need help signing in to VA.gov? ${icon('chevron-down')}</summary><div class="guide-body">${renderSignInHelpPrompt()}</div></details>`;
}
function renderBasics() {
  const groups = [
    ["filedBefore", "Have you ever filed a VA disability claim before?", ["No", "Yes", "Not sure"]],
    ["serviceStatus", "Are you currently serving or already separated?", ["Still serving", "Separated", "Not sure"]],
    ["vaGovAccess", "Can you sign in to VA.gov?", ["Yes", "No", "I need help with sign-in"]],
    ["intentToFile", "Have you submitted Intent to File or started an online claim?", ["Yes", "No", "Not sure"]],
    ["representative", "Are you working with a VSO or accredited representative?", ["Yes", "No", "Looking for one", "Not sure"]],
  ];

  return `
    <div class="screen-stack">
      <div class="hero-block">
        <h2>A few details about you</h2>
        <p>All questions are optional. Use fictional details only. An online start is not proof that VA recorded an intent. Check your confirmation and any review deadline.</p>
      </div>

      <div class="form-grid">
        ${groups
          .map(
            ([key, question, options]) => `
              <fieldset class="field">
                <legend>${question}</legend>
                <div class="option-group">
                  ${options
                    .map(
                      (option) => `
                        <label class="option-card">
                          <input type="radio" name="${key}" value="${option}" ${state.basics[key] === option ? "checked" : ""}>
                          <span>${option}</span>
                        </label>
                      `,
                    )
                    .join("")}
                </div>
              </fieldset>
            `,
          )
          .join("")}
      </div>

      <div id="signSupport">${signSupport()}</div>

      <div class="actions">
        <button class="button primary full" type="button" data-next>${icon("arrow-right")} Continue</button>
      </div>
    </div>
  `;
}

function conditionCard(condition) {
  const entries = conditionEvidenceEntries(condition);
  const haveCount = entries.filter((entry) => entry.status === "Have it").length;
  const gapCount = entries.length - haveCount;
  const priority = readinessPriority(condition);
  const questions = discussionTopics(condition);

  return `
    <article class="condition-card">
      <div class="condition-head">
        <div>
          <h3>${escapeHtml(condition.name)}</h3>

        </div>
        <span class="tag ${priority.tone}">${escapeHtml(priority.label)}</span>
      </div>
      <dl class="definition-grid">
        <div class="definition-row">
          <dt>What is wrong now?</dt>
          <dd>${escapeHtml(conditionValue(condition, "currentCondition"))}</dd>
        </div>
        <div class="definition-row">
          <dt>What happened in service?</dt>
          <dd>${escapeHtml(conditionValue(condition, "serviceEvent"))}</dd>
        </div>
        <div class="definition-row">
          <dt>Why might it be connected?</dt>
          <dd>${escapeHtml(conditionValue(condition, "connectionTheory"))}</dd>
        </div>
        <div class="definition-row">
          <dt>Work/life impact</dt>
          <dd>${escapeHtml(conditionValue(condition, "severityImpact"))}</dd>
        </div>
      </dl>
      <div class="tag-row">
        <span class="tag neutral">${haveCount} evidence areas marked have</span>
        <span class="tag caution">${gapCount} open evidence topics</span>
      </div>
      <section class="small-grid">
        <h4>Questions for VSO</h4>
        <ul class="plain-list compact">
          ${questions.map((question) => `<li>${escapeHtml(question)}</li>`).join("")}
        </ul>
      </section>
      <div class="action-row">
        <button class="button secondary" type="button" aria-label="Edit ${escapeHtml(condition.name)}" data-edit-condition="${condition.id}">${icon("pencil")} Edit</button>
        <button class="button secondary" type="button" data-evidence-condition="${condition.id}">${icon("folder-check")} Evidence</button>
        <button class="button ghost danger-action" type="button" data-remove-condition="${condition.id}" aria-label="Remove ${escapeHtml(condition.name)}">Remove</button>
      </div>
    </article>
  `;
}

function renderConditions(){
  const count=state.conditions.length;
  return `<div class="screen-stack">
    <div class="hero-block"><h2>Conditions to discuss</h2><p>Use your own words. List a concern and any questions you want to bring to a representative. This isn’t a recommendation to file.</p></div>
    <div class="actions"><button class="button primary" data-add-condition>${icon('plus')} ${count?'Add another condition':'Add a condition'}</button>
      <button class="button secondary" data-open-ask-nco data-ask-open-scenario="possible-conditions">${icon('help')} Where do I start?</button></div>
    <div class="card-list">${state.conditions.map(conditionCard).join('')}</div>
    ${!count?`<div class="notice">${icon('note')}<p><strong>Nothing added yet</strong>Start from a note, symptom or letter. One condition at a time is fine. You can also look for help without entering anything.</p></div>`:''}
    <div class="actions">
      <button class="button ${count?'primary':'secondary'}" data-next>Continue to evidence ${icon('arrow-right')}</button>
      <button class="button secondary" data-screen-jump="5">Review questions</button>
      <button class="button secondary" data-screen-jump="6">Find accredited help</button>
    </div>
  </div>`;
}

function renderConditionEditor(condition = null) {
  const isNew = !condition;
  const draft = condition || {
    id: `condition-${Date.now()}`,
    name: "",
    currentCondition: "",
    serviceEvent: "",
    connectionTheory: "",
    severityImpact: "",
    evidence: {},
    evidenceItems: [],
    vsoQuestions: [],
  };
  const questionText = (draft.vsoQuestions || []).join("\n");

  return `
    <div class="screen-stack">
      <div class="hero-block">
        <h2>${isNew ? "Add a condition" : "Edit condition"}</h2>
        <p>This is a draft. Save it to include these notes in your packet for this session. Skip anything you’re unsure about.</p>
      </div>

      <form class="form-grid" data-condition-form data-condition-id="${draft.id}" data-new="${isNew}">
        <div class="field">
          <label for="conditionName">Condition name (required)</label>
          <input id="conditionName" required pattern=".*\\S.*" title="Give this concern a short name" name="name" value="${escapeHtml(draft.name)}" placeholder="Back condition">
        </div>

        <div class="field">
          <label for="currentCondition">Current symptoms or diagnosis</label>
          <textarea id="currentCondition" name="currentCondition" placeholder="Pain, ringing, migraines, sleep issues, diagnosis if known">${escapeHtml(conditionValue(draft, "currentCondition", ""))}</textarea>
        </div>

        <div class="field">
          <label for="serviceEvent">What happened in service / exposure / aggravation?</label>
          <textarea id="serviceEvent" name="serviceEvent" placeholder="Injury, exposure, training, deployment, job duties, or condition made worse">${escapeHtml(conditionValue(draft, "serviceEvent", ""))}</textarea>
        </div>

        <div class="field">
          <label for="connectionTheory">Why do you think it may be connected?</label>
          <textarea id="connectionTheory" name="connectionTheory" placeholder="Started after an event, continued after service, or got worse because of service">${escapeHtml(conditionValue(draft, "connectionTheory", ""))}</textarea>
        </div>

        <div class="field">
          <label for="severityImpact">Work/life impact</label>
          <textarea id="severityImpact" name="severityImpact" placeholder="Work limits, sleep, mobility, focus, family life, daily activities">${escapeHtml(conditionValue(draft, "severityImpact", ""))}</textarea>
        </div>

        <div class="field">
          <label for="vsoQuestions">Questions for your representative <small>One per line</small></label>
          <textarea id="vsoQuestions" name="vsoQuestions" placeholder="Which records would help explain this change?">${escapeHtml(questionText)}</textarea>
        </div>

        <div class="actions">
          <button class="button primary full" type="submit">${icon("save")} Save condition this session</button>
          <button class="button secondary full" type="button" data-cancel-edit>${icon("x")} Cancel</button>
        </div>
      </form>
    </div>
  `;
}

function evidenceOptions(name, value) {
  return evidenceStatusOptions
    .map(
      (option) => `
        <label class="option-card">
          <input type="radio" name="${name}" value="${option}" ${value === option ? "checked" : ""}>
          <span>${option}</span>
        </label>
      `,
    )
    .join("");
}

function renderEvidence() {
  const condition = currentCondition();
  if (!condition) return renderPossibleConditionsCard();
  const conditionTabs = state.conditions
    .map(
      (item) => `
        <button aria-pressed="${item.id === condition.id}" class="button ${item.id === condition.id ? "primary" : "secondary"}" type="button" data-select-condition="${item.id}">
          ${escapeHtml(item.name)}
        </button>
      `,
    )
    .join("");

  return `
    <div class="screen-stack">
      <div class="hero-block">
        <h2>Organize evidence</h2>
        <p>Use these topics to sort your notes. They are not six VA requirements. Leave a topic blank if you haven’t answered it.</p>
      </div>

      <div class="action-row">${conditionTabs}</div>
      <div class="actions"><button class="button secondary" type="button" data-add-evidence-item>${icon('plus')} Add an evidence item</button><button class="under" type="button" data-save-evidence-next>Review questions ${icon('arrow-right')}</button></div>

      ${evidenceItemsFor(condition).length ? renderEvidenceItems(condition) : ''}
      <form class="form-grid" data-evidence-form data-condition-id="${condition.id}">
        <h3>${escapeHtml(condition.name)}</h3>
        <p id="evidenceStatus" role="status">Selections update your packet in this tab.</p>
        <div class="notice">
          ${icon("scale")}
          <p><strong>Evidence matters because of what it helps prove</strong>Not every issue needs the same proof. Ask which records or statements matter. ClaimNCO cannot tell you what is sufficient.</p>
        </div>

        ${conditionEvidenceEntries(condition)
          .map(
            (entry) => `
              <fieldset class="field">
                <legend>${escapeHtml(entry.label)}</legend>
                <p>${escapeHtml(entry.helper)}</p>
                <div class="option-group">${evidenceOptions(entry.key, entry.status)}</div>
              </fieldset>
            `,
          )
          .join("")}

        <div class="notice warning">
          ${icon("lock")}
          <p><strong>Privacy guardrail</strong>Do not upload medical records, SSNs, claim numbers, or banking information in this prototype.</p>
        </div>

        <div class="actions">
          <button class="button primary full" type="button" data-screen-jump="5">Review questions ${icon("arrow-right")}</button>
        </div>
      </form>

      ${evidenceItemsFor(condition).length ? '' : renderEvidenceItems(condition)}
    </div>
  `;
}

function renderEvidenceItems(condition) {
  const items = evidenceItemsFor(condition);
  if (!items.length) {
    return `
      <div class="notice">
        ${icon("file-plus")}
        <p><strong>No evidence items added</strong>You can add a record name, test result, letter, or buddy statement without uploading the actual document.</p>
      </div>
    `;
  }

  return `
    <div class="card-list">
      ${items
        .map(
          (item,index) => `
            <article class="summary-card">
              <h3>${escapeHtml(item.title)}</h3>
              <div class="tag-row">
                <span class="tag ${item.status === "Have it" ? "neutral" : "caution"}">${escapeHtml(item.status || "Not answered")}</span>
                ${(item.supports || []).map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
              </div>
              <p>${escapeHtml(item.location ? `Where it is: ${item.location}` : "Where it is: Not listed")}</p>
              ${item.notes ? `<p>${escapeHtml(item.notes)}</p>` : ""}
              <p>Only the item name, status and tags go into the summary. No file is attached.</p>
              <div class="action-row">
                <button class="button secondary" type="button" data-edit-item="${index}" aria-label="Edit ${escapeHtml(item.title)}">Edit item</button>
                <button class="button ghost danger-action" type="button" data-remove-item="${index}" aria-label="Remove ${escapeHtml(item.title)}">Remove</button>
              </div>
            </article>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderEvidenceItemEditor() {
  const condition = currentCondition();
  const draft = evidenceItemsFor(condition)[state.editingEvidenceItem.index];
  return `
    <div class="screen-stack">
      <div class="hero-block">
        <h2>${draft?'Edit evidence item':'Name an evidence item'}</h2>
        <p>For: <strong>${escapeHtml(condition.name)}</strong></p>
        <p>The summary includes the item name, status and tags. Location and notes are not included in the summary. Put questions you want to share in the condition’s “Questions for your representative” field.</p>
      </div>

      <form class="form-grid" data-evidence-item-form data-condition-id="${condition.id}">
        <div class="field">
          <label for="evidenceTitle">Evidence item name (required)</label>
          <input id="evidenceTitle" required pattern=".*\\S.*" title="Enter a short item name" name="title" value="${escapeHtml(draft?.title || '')}" placeholder="Clinic record, test result, or buddy statement">
        </div>

        <div class="field">
          <label for="evidenceLocation">Where it is / how to get it</label>
          <input id="evidenceLocation" name="location" value="${escapeHtml(draft?.location || '')}" placeholder="VA.gov, private clinic portal, personal notes, ask buddy">
        </div>

        <fieldset class="field">
          <legend>Status</legend>
          <div class="option-group">${evidenceOptions("status", draft?.status)}</div>
        </fieldset>

        <fieldset class="field">
          <legend>What does this evidence support?</legend>
          <p>Choose any that apply, or leave this blank.</p>
          <div class="option-group">
            ${evidenceSupportTags
              .map(
                (tag) => `
                  <label class="option-card">
                    <input type="checkbox" name="supports" value="${escapeHtml(tag)}" ${draft?.supports.includes(tag)?'checked':''}>
                    <span>${escapeHtml(tag)}</span>
                  </label>
                `,
              )
              .join("")}
          </div>
        </fieldset>

        <div class="field">
          <label for="evidenceNotes">Notes</label>
          <textarea id="evidenceNotes" name="notes" placeholder="Session notes only. Use fictional details.">${escapeHtml(draft?.notes || '')}</textarea>
        </div>

        <div class="notice warning">${icon('lock')}<p><strong>No file is attached.</strong>List a fictional record name only. Don’t enter real medical records, identification numbers or banking details.</p></div>

        <div class="actions">
          <button class="button primary full" type="submit">${icon("save")} ${draft?'Save changes':'Save evidence item'}</button>
          <button class="button secondary full" type="button" data-cancel-evidence-item>${icon("x")} Cancel</button>
        </div>
      </form>
    </div>
  `;
}

function evidenceCounts(condition) {
  const values = conditionEvidenceEntries(condition).map((entry) => entry.status);
  return {
    have: values.filter((value) => value === "Have it").length,
    unsure: values.filter((value) => value === "Not sure" || value === "Not answered").length,
    review: values.filter((value) => value === "Need it" || value === "Need to ask VSO").length,
  };
}

function nextAction(condition) {
  if (evidenceStatus(condition, "nexusLink") === "Need to ask VSO") return "Ask about the link";
  const missing = conditionEvidenceEntries(condition).find((entry) => entry.status !== "Have it");
  if (missing) return `Review ${missing.label.toLowerCase()}`;
  return "Discuss with accredited help";
}

function readinessPriority(condition) {
  if (evidenceStatus(condition, "nexusLink") === "Need to ask VSO") {
    return {
      rank: 0,
      label: "Ask about the link",
      tone: "alert",
      reason: "You marked the possible link for discussion. Ask which rules apply.",
    };
  }

  const importantMissing = ["currentCondition", "serviceEvent", "nexusLink"].some((key) =>
    ["Need it", "Not sure", "Not answered"].includes(evidenceStatus(condition, key)),
  );
  if (importantMissing) {
    return {
      rank: 1,
      label: "Topics to clarify",
      tone: "alert",
      reason: "Check which topics apply. A blank or uncertain entry does not mean VA lacks evidence.",
    };
  }

  const anyGap = conditionEvidenceEntries(condition).some((entry) => entry.status !== "Have it");
  if (anyGap) {
    return {
      rank: 2,
      label: "Open questions",
      tone: "caution",
      reason: "Some topics are open. Ask which ones matter for this issue.",
    };
  }

  return {
    rank: 3,
    label: "Topics marked",
    tone: "neutral",
    reason: "All six categories are marked Have it. This does not measure sufficiency.",
  };
}

function sortedReadinessConditions() {
  return [...state.conditions].sort((a, b) => {
    const aPriority = readinessPriority(a);
    const bPriority = readinessPriority(b);
    if (aPriority.rank !== bPriority.rank) return aPriority.rank - bPriority.rank;

    const aCounts = evidenceCounts(a);
    const bCounts = evidenceCounts(b);
    return bCounts.unsure + bCounts.review - (aCounts.unsure + aCounts.review);
  });
}

function renderReadiness() {
  const readinessConditions = sortedReadinessConditions();
  const reviewFirst = readinessConditions.filter((condition) => readinessPriority(condition).tone === "alert");
  const moreOrganized = readinessConditions.filter((condition) => readinessPriority(condition).tone !== "alert");
  const ownQuestions = state.conditions.map(condition=>{
    const questions=conditionVsoQuestions(condition);
    return `<article class="meeting-item">
      <h3>${escapeHtml(condition.name)}</h3>
      ${questions.length?`<ol class="question-list">${questions.map(q=>`<li>${escapeHtml(q)}</li>`).join('')}</ol>`:'<p>No questions entered for this condition.</p>'}
      <button class="under" type="button" data-edit-questions="${condition.id}" aria-label="Edit questions for ${escapeHtml(condition.name)}">${icon('pencil')} ${questions.length?'Edit':'Add'} questions</button>
    </article>`;
  }).join('');
  const prompts=[...state.conditions.map(suggestedQuestion).filter(Boolean),...vsoQuestions()];

  const documentGroups = state.conditions
    .map((condition) => ({
      condition,
      documents: documentsToGather(condition),
    }))
    .filter((group) => group.documents.length);
  const readinessCards = (conditions) =>
    conditions
      .map((condition) => {
        const counts = evidenceCounts(condition);
        const priority = readinessPriority(condition);
        return `
          <article class="condition-card readiness-card ${priority.tone === "alert" ? "review-first" : ""}">
            <div class="condition-head">
              <div>
                <h3>${escapeHtml(condition.name)}</h3>
                <p>Evidence: ${counts.have} marked have / ${counts.unsure + counts.review} open</p>
              </div>
              <span class="tag ${priority.tone}">${escapeHtml(priority.label)}</span>
            </div>
            <p><strong>${nextAction(condition)}.</strong> ${escapeHtml(priority.reason)}</p>
          </article>
        `;
      })
      .join("");

  return `
    <div class="screen-stack">
      <div class="hero-block">
        <h2>Questions for your meeting</h2>
        <p>Your own questions come first. Suggestions are separate.</p>
      </div>
      <div class="meeting-list">${ownQuestions||`<p>Write down a concern to add your own questions. You can also use the suggestions below.</p><button class="under" data-add-condition>Add a condition ${icon('plus')}</button>`}</div>
      <div class="actions"><button class="button primary" data-screen-jump="7">Review my packet ${icon('arrow-right')}</button><button class="button secondary" data-next>Find accredited help</button></div>
      <section class="info-panel">
        <h3>Suggested by ClaimNCO</h3>
        <p>Conversation starters, not requirements.</p>
        <ol class="question-list">${prompts.map(q=>`<li>${escapeHtml(q)}</li>`).join('')}</ol>
      </section>
      <p class="fine">These notes cannot tell you when to file or whether you have enough evidence. Check your notice separately.</p>

      <section class="info-panel">
        <h3>Review first</h3>
        <div class="card-list">
          ${reviewFirst.length ? readinessCards(reviewFirst) : `<p>No topics flagged here. Check notices separately.</p>`}
        </div>
      </section>

      <section class="info-panel">
        <h3>Other topics</h3>
        <div class="card-list">
          ${moreOrganized.length ? readinessCards(moreOrganized) : `<p>No other topics listed.</p>`}
        </div>
      </section>



      <section class="info-panel">
        <h3>Topics to check</h3>
        <p>These are topics and item names from your checklist, not VA requirements.</p>
        <div class="document-gap-list">
          ${
            documentGroups.length
              ? documentGroups
                  .map(
                    ({ condition, documents }) => `
                      <article class="gap-group">
                        <h4>${escapeHtml(condition.name)}</h4>
                        <ul class="guidance-list">
                          ${documents
                            .map(
                              (item) => `
                                <li>
                                  ${icon("file-search")}
                                  <span>${escapeHtml(item.replace(`${condition.name}: `, ""))}</span>
                                </li>
                              `,
                            )
                            .join("")}
                        </ul>
                      </article>
                    `,
                  )
                  .join("")
              : `<p>No open topics listed.</p>`
          }
        </div>
      </section>

      <section class="info-panel">
        <h3>Official resources</h3>
        <div class="resource-list">
          ${renderInlineResources()}
        </div>
      </section>

      <div class="actions">
        <button class="button secondary" type="button" data-open-ask-nco>Ask NCO</button>
        <button class="button secondary" type="button" data-screen-jump="3">Manage conditions</button>
      </div>
    </div>
  `;
}

function vsoQuestions() {
  const common = "How can I share records safely, and how do I confirm receipt?";
  switch (state.stage) {
    case "submitted":
      return ["Is VA waiting on me for a response, records or an exam?", "Which notices or deadlines are outstanding?", common];
    case "decision":
      return ["Which issues were decided and which are still pending?", "What review options, evidence rules and deadlines apply to each decision?", common];
    case "intent":
      return ["Did VA record an active intent or an application? What date is on file?", "Which form and deadline apply, including any earlier decision?", common];
    case "not-started":
    case "gathering":
      return ["Does an Intent to File apply, and has VA already recorded one?", "What evidence is relevant, and can VA help obtain it?", common];
    default:
      return ["Which issues are open, decided or not yet filed?", "Is there a notice, appointment or deadline to check first?", common];
  }
}

function renderVsoHelp() {
  return `
    <div class="screen-stack">
      <div class="hero-block">
        <h2>Find accredited help</h2>
        <p>Find a representative or check a name. ClaimNCO does not rank, endorse or appoint anyone.</p>
      </div>

      <section class="info-panel">
        <h3>Search on VA.gov</h3>
        <p>These links open VA websites. Check accreditation before sharing sensitive information.</p>
        <div class="resource-list">
          <a class="resource-link" href="https://www.va.gov/get-help-from-accredited-representative/find-rep/" target="_blank" rel="noreferrer">
            ${icon("external-link")}
            <span>VA accredited representative search</span>
          </a>
          <a class="resource-link" href="https://www.va.gov/ogc/apps/accreditation/index.asp" target="_blank" rel="noreferrer">
            ${icon("external-link")}
            <span>VA OGC accreditation database</span>
          </a>
        </div>
      </section>

      <div class="notice">
        ${icon("badge-check")}
        <p><strong>Free VSO help first</strong>A VA-accredited Veterans Service Organization (VSO) representative provides VA claim services for free. Choosing an option here does not appoint anyone.</p>
      </div>

      <div class="actions"><button class="button primary" data-generate-summary>Review my packet ${icon('arrow-right')}</button><button class="button secondary" data-open-ask-nco data-ask-open-scenario="need-vso">About accredited help</button></div>
      <form class="form-grid" data-vso-form>
        <h3>Area to note in your packet</h3><p>Optional. This note goes into your packet as you type. It doesn’t search for representatives.</p>
        <div class="field">
          <label for="vsoLocation">Fictional ZIP code or city/state</label>
          <input id="vsoLocation" name="searchLocation" value="${escapeHtml(state.vso.searchLocation)}" placeholder="97201 or Portland, OR">
        </div>
        <button class="button primary full" type="submit">${icon("map-pin")} Confirm area in packet</button>
      </form>

      <section class="info-panel vso-summary-status">
        <h3>What will go into the summary</h3>
        <ul class="guidance-list">
          <li>
            ${icon("map-pin")}
            <span data-search-preview>Search area: ${escapeHtml(state.vso.searchLocation || "Not listed")}</span>
          </li>
          <li>
            ${icon(state.vso.savedOption ? "check-circle" : "circle")}
            <span>VSO option: ${escapeHtml(state.vso.savedOption || "None selected yet")}</span>
          </li>
        </ul>
        <p>Clear the field to leave the area out.</p>
        ${state.vso.savedOption?'<button class="under" type="button" data-clear-vso>Remove organization from packet</button>':''}
      </section>

      <section class="info-panel">
        <h3>National VSO options</h3>
        <p>These links go to organizations, not VA. They are not endorsements. Check each representative with VA before sharing information.</p>
        <div class="card-list">
          ${nationalVsoOptions
            .map(
              (option) => `
                <article class="vso-card ${state.vso.savedOption === option.name ? "selected" : ""}">
                  <div>
                    <h3>${escapeHtml(option.name)}</h3>
                    <p>${escapeHtml(option.note)}</p>
                    ${
                      state.vso.savedOption === option.name
                        ? `<span class="tag neutral">${icon("check")} In summary</span>`
                        : ""
                    }
                  </div>
                  <div class="action-row">
                    <a class="button secondary" href="${option.url}" target="_blank" rel="noreferrer">${icon("external-link")} Website</a>
                    <button class="button ${state.vso.savedOption === option.name ? "primary" : "secondary"}" type="button" aria-pressed="${state.vso.savedOption === option.name}" data-save-vso="${escapeHtml(option.name)}">
                      ${icon(state.vso.savedOption === option.name ? "check" : "bookmark")}
                      ${state.vso.savedOption === option.name ? "Selected for summary" : "Use in summary"}
                    </button>
                  </div>
                </article>
              `,
            )
            .join("")}
        </div>
      </section>

      <div class="notice warning">
        ${icon("circle-dollar-sign")}
        <p><strong>Fee warning</strong>For disability claims before VA, an accredited attorney or claims agent generally may charge only after notice of an initial decision and proper appointment and fee paperwork. Ask about all costs before signing.</p>
      </div>

      <div class="notice warning">
        ${icon("shield-alert")}
        <p><strong>Verify first</strong>Be careful with anyone who is not VA-accredited, promises a specific outcome, or asks for unusual fees.</p>
      </div>

      <section class="info-panel">
        <h3>Questions to ask</h3>
        <p>ClaimNCO suggests these for your stage. Your own questions stay with each issue in the packet.</p>
        <ol class="question-list">
          ${vsoQuestions()
            .map(
              (question) => `
                <li>${escapeHtml(question)}</li>
              `,
            )
            .join("")}
        </ol>
      </section>



      <button class="under" data-screen-jump="7">View my current packet</button>
    </div>
  `;
}

function prepSummaryText() {
  const conditionText = state.conditions
    .map((condition, index) => {
      const have = conditionEvidenceEntries(condition)
        .filter((entry) => entry.status === "Have it")
        .map((entry) => `- ${entry.label}`);
      const missing = conditionEvidenceEntries(condition)
        .filter((entry) => entry.status !== "Have it")
        .map((entry) => `- ${entry.label}: ${entry.status}`);
      const items = evidenceItemsFor(condition).map(
        (item) =>
          `- ${item.title || "Untitled evidence item"} (${item.status || "Not answered"}; supports: ${(item.supports || []).join(", ") || "Not tagged"})`,
      );
      const questions = conditionVsoQuestions(condition).map((question) => `- ${question}`);
      const prompt = suggestedQuestion(condition);

      return [
        `${index + 1}. ${condition.name}`,
        `   Current symptoms/diagnosis: ${conditionValue(condition, "currentCondition")}`,
        `   Service event/exposure/aggravation: ${conditionValue(condition, "serviceEvent")}`,
        `   Possible connection to service: ${conditionValue(condition, "connectionTheory")}`,
        `   Work/life impact: ${conditionValue(condition, "severityImpact")}`,
        "   Evidence I have:",
        have.length ? have.join("\n") : "   - Not listed",
        "   Other evidence topics (not all apply):",
        missing.length ? missing.join("\n") : "   - None listed",
        "   Evidence item names:",
        items.length ? items.join("\n") : "   - None listed",
        "   Questions entered for this issue:",
        questions.length ? questions.join("\n") : "   - None entered",
        ...(prompt ? [`   Suggested by ClaimNCO: ${prompt}`] : []),
      ].join("\n");
    })
    .join("\n\n");
  const documents = state.conditions.flatMap(documentsToGather);

  return [
    "ClaimNCO VSO Prep Summary — fictional test only",
    "",
    `Stage: ${stageLabel(state.stage)}`,
    ...(state.basics.intentToFile || ["not-started", "intent", "gathering"].includes(state.stage)
      ? [`Intent or online application reported (not verified): ${state.basics.intentToFile || "Not answered"}`]
      : []),
    `VA.gov access: ${state.basics.vaGovAccess || "Not answered"}`,
    `Filed before: ${state.basics.filedBefore || "Not answered"}`,
    `Service status: ${state.basics.serviceStatus || "Not answered"}`,
    `Working with a representative: ${state.basics.representative || "Not answered"}`,
    `VSO search area / selected option: ${state.vso.searchLocation || "Not listed"} / ${state.vso.savedOption || "None selected"}`,
    "",
    "Conditions to discuss",
    conditionText || "No conditions entered.",
    "",
    "Topics to check, not required documents",
    ...(documents.length ? documents.map((item) => `- ${item}`) : ["- No open topics listed"]),
    "",
    "Suggested questions for this stage (ClaimNCO)",
    ...vsoQuestions().map((question, index) => `${index + 1}. ${question}`),
    "",
    "Official/help reminders",
    "Guidance reviewed December 16, 2026. Check for updates at VA.gov.",
    "This summary is for organization only. ClaimNCO is not VA, a VSO, an attorney, or an accredited representative.",
    "Check each notice and deadline promptly with VA or accredited help. This packet does not preserve a deadline.",
  ].join("\n");
}

function summaryFileName() {
  const date = new Date().toISOString().slice(0, 10);
  return `claimnco-vso-prep-summary-${date}.txt`;
}

function downloadSummary() {
  const blob = new Blob([prepSummaryText()], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = summaryFileName();
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("Summary text file created.");
}

function printSummary() {
  document.body.classList.add("print-summary");
  window.print();
  setTimeout(() => document.body.classList.remove("print-summary"), 500);
  showToast("Print dialog opened.");
}

async function copyReviewerFeedback() {
  try {
    await navigator.clipboard.writeText(reviewerFeedbackText());
    showToast("Reviewer questions copied.");
  } catch {
    showToast("Copy is unavailable. Reviewer questions are still on screen.");
  }
}

function packetPreview(){
  return prepSummaryText().split('\n').map((line,i)=>{
    const head=['Conditions to discuss','Topics to check, not required documents','Suggested questions for this stage (ClaimNCO)','Official/help reminders'].includes(line);
    const clean=escapeHtml(line);
    if (i===0 || head || /^\d+\. /.test(line)) return `<b class="${head?'packet-part':'packet-line'}">${clean}</b>`;
    const sep=line.indexOf(':');
    return sep>0 && !line.trimStart().startsWith('-') ? `<strong>${escapeHtml(line.substring(0,sep+1))}</strong>${escapeHtml(line.substring(sep+1))}`:clean;
  }).join('\n');
}
function renderSummary(){
  const stats=packetStats();
  const written=state.conditions.flatMap(conditionVsoQuestions).length;
  return `<div class="screen-stack packet">
    <div class="hero-block">
      <h2>Appointment packet</h2>
      <p>Check your entries before sharing. Nothing is sent to VA.</p>
    </div>
    <div class="exports" aria-label="Packet actions">
      <button class="button primary" data-copy-summary>${icon('copy')} Copy</button>
      <button class="button secondary" data-download-summary>${icon('download')} Download<span> text</span></button>
      <button class="button secondary" data-print-summary>${icon('printer')} Print</button>
    </div>
    <div class="fine">${icon('lock')}<p>Copies, downloads and printouts stay separate after reset. Evidence item locations and private notes are left out.</p></div>
    <div class="document-desk">
      <aside class="packet-snapshot">
        <h3>In this packet</h3>
        <div class="stat-grid">
          <div class="stat-tile"><span>${stats.conditions}</span> Conditions</div>
          <div class="stat-tile"><span>${stats.evidenceItems}</span> Evidence items</div>
          <div class="stat-tile"><span>${stats.questions}</span> VSO questions</div>
        </div>
        <p>${written} of your own · ${stats.questions-written} suggested</p>
        <div class="jump-edit">
        <button data-screen-jump="3">Edit conditions & questions ${icon('chevron-right')}</button>
        </div>
        <details class="corrections" ${matchMedia('(min-width:881px)').matches?'open':''}><summary>Other sections ${icon('chevron-down')}</summary>
        ${[[1,'Claim stage'],[2,'Basics'],[4,'Evidence'],[6,'VSO help']].map(([i,t])=>`<button data-screen-jump="${i}">${t} ${icon('chevron-right')}</button>`).join('')}
        </details>
      </aside>
      <pre class="summary-output" id="summaryOutput">${packetPreview()}</pre>
    </div>
    <div class="actions">
      <button class="button secondary" data-open-resources>${icon('book-open')} Official VA links</button>
      <button class="button ghost danger-action" data-reset-prototype>${icon('rotate-ccw')} ${state.resetArmed?'Confirm reset':'Clear this session'}</button>
    </div>
  </div>`;
}

function renderAskNcoActions(scenario) {
  return scenario.actions
    .map((action) => {
      if (action.url) {
        return `
          <a class="button secondary" href="${escapeHtml(action.url)}" target="_blank" rel="noreferrer">
            ${icon(action.icon)} ${escapeHtml(action.label)}
          </a>
        `;
      }

      if (action.screen === 3 && action.icon === "plus") {
        return `
          <button class="button secondary" type="button" data-add-condition>
            ${icon(action.icon)} ${escapeHtml(action.label)}
          </button>
        `;
      }

      return `
        <button class="button secondary" type="button" data-screen-jump="${action.screen}">
          ${icon(action.icon)} ${escapeHtml(action.label)}
        </button>
      `;
    })
    .join("");
}

function renderAskNcoAnswer(scenario) {
  return `
    <div class="ask-answer-card">
      <div class="answer-section">
        <h4>Plain answer</h4>
        <p>${escapeHtml(scenario.plain)}</p>
      </div>

      <div class="answer-section">
        <h4>Why it matters</h4>
        <p>${escapeHtml(scenario.why)}</p>
      </div>

      <div class="answer-section">
        <h4>Next step</h4>
        <p>${escapeHtml(scenario.next)}</p>
      </div>

      <div class="answer-section">
        <h4>What to check</h4>
        <ul class="plain-list compact">
          ${scenario.checks.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </div>

      <div class="notice">
        ${icon("user-search")}
        <p><strong>Ask a VSO</strong>${escapeHtml(scenario.vso)}</p>
      </div>

      ${
        scenario.routing
          ? `
            <div class="notice warning">
              ${icon("triangle-alert")}
              <p><strong>Routing note</strong>${escapeHtml(scenario.routing)}</p>
            </div>
          `
          : ""
      }

      <div class="source-chip">
        ${icon("book-open")}
        <a href="${escapeHtml(scenario.sourceUrl)}" target="_blank" rel="noreferrer">${escapeHtml(scenario.sourceLabel)}</a>
      </div>

      <div class="answer-section">
        <h4>Helpful actions</h4>
        <div class="action-row">
          ${renderAskNcoActions(scenario)}
        </div>
      </div>
    </div>
  `;
}



function renderAskNcoChoiceButtons() {
  const groups=[['Getting started',[0,1,2,4,7,17]],['Conditions and evidence',[3,5,6]],['After filing',[8,9,10,11]],['Decisions and help',[12,13,14,15,16]]];
  return groups.map(([heading,ids])=>`<section class="topic-list"><h3>${heading}</h3>${ids.map(i=>{
    const option=askNcoEntryOptions[i];
    return `<button class="assistant-choice" data-ask-scenario="${option.scenarioId}"><span>${option.labelHtml}</span>${icon('chevron-right')}</button>`;
  }).join('')}</section>`).join('');
}
const workspace=document.querySelector('#workspace');
let returnFocus, topicVisit=null;
function usePanel(open){
  workspace.inert=open;
  document.body.classList.toggle('show-dialog',open);
}
function renderAskNcoPanel(){
  const open=state.askNco.open;
  usePanel(open);
  askNcoBackdrop.hidden=!open;
  askNcoPanel.inert=!open;
  askNcoPanel.classList.toggle('open',open);
  askNcoPanel.setAttribute('aria-hidden',String(!open));
  if(!open){topicVisit=null;askNcoContent.replaceChildren();return;}
  const chosen=askNcoScenarios.find(item=>item.id===state.askNco.scenarioId);
  askNcoContent.innerHTML=`<div class="assistant-stack">
    ${chosen?`<button class="all-topics" data-ask-reset>${icon('arrow-left')} All topics</button>
      <div class="answer-title"><p class="folio">${escapeHtml(chosen.category)}</p><h3>${escapeHtml(chosen.title)}</h3></div>
      ${renderAskNcoAnswer(chosen)}`:
      `<div class="topic-intro"><h3>What do you need help with?</h3>
        <p>Browse prepared answers, not live chat. Check the dates on your notice first.</p></div>
        <label class="filter">Filter topics<input type="search" id="topicFilter" placeholder="Try “exam” or “decision”" autocomplete="off" maxlength="75"></label>
        <div id="noMatch" hidden role="status">No matching topic. Try a shorter phrase or clear the filter.</div>
        <div class="assistant-options">${renderAskNcoChoiceButtons()}</div>`}
    <div class="notice"><p>Prepared guidance reviewed December 16, 2026. Check your notice for deadlines. ClaimNCO is not VA, a law office, a medical provider or an accredited representative.</p></div>
  </div>`;
  askNcoContent.scrollTop=0;
  closeAskNcoButton.focus({preventScroll:true});
}
askNcoContent.addEventListener('input',e=>{
  if(e.target.id!=='topicFilter')return;
  const words=e.target.value.toLowerCase().trim().split(/\s+/);
  const shortcuts={'cp-exam':'c&p exam appointment benefits compensation pension','va-request':'letter request evidence notice','sign-in-trouble':'login locked password','need-vso':'accredited help representative','zero-percent':'zero percent','denied':'denial','decision-received':'review appeal notice','no-sick-call':'records'};
  for(const btn of askNcoContent.querySelectorAll('[data-ask-scenario]')){
    const id=btn.dataset.askScenario;
    const text=[btn.textContent,id.replaceAll('-',' '),askNcoScenarios.find(s=>s.id===id)?.title,shortcuts[id]].join(' ').toLowerCase();
    btn.hidden=!words.every(w=>text.includes(w));
  }
  for(const group of askNcoContent.querySelectorAll('.topic-list'))group.hidden=!group.querySelector('button:not([hidden])');
  document.querySelector('#noMatch').hidden=!!askNcoContent.querySelector('.topic-list:not([hidden])');
});



function stageLabel(value) {
  return {
    "not-started": "Not started",
    intent: "Started application or Intent to File",
    gathering: "Gathering evidence",
    submitted: "Submitted claim",
    decision: "Got a decision",
    unsure: "Not sure",
  }[value] || "Not answered";
}

const removeDialog=document.querySelector('#removeDialog');
let removal=null, recentlyRemoved=null;
function requestRemoval(button){
  const issue=button.hasAttribute('data-remove-condition');
  const list=issue ? state.conditions : evidenceItemsFor(currentCondition());
  const index=issue ? list.findIndex(entry=>entry.id===button.dataset.removeCondition) : Number(button.dataset.removeItem);
  const entry=list[index];
  if(!entry)return;
  removal={list,index,entry,issue};
  const name=issue?entry.name:entry.title;
  document.querySelector('#removeNote').textContent=issue
    ? `Remove “${name}” and its questions and evidence from this session? Other conditions won’t change.`
    : `Remove “${name}” from ${currentCondition().name}? This only removes the note in this session.`;
  removeDialog.showModal();
}
function clearRemovalPrompt(){
  removal=null;
  document.querySelector('#removeNote').textContent='';
}
removeDialog.addEventListener('cancel',clearRemovalPrompt);
removeDialog.querySelector('form').addEventListener('submit', event=>{
  event.preventDefault();
  removeDialog.close();
  const change=removal;
  clearRemovalPrompt();
  if(!change || event.submitter?.value!=='remove')return;
  const {list,index,entry,issue}=change;
  if(list[index]!==entry)return;
  list.splice(index,1);
  if(issue && state.selectedConditionId===entry.id)state.selectedConditionId=state.conditions[0]?.id || null;
  setFeedback(issue?'Condition and its notes removed.':'Evidence item removed.');
  render();
  recentlyRemoved=change;
  const banner=screenEl.querySelector('.save-banner');
  banner.querySelector('p').insertAdjacentHTML('beforeend',' <button type="button" class="under" data-undo-remove>Undo removal</button>');
  banner.querySelector('button').focus();
});
function undoRemoval(){
  if(!recentlyRemoved)return;
  const {list,index,entry,issue}=recentlyRemoved;
  list.splice(index,0,entry);
  if(issue)state.selectedConditionId=entry.id;
  setFeedback(issue?'Condition restored.':'Evidence item restored.');
  render();
}

// Keep tab order and visual order together even when the window changes width.
const splitHeader=matchMedia('(max-width:880px)');
const oneColumn=matchMedia('(max-width:705px)');
function alignReadingOrder(){
  const row=miniMap.parentElement;
  const utility=row.querySelector('.utilities');
  const last=splitHeader.matches ? miniMap : utility;
  const active=document.activeElement;
  if(row.lastElementChild!==last)row.append(last);
  const tasks=screenEl.querySelector('.worklists');
  if(tasks){
    const first=tasks.querySelector(oneColumn.matches?'.notice-tasks':'.notes-tasks');
    if(tasks.firstElementChild!==first)tasks.prepend(first);
  }
  if(active && active!==document.activeElement && active.isConnected)active.focus({preventScroll:true});
}
splitHeader.addEventListener('change',alignReadingOrder);
oneColumn.addEventListener('change',alignReadingOrder);
function render() {
  recentlyRemoved=null;
  updateShell();
  renderMiniMap();

  if (state.editingCondition) {
    screenEl.innerHTML = renderConditionEditor(state.editingCondition === "new" ? null : currentCondition());
  } else if (state.editingEvidenceItem) {
    screenEl.innerHTML = renderEvidenceItemEditor();
  } else if (state.reviewerGuide) {
    screenEl.innerHTML = renderReviewerGuide();
  } else if (state.pathwayMode) {
    screenEl.innerHTML = renderStageBranch();
  } else {
    screenEl.innerHTML = [
      renderWelcome,
      renderStage,
      renderBasics,
      renderConditions,
      renderEvidence,
      renderReadiness,
      renderVsoHelp,
      renderSummary,
    ][state.screen]();
  }

  alignReadingOrder();
  editorSeed=editorValues();
  renderInlineFeedback();
  window.scrollTo(0,0);
  hydrateIcons();
  renderAskNcoPanel();
  if (!state.askNco.open) screenEl.focus({preventScroll:true});
}

function closeAskNco() {
  state.askNco.open = false;
  state.askNco.scenarioId = null;
  renderAskNcoPanel();
  (returnFocus?.isConnected?returnFocus:askNcoButton).focus({preventScroll:true});
}

function openResources() {
  returnFocus=document.activeElement;
  usePanel(true);
  resourceList.scrollTop=0;
  drawer.inert = false;
  drawerBackdrop.hidden = false;
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  closeResourcesButton.focus();
}

function closeResources() {
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  drawer.inert = true;
  drawerBackdrop.hidden = true;
  usePanel(false);
  (returnFocus?.isConnected?returnFocus:resourcesButton).focus({preventScroll:true});
}

function showToast(message) {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => toast.remove(), 2400);
}

function saveBasics(form) {
  for (const key of Object.keys(state.basics)) {
    const selected = form.querySelector(`input[name="${key}"]:checked`);
    if (selected) state.basics[key] = selected.value;
  }
}

function saveCondition(form) {
  const formData = new FormData(form);
  const id = form.dataset.conditionId;
  const isNew = form.dataset.new === "true";
  const condition = isNew
    ? {
        id,
        evidence: {},
        evidenceItems: [],
        vsoQuestions: [],
      }
    : state.conditions.find((item) => item.id === id);

  condition.name = formData.get("name") || "Untitled condition";
  condition.currentCondition = formData.get("currentCondition") || "";
  condition.serviceEvent = formData.get("serviceEvent") || "";
  condition.connectionTheory = formData.get("connectionTheory") || "";
  condition.severityImpact = formData.get("severityImpact") || "";
  condition.vsoQuestions = String(formData.get("vsoQuestions") || "")
    .split("\n")
    .map((question) => question.trim())
    .filter(Boolean);

  if (isNew) {
    state.conditions.push(condition);
  }

  if(state.editingCondition==='questions'){
    const origin=cameFrom;
    restoreView(origin);
    return;
  }
  if(cameFrom && cameFrom.screen!==3)prior.push(cameFrom);
  cameFrom=null;
  state.selectedConditionId = condition.id;
  state.editingCondition = null;
  setFeedback(isNew ? "Condition added." : "Condition updated for this session.");
  render();
  showToast(isNew ? "Condition added." : "Condition updated for this session.");
}

function saveEvidence(form) {
  const condition = state.conditions.find((item) => item.id === form.dataset.conditionId);
  if (!condition) return;

  for (const { key } of evidenceRequirementFields) {
    const selected = form.querySelector(`input[name="${key}"]:checked`);
    if (selected) condition.evidence[key] = selected.value;
  }
  setFeedback("Evidence updated for this session. Reload clears entries.");
  render();
  showToast("Evidence updated for this session. Reload clears entries.");
}

function saveEvidenceChange(input) {
  const form = input.closest("[data-evidence-form]");
  const condition = form ? state.conditions.find((item) => item.id === form.dataset.conditionId) : null;
  if (!condition) return;

  condition.evidence[input.name] = input.value;
  const saved=screenEl.querySelector('#evidenceStatus');
  if(saved)saved.textContent='Updated for this session. Reload clears entries.';
}

function saveEvidenceItem(form) {
  const condition = state.conditions.find((item) => item.id === form.dataset.conditionId);
  if (!condition) return;
  const formData = new FormData(form);
  condition.evidenceItems = evidenceItemsFor(condition);
  const {index} = state.editingEvidenceItem;
  const entry = {
    title: formData.get("title") || "Untitled evidence item",
    location: formData.get("location") || "",
    status: formData.get("status") || "Not answered",
    supports: formData.getAll("supports"),
    notes: formData.get("notes") || "",
  };
  if(index == null)condition.evidenceItems.push(entry);
  else condition.evidenceItems[index] = entry;
  state.editingEvidenceItem = false;
  cameFrom=null;
  setFeedback(index == null ? "Item noted for this session. No document uploaded." : "Evidence item updated. No file attached.");
  render();

}

function vsoSearchFeedback() {
  return state.vso.searchLocation ? "Search area set for summary." : "Search area cleared.";
}

function updateVsoLocation(value) {
  const location = value.trim();
  if (location === state.vso.searchLocation) return;
  const previousFeedback = vsoSearchFeedback();
  state.vso.searchLocation = location;
  if (state.lastFeedback === previousFeedback) {
    setFeedback(null);
    screenEl.querySelector(".save-banner")?.remove();
  }
  const toast = document.querySelector(".toast");
  if (toast?.textContent === previousFeedback) toast.remove();
}

function saveVsoSearch(form) {
  const formData = new FormData(form);
  state.vso.searchLocation = String(formData.get("searchLocation") || "").trim();
  const message = vsoSearchFeedback();
  setFeedback(message);
  showToast(message);
  render();
}

function generateVsoSummary() {
  const input = screenEl.querySelector("#vsoLocation");
  if (input) updateVsoLocation(input.value);
  setScreen(7);
}

function requestPrototypeReset() {
  if (!state.resetArmed) {
    state.resetArmed = true;
    const btn=screenEl.querySelector('[data-reset-prototype]');
    btn.textContent='Confirm reset';
    showToast("Confirm reset to clear this session.");
    return;
  }

  resetPrototype();
}

function openConditionEditor() {
  cameFrom=cameFrom || locationNow();
  state.lastFeedback=null;
  state.askNco.open = false;
  state.askNco.scenarioId = null;
  state.pathwayMode = null;
  state.reviewerGuide = false;
  state.resetArmed = false;
  state.editingEvidenceItem = false;
  state.screen = 3;
  state.editingCondition = "new";
  render();
  screenEl.scrollTop = 0;
}

function openReviewerGuide() {
  if(state.reviewerGuide)return;
  prior.push(cameFrom||locationNow());cameFrom=null;state.lastFeedback=null;
  state.askNco.open = false;
  state.askNco.scenarioId = null;
  state.pathwayMode = null;
  state.editingCondition = null;
  state.editingEvidenceItem = false;
  state.reviewerGuide = true;
  render();
  screenEl.scrollTop = 0;
  showToast("Reviewer guide opened.");
}

function closeReviewerGuide(){previousScreen();}

document.addEventListener("click", async (event) => {
  const target = event.target.closest("button, a");
  if (!target) return;

  if (target.matches("[data-save-evidence-next]")) {
    const form = target.closest("[data-evidence-form]");
    if (form) {
      saveEvidence(form);
    }
    setScreen(5);
  } else if (target.matches("[data-generate-summary]")) {
    generateVsoSummary();
  } else if (target.matches("[data-stage-continue]")) {
    continueFromStage();
  } else if (target.matches("[data-next]")) {
    nextScreen();
  } else if (target.matches("[data-clear-pathway]")) {
    previousScreen();
  } else if (target.matches("[data-open-ask-nco]")) {
    openAskNco(target.dataset.askOpenScenario || null);
  } else if (target.matches("[data-close-ask-nco]")) {
    closeAskNco();
  } else if (target.matches("[data-ask-scenario]")) {
    const search=askNcoContent.querySelector('#topicFilter');
    if(search)topicVisit={value:search.value,selected:target.dataset.askScenario,top:askNcoContent.scrollTop};
    state.askNco.scenarioId = target.dataset.askScenario;
    renderAskNcoPanel();
  } else if (target.matches("[data-ask-reset]")) {
    state.askNco.scenarioId = null;
    renderAskNcoPanel();
    if(topicVisit){
      const search=askNcoContent.querySelector('#topicFilter');
      search.value=topicVisit.value;
      search.dispatchEvent(new Event('input',{bubbles:true}));
      askNcoContent.scrollTop=topicVisit.top;
      askNcoContent.querySelector(`[data-ask-scenario="${topicVisit.selected}"]`)?.focus();
      topicVisit=null;
    }
  } else if (target.matches("[data-open-resources]")) {
    openResources();
  } else if (target.matches("[data-open-reviewer-guide]")) {
    openReviewerGuide();
  } else if (target.matches("[data-close-reviewer-guide]")) {
    closeReviewerGuide();
  } else if (target.matches("[data-reviewer-start]")) {
    state.reviewerGuide = false;
    setScreen(0);
    showToast("Reviewer walk-through ready.");
  } else if (target.matches("[data-reviewer-summary]")) {
    state.reviewerGuide = false;
    setScreen(7);
    showToast("Current test summary opened.");
  } else if (target.matches("[data-copy-reviewer-feedback]")) {
    await copyReviewerFeedback();
  } else if (target.matches("[data-add-condition]")) {
    openConditionEditor();
  } else if (target.matches('[data-edit-questions]')) {
    cameFrom=locationNow();state.lastFeedback=null;
    state.selectedConditionId=target.dataset.editQuestions;
    state.editingCondition='questions';
    render();
    document.querySelector('#vsoQuestions').focus();
  } else if (target.matches("[data-edit-condition]")) {
    state.selectedConditionId = target.dataset.editCondition;
    cameFrom=locationNow();state.lastFeedback=null;
    state.editingCondition = "existing";
    render();
  } else if (target.matches("[data-evidence-condition]")) {
    state.selectedConditionId = target.dataset.evidenceCondition;
    setScreen(4);
  } else if (target.matches("[data-select-condition]")) {
    state.selectedConditionId = target.dataset.selectCondition;
    render();
  } else if(target.matches('[data-remove-item],[data-remove-condition]')){
    requestRemoval(target);
  } else if(target.matches('[data-undo-remove]')){
    undoRemoval();
  } else if (target.matches('[data-add-evidence-item],[data-edit-item]')) {
    cameFrom=locationNow();state.lastFeedback=null;
    const index=target.hasAttribute('data-edit-item') ? Number(target.dataset.editItem) : null;
    state.editingEvidenceItem={index};
    render();
  } else if (target.matches('[data-cancel-edit],[data-cancel-evidence-item]')) {
    previousScreen();
  } else if (target.matches('[data-screen-jump]')) {
    setScreen(Number(target.dataset.screenJump));

  } else if (target.matches("[data-copy-summary]")) {
    try {
      await navigator.clipboard.writeText(prepSummaryText());
      showToast("Summary copied");
    } catch {
      showToast("Copy is unavailable in this browser. Summary is still on screen.");
    }
  } else if (target.matches("[data-download-summary]")) {
    downloadSummary();
  } else if (target.matches("[data-print-summary]")) {
    printSummary();
  } else if (target.matches("[data-reset-prototype]")) {
    requestPrototypeReset();
  } else if (target.matches('[data-clear-vso]')) {
    state.vso.savedOption='';
    setFeedback('Organization removed from your packet.');
    render();
  } else if (target.matches("[data-save-vso]")) {
    state.vso.savedOption = target.dataset.saveVso;
    setFeedback(`${state.vso.savedOption} selected for VSO prep summary.`);
    render();
    showToast(`${state.vso.savedOption} added to VSO prep summary.`);
  }
});

document.addEventListener("change", (event) => {
  if (event.target.matches('input[name="stage"]')) {
    state.stage = event.target.value;
    renderMiniMap();
  }

  if (event.target.matches("input[type='radio']") && event.target.closest("[data-evidence-form]")) {
    saveEvidenceChange(event.target);
  }
});

document.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  if (form.matches("[data-condition-form]")) {
    saveCondition(form);
  } else if (form.matches("[data-evidence-form]")) {
    saveEvidence(form);
  } else if (form.matches("[data-evidence-item-form]")) {
    saveEvidenceItem(form);
  } else if (form.matches("[data-vso-form]")) {
    saveVsoSearch(form);
  } else if (form.closest(".form-grid")) {
    saveBasics(form);
  }
});

screenEl.addEventListener("input", (event) => {
  if (event.target.id !== "vsoLocation") return;
  updateVsoLocation(event.target.value);
  const preview = screenEl.querySelector("[data-search-preview]");
  if (preview) preview.textContent = `Search area: ${state.vso.searchLocation || "Not listed"}`;
});

screenEl.addEventListener("change", (event) => {
  const form = event.target.closest(".form-grid");
  if (form && state.screen === 2) {
    saveBasics(form);
    renderMiniMap();
    if(event.target.name==='vaGovAccess')screenEl.querySelector('#signSupport').innerHTML=signSupport();
  }
});

document.addEventListener('focusin',()=>document.querySelector('.toast')?.remove());
backButton.addEventListener("click", previousScreen);
askNcoButton.addEventListener("click", () => openAskNco());
resourcesButton.addEventListener("click", openResources);
closeResourcesButton.addEventListener("click", closeResources);
drawerBackdrop.addEventListener("click", closeResources);
closeAskNcoButton.addEventListener("click", closeAskNco);
askNcoBackdrop.addEventListener("click", closeAskNco);

document.addEventListener("keydown", (event) => {
  if(guard.open || removeDialog.open)return;
  if(event.key==='Tab' && workspace.inert){
    const panel=state.askNco.open?askNcoPanel:drawer;
    const candidates=Array.from(panel.querySelectorAll('a,button,input')).filter(t=>!t.disabled&&t.getClientRects().length);
    const first=candidates[0],last=candidates.at(-1);
    if((document.activeElement===first && event.shiftKey)||(document.activeElement===last && !event.shiftKey)){
      event.preventDefault();(event.shiftKey?last:first).focus();return;
    }
  }
  if (event.key === "Escape" && state.askNco.open) {
    closeAskNco();
    return;
  }

  if (event.key === "Escape" && drawer.classList.contains("open")) {
    closeResources();
  }
});

miniMap.addEventListener('click',event=>{
  const button=event.target.closest('[data-screen]');
  if(button)setScreen(Number(button.dataset.screen));
});

renderResources();
render();

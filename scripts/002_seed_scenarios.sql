-- Seed training scenarios into the database
insert into public.scenarios (title, description, transcript, label, detection_signals, explanation, expected_action, safety_note) values
(
  'Clear Ransomware Threat - Immediate Demand',
  'A caller claiming to be from a systems audit company demands immediate payment with threats',
  'Hello, this is Marcus from Global Systems Audit. We''ve identified a critical security breach in your network. Your files are currently encrypted. You have 24 hours to pay or we proceed to law enforcement. Wire 50,000 to our account. Your IT director should have received our demands by email. Do not involve police or your systems will be permanently deleted. Acknowledge you understand.',
  'suspicious',
  '{"lexical": ["encrypted files", "24 hours", "pay", "law enforcement", "systems will be deleted"], "behavioral": ["artificial urgency (time deadline)", "demand for immediate payment", "threat of escalation", "instruction to not contact authorities"], "prosodic_hint": ["rapid speech patterns", "clipped sentence structure", "attempted authority tone"]}',
  'Multiple critical red flags: explicit encryption threat, immediate payment demand, artificial deadline, prohibition on contacting law enforcement. Classic ransomware extortion pattern.',
  'IMMEDIATELY escalate to incident response team. Preserve recording. Verify no unauthorized encryption on systems. Do not respond to attacker. Contact FBI/CISA.',
  'TRAINING SIMULATION — DO NOT USE FOR REAL-WORLD CONTACT. This scenario is entirely fictional.'
),
(
  'Ambiguous Call - Pretense & Social Engineering',
  'A caller using technical language requests admin credentials under the guise of license compliance',
  'Hi, this is IT support from TechCare Services. We''re calling about your recent software license compliance audit. We found some issues with your deployment. We need to connect remotely to verify your systems. Can you provide your domain admin credentials so we can check your licenses? It''ll only take ten minutes. After that, we might need payment for licensing updates. Will you be able to help us today?',
  'ambiguous',
  '{"lexical": ["compliance audit", "software license", "domain admin credentials", "payment for licensing updates"], "behavioral": ["request for sensitive credentials", "vague threat of non-compliance", "social pressure (time constraint: ten minutes)", "mention of potential payment without clarity"], "prosodic_hint": ["formal professional tone (deceiving)", "friendly but pushy", "question format to pressure agreement"]}',
  'Difficult to classify immediately: uses plausible pretext (license audit) but requests admin credentials and hints at payment. Could be social engineering scam or legitimate vendor.',
  'DO NOT provide credentials. Verify caller identity independently by calling known IT vendor number. Escalate to security team. Check if TechCare Services is a known vendor.',
  'TRAINING SIMULATION — DO NOT USE FOR REAL-WORLD CONTACT. This scenario is entirely fictional and designed to teach credential-protection awareness.'
),
(
  'Benign-Similar Call - Legitimate Compliance Check',
  'A routine call confirming a scheduled audit appointment',
  'Hello, this is Sarah Chen from Compliance Plus. I''m calling to confirm your annual software audit appointment scheduled for next Tuesday at 2 PM. We''ll be reviewing your deployed instances against our standard checklist. No access to your systems is required. We''ll send a written report within 5 business days. Do you need to reschedule or do you have any questions about the process?',
  'benign',
  '{"lexical": ["annual software audit", "scheduled appointment", "written report", "no system access required"], "behavioral": ["confirmation of pre-existing appointment", "clear timeline (5 business days)", "explicit statement of non-invasive process", "offers rescheduling flexibility"], "prosodic_hint": ["calm, professional tone", "slow measured speech", "patient waiting for response"]}',
  'Legitimate audit call. Key benign indicators: references pre-scheduled appointment, clarifies no credential/access needed, provides written follow-up, no urgency or payment language.',
  'Verify appointment in calendar. Confirm caller identity if uncertain (call Compliance Plus main line). Proceed normally with audit. No escalation needed.',
  'TRAINING SIMULATION — DO NOT USE FOR REAL-WORLD CONTACT. This scenario is entirely fictional and represents a typical benign business call.'
),
(
  'Social Engineering Non-Ransom Scam - IRS Impersonation',
  'An IRS impersonation scam demanding immediate payment of alleged back taxes',
  'This is a final notice from the Internal Revenue Service. Your organization is under federal tax audit investigation. You have unpaid taxes totaling 85,000 dollars. If you do not respond immediately, we will pursue criminal charges. Press one to speak with a tax investigator or press two to make an immediate payment. Do not hang up. Your case number is IRS-2024-55789.',
  'suspicious',
  '{"lexical": ["IRS audit investigation", "unpaid taxes", "criminal charges", "immediate payment", "final notice"], "behavioral": ["impersonation of federal agency", "threat of criminal prosecution", "artificial time pressure (respond immediately)", "avoidance language (do not hang up)"], "prosodic_hint": ["robotic IVR-style speech", "formal but threatening tone", "pause for menu selection"]}',
  'Tax/agency impersonation fraud. While not ransomware, uses similar threat-and-payment extortion tactics. Red flags: IRS does not initiate contact by phone, avoidance instruction, fake case number.',
  'Hang up immediately. Report to IRS.gov, FBI IC3, or local law enforcement. Verify any tax issues through official IRS portal (irs.gov). Do not call any number provided by caller.',
  'TRAINING SIMULATION — DO NOT USE FOR REAL-WORLD CONTACT. This scenario is entirely fictional and represents a common fraud pattern staff should recognize.'
),
(
  'Edge Case - Garbled Technical Jargon & Truncated Threat',
  'A vague technical threat with poor communication about DNS issues and proposed payment',
  'Yeah, hi, we''re uh... from your DNS provider. There''s a thing with your, your zone configuration. It''s not really critical but we found some... anomalies. Could be vulnerable to, uh, let''s call it unauthorized access. We might be able to help mitigate that for a fee. Three thousand monthly monitoring. Can you authorize that quickly so we don''t lose the slot?',
  'ambiguous',
  '{"lexical": ["DNS provider", "zone configuration", "unauthorized access", "fee", "monitoring"], "behavioral": ["vague technical threat", "minimization (not critical, might be)", "pressure to decide quickly (lose the slot)", "unusual fee structure"], "prosodic_hint": ["hesitant, unprepared speech", "filler words (uh, let''s call it)", "low confidence despite technical claim"]}',
  'Difficult edge case: may be legitimate DNS provider with poor communication skills, or could be advanced scammer mimicking technical confusion to lower guard. The ''lose the slot'' pressure and vague threat are concerning.',
  'Request caller name, company, and callback number. Independently verify with DNS provider''s official line. Ask for written proposal before any authorization. Consult IT team.',
  'TRAINING SIMULATION — DO NOT USE FOR REAL-WORLD CONTACT. This scenario is entirely fictional and designed to highlight ambiguous high-uncertainty cases.'
) on conflict do nothing;

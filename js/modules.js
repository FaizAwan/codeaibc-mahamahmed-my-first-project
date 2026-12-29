/* modules.js — configuration for every module: fields, table columns, filters.
   Field: {n:name, l:label, t:type(text|number|date|time|select|textarea|email|tel), r:required, o:options} */
window.MODS = {};
function M(key, cfg) { window.MODS[key] = cfg; }

/* Core */
M("patients", { title: "Patients", group: "Core",
  fields: [
    { n:"name", l:"Full name", t:"text", r:1 }, { n:"gender", l:"Gender", t:"select", o:["Female","Male","Other"], r:1 },
    { n:"age", l:"Age (years)", t:"number", r:1 }, { n:"phone", l:"Phone", t:"tel", r:1 },
    { n:"email", l:"Email", t:"email" }, { n:"bloodGroup", l:"Blood group", t:"select", o:["A+","A-","B+","B-","AB+","AB-","O+","O-"] },
    { n:"address", l:"Address", t:"textarea" } ],
  cols: ["name","gender","age","phone","bloodGroup","status"],
  filters: [{ field:"gender", label:"Gender", options:["Female","Male","Other"] }] });

M("doctors", { title: "Doctors", group: "Core",
  fields: [
    { n:"name", l:"Doctor name", t:"text", r:1 }, { n:"department", l:"Department", t:"text", r:1 },
    { n:"specialization", l:"Specialization", t:"text" }, { n:"phone", l:"Phone", t:"tel", r:1 },
    { n:"email", l:"Email", t:"email" }, { n:"fee", l:"OPD fee (PKR)", t:"number", r:1 },
    { n:"status", l:"Status", t:"select", o:["Active","On leave","Left"] } ],
  cols: ["name","department","specialization","fee","status"],
  filters: [{ field:"status", label:"Status", options:["Active","On leave","Left"] }] });

M("staff", { title: "Nurses and staff", group: "Core",
  fields: [
    { n:"name", l:"Full name", t:"text", r:1 }, { n:"role", l:"Role", t:"select", o:["Nurse","Lab Technician","Pharmacist","Cashier","Admin","Driver"], r:1 },
    { n:"department", l:"Department", t:"text" }, { n:"phone", l:"Phone", t:"tel", r:1 },
    { n:"shift", l:"Shift", t:"select", o:["Morning","Evening","Night"] },
    { n:"status", l:"Status", t:"select", o:["Active","On leave","Left"] } ],
  cols: ["name","role","department","shift","status"],
  filters: [{ field:"role", label:"Role", options:["Nurse","Lab Technician","Pharmacist","Cashier","Admin","Driver"] }] });

M("departments", { title: "Departments", group: "Core",
  fields: [
    { n:"name", l:"Department name", t:"text", r:1 }, { n:"head", l:"Head of department", t:"text" },
    { n:"floor", l:"Floor", t:"number" }, { n:"phone", l:"Phone", t:"tel" },
    { n:"description", l:"Description", t:"textarea" } ],
  cols: ["name","head","floor","phone","status"] });

/* Clinical */
M("opdVisits", { title: "OPD visits", group: "Clinical",
  fields: [
    { n:"patientId", l:"Patient ID", t:"number", r:1 }, { n:"doctorId", l:"Doctor ID", t:"number", r:1 },
    { n:"visitDate", l:"Visit date", t:"date", r:1 }, { n:"complaint", l:"Complaint", t:"textarea", r:1 },
    { n:"fee", l:"Fee (PKR)", t:"number", r:1 },
    { n:"status", l:"Status", t:"select", o:["Open","Closed"] } ],
  cols: ["patientId","doctorId","visitDate","fee","status"],
  filters: [{ field:"status", label:"Status", options:["Open","Closed"] }] });

M("emergency", { title: "Emergency", group: "Clinical",
  fields: [
    { n:"patientName", l:"Patient name", t:"text", r:1 }, { n:"arrivalTime", l:"Arrival (date time)", t:"text", r:1 },
    { n:"condition", l:"Condition", t:"textarea", r:1 },
    { n:"triage", l:"Triage", t:"select", o:["Red","Yellow","Green"], r:1 },
    { n:"attendedBy", l:"Attended by", t:"text" },
    { n:"status", l:"Status", t:"select", o:["Waiting","Admitted","Discharged","Referred"] } ],
  cols: ["patientName","arrivalTime","triage","attendedBy","status"],
  filters: [{ field:"triage", label:"Triage", options:["Red","Yellow","Green"] }] });

M("appointments", { title: "Appointments", group: "Clinical",
  fields: [
    { n:"patientId", l:"Patient ID", t:"number", r:1 }, { n:"doctorId", l:"Doctor ID", t:"number", r:1 },
    { n:"date", l:"Date", t:"date", r:1 }, { n:"time", l:"Time", t:"time", r:1 },
    { n:"status", l:"Status", t:"select", o:["Scheduled","Completed","Cancelled"] } ],
  cols: ["patientId","doctorId","date","time","status"],
  filters: [{ field:"status", label:"Status", options:["Scheduled","Completed","Cancelled"] }] });

M("admissions", { title: "Admissions", group: "Clinical", protect: true,
  fields: [
    { n:"patientId", l:"Patient ID", t:"number", r:1 }, { n:"wardId", l:"Ward ID", t:"number", r:1 },
    { n:"bedId", l:"Bed ID", t:"number", r:1 }, { n:"admitDate", l:"Admit date", t:"date", r:1 },
    { n:"doctorId", l:"Doctor ID", t:"number", r:1 }, { n:"reason", l:"Reason", t:"textarea", r:1 },
    { n:"dischargeDate", l:"Discharge date", t:"date" },
    { n:"status", l:"Status", t:"select", o:["Admitted","Discharged","Cancelled","Reversed"] } ],
  cols: ["patientId","bedId","admitDate","doctorId","status"],
  filters: [{ field:"status", label:"Status", options:["Admitted","Discharged","Cancelled","Reversed"] }] });

M("nursingNotes", { title: "Nursing notes", group: "Clinical",
  fields: [
    { n:"admissionId", l:"Admission ID", t:"number", r:1 }, { n:"nurseId", l:"Nurse (staff ID)", t:"number", r:1 },
    { n:"noteTime", l:"Note time (date time)", t:"text", r:1 }, { n:"vitals", l:"Vitals", t:"text" },
    { n:"note", l:"Note", t:"textarea", r:1 } ],
  cols: ["admissionId","nurseId","noteTime","vitals"] });

M("ot", { title: "Operation theatre", group: "Clinical",
  fields: [
    { n:"patientName", l:"Patient name", t:"text", r:1 }, { n:"surgeonId", l:"Surgeon (doctor ID)", t:"number", r:1 },
    { n:"otRoom", l:"OT room", t:"select", o:["OT-1","OT-2","OT-3"], r:1 },
    { n:"surgeryDate", l:"Surgery date", t:"date", r:1 }, { n:"durationHrs", l:"Duration (hours)", t:"number", r:1 },
    { n:"status", l:"Status", t:"select", o:["Scheduled","Completed","Cancelled"] } ],
  cols: ["patientName","surgeonId","otRoom","surgeryDate","status"],
  filters: [{ field:"status", label:"Status", options:["Scheduled","Completed","Cancelled"] }] });

M("discharges", { title: "Discharge summaries", group: "Clinical",
  fields: [
    { n:"admissionId", l:"Admission ID", t:"number" }, { n:"patientId", l:"Patient ID", t:"number", r:1 },
    { n:"summaryDate", l:"Summary date", t:"date", r:1 }, { n:"diagnosis", l:"Diagnosis", t:"text", r:1 },
    { n:"treatment", l:"Treatment given", t:"textarea", r:1 }, { n:"followUp", l:"Follow-up advice", t:"text" } ],
  cols: ["patientId","summaryDate","diagnosis","followUp"] });
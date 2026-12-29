/* modules2.js — module configuration, part 2 (Facilities, Diagnostics, Pharmacy, Finance, Records, Admin, SaaS) */
(function () {

/* Facilities */
M("wards", { title: "Wards", group: "Facilities",
  fields: [
    { n:"name", l:"Ward name", t:"text", r:1 },
    { n:"type", l:"Type", t:"select", o:["General","Private","ICU"], r:1 },
    { n:"floor", l:"Floor", t:"number", r:1 }, { n:"capacity", l:"Capacity (beds)", t:"number", r:1 },
    { n:"chargePerDay", l:"Charge per day (PKR)", t:"number", r:1 } ],
  cols: ["name","type","floor","capacity","chargePerDay","status"] });

M("beds", { title: "Beds", group: "Facilities",
  fields: [
    { n:"wardId", l:"Ward ID", t:"number", r:1 }, { n:"code", l:"Bed code", t:"text", r:1 },
    { n:"type", l:"Type", t:"select", o:["General","Private","ICU"], r:1 },
    { n:"status", l:"Status", t:"select", o:["Vacant","Occupied","Maintenance"] } ],
  cols: ["wardId","code","type","status"],
  filters: [{ field:"status", label:"Status", options:["Vacant","Occupied","Maintenance"] }] });

M("ambulance", { title: "Ambulance", group: "Facilities",
  fields: [
    { n:"vehicleNo", l:"Vehicle number", t:"text", r:1 }, { n:"driver", l:"Driver", t:"text", r:1 },
    { n:"phone", l:"Phone", t:"tel", r:1 },
    { n:"type", l:"Type", t:"select", o:["BLS","ALS","Patient transport"], r:1 },
    { n:"status", l:"Status", t:"select", o:["Available","On trip","Maintenance"] } ],
  cols: ["vehicleNo","driver","type","status"],
  filters: [{ field:"status", label:"Status", options:["Available","On trip","Maintenance"] }] });

M("bloodBank", { title: "Blood bank", group: "Facilities",
  fields: [
    { n:"donorName", l:"Donor name", t:"text", r:1 },
    { n:"bloodGroup", l:"Blood group", t:"select", o:["A+","A-","B+","B-","AB+","AB-","O+","O-"], r:1 },
    { n:"units", l:"Units", t:"number", r:1 }, { n:"collectionDate", l:"Collection date", t:"date", r:1 },
    { n:"expiryDate", l:"Expiry date", t:"date", r:1 },
    { n:"status", l:"Status", t:"select", o:["Available","Used","Discarded"] } ],
  cols: ["donorName","bloodGroup","units","collectionDate","status"],
  filters: [{ field:"bloodGroup", label:"Blood group", options:["A+","A-","B+","B-","AB+","AB-","O+","O-"] }] });

/* Diagnostics */
M("labTests", { title: "Lab tests", group: "Diagnostics",
  fields: [
    { n:"patientId", l:"Patient ID", t:"number", r:1 }, { n:"testName", l:"Test name", t:"text", r:1 },
    { n:"sampleType", l:"Sample type", t:"select", o:["Blood","Urine","Stool","Swab","Other"], r:1 },
    { n:"requestedBy", l:"Requested by", t:"text" }, { n:"date", l:"Date", t:"date", r:1 },
    { n:"result", l:"Result", t:"textarea" },
    { n:"status", l:"Status", t:"select", o:["Pending","Completed"] } ],
  cols: ["patientId","testName","sampleType","date","status"],
  filters: [{ field:"status", label:"Status", options:["Pending","Completed"] }] });

M("radiology", { title: "Radiology", group: "Diagnostics",
  fields: [
    { n:"patientId", l:"Patient ID", t:"number", r:1 },
    { n:"scanType", l:"Scan type", t:"select", o:["X-ray","CT","MRI","Ultrasound","ECG"], r:1 },
    { n:"date", l:"Date", t:"date", r:1 }, { n:"radiologist", l:"Radiologist", t:"text" },
    { n:"findings", l:"Findings", t:"textarea" },
    { n:"status", l:"Status", t:"select", o:["Pending","Completed"] } ],
  cols: ["patientId","scanType","date","radiologist","status"],
  filters: [{ field:"status", label:"Status", options:["Pending","Completed"] }] });

/* Pharmacy */
M("pharmacy", { title: "Pharmacy stock", group: "Pharmacy",
  fields: [
    { n:"itemName", l:"Item name", t:"text", r:1 },
    { n:"category", l:"Category", t:"select", o:["Analgesic","Antibiotic","IV Fluid","Cardiac","Other"], r:1 },
    { n:"batchNo", l:"Batch number", t:"text", r:1 }, { n:"quantity", l:"Quantity", t:"number", r:1 },
    { n:"unitPrice", l:"Unit price (PKR)", t:"number", r:1 }, { n:"expiry", l:"Expiry date", t:"date", r:1 },
    { n:"supplier", l:"Supplier", t:"text" } ],
  cols: ["itemName","category","quantity","unitPrice","expiry","status"],
  filters: [{ field:"category", label:"Category", options:["Analgesic","Antibiotic","IV Fluid","Cardiac","Other"] }] });

/* Finance */
M("bills", { title: "Bills", group: "Finance", protect: true,
  fields: [
    { n:"patientId", l:"Patient ID", t:"number", r:1 }, { n:"billDate", l:"Bill date", t:"date", r:1 },
    { n:"consultation", l:"Consultation (PKR)", t:"number" }, { n:"lab", l:"Lab charges (PKR)", t:"number" },
    { n:"pharmacy", l:"Pharmacy (PKR)", t:"number" }, { n:"room", l:"Room / bed (PKR)", t:"number" },
    { n:"other", l:"Other charges (PKR)", t:"number" }, { n:"total", l:"TOTAL (auto = sum of all charges)", t:"number", r:1 },
    { n:"status", l:"Status", t:"select", o:["Unpaid","Paid","Cancelled","Reversed"] } ],
  cols: ["patientId","billDate","total","status"],
  filters: [{ field:"status", label:"Status", options:["Unpaid","Paid","Cancelled","Reversed"] }] });

M("payments", { title: "Payments", group: "Finance", protect: true,
  fields: [
    { n:"billId", l:"Bill ID", t:"number", r:1 }, { n:"amount", l:"Amount (PKR)", t:"number", r:1 },
    { n:"method", l:"Method", t:"select", o:["Cash","Card","Bank transfer","Insurance"], r:1 },
    { n:"payDate", l:"Payment date", t:"date", r:1 }, { n:"receivedBy", l:"Received by", t:"text" },
    { n:"status", l:"Status", t:"select", o:["Completed","Cancelled","Reversed"] } ],
  cols: ["billId","amount","method","payDate","status"],
  filters: [{ field:"status", label:"Status", options:["Completed","Cancelled","Reversed"] }] });

M("insurance", { title: "Insurance claims", group: "Finance",
  fields: [
    { n:"patientId", l:"Patient ID", t:"number", r:1 }, { n:"provider", l:"Provider", t:"text", r:1 },
    { n:"policyNo", l:"Policy number", t:"text", r:1 }, { n:"claimAmount", l:"Claim amount (PKR)", t:"number", r:1 },
    { n:"claimDate", l:"Claim date", t:"date", r:1 },
    { n:"status", l:"Status", t:"select", o:["Submitted","Approved","Rejected","Paid"] } ],
  cols: ["patientId","provider","policyNo","claimAmount","status"],
  filters: [{ field:"status", label:"Status", options:["Submitted","Approved","Rejected","Paid"] }] });

/* Records */
M("birthDeath", { title: "Birth and death records", group: "Records", protect: true,
  fields: [
    { n:"type", l:"Record type", t:"select", o:["Birth","Death"], r:1 },
    { n:"patientName", l:"Person name", t:"text", r:1 }, { n:"date", l:"Date", t:"date", r:1 },
    { n:"details", l:"Details", t:"textarea", r:1 }, { n:"certifiedBy", l:"Certified by", t:"text" },
    { n:"status", l:"Status", t:"select", o:["Registered","Cancelled","Reversed"] } ],
  cols: ["type","patientName","date","certifiedBy","status"],
  filters: [{ field:"type", label:"Type", options:["Birth","Death"] }] });

/* Admin */
M("users", { title: "Users and roles", group: "Admin",
  fields: [
    { n:"name", l:"Full name", t:"text", r:1 }, { n:"email", l:"Email", t:"email", r:1 },
    { n:"role", l:"Role", t:"select", o:["Admin","Doctor","Nurse","Lab","Pharmacist","Cashier","Patient"], r:1 },
    { n:"branchId", l:"Branch ID", t:"number" },
    { n:"status", l:"Status", t:"select", o:["Active","Disabled"] } ],
  cols: ["name","email","role","branchId","status"],
  filters: [{ field:"role", label:"Role", options:["Admin","Doctor","Nurse","Lab","Pharmacist","Cashier","Patient"] }] });

M("branches", { title: "Branches", group: "Admin",
  fields: [
    { n:"name", l:"Branch name", t:"text", r:1 }, { n:"city", l:"City", t:"text", r:1 },
    { n:"address", l:"Address", t:"text", r:1 }, { n:"phone", l:"Phone", t:"tel" },
    { n:"incharge", l:"Incharge", t:"text" } ],
  cols: ["name","city","phone","incharge","status"] });

M("settings", { title: "Settings", group: "Admin",
  fields: [
    { n:"key", l:"Setting key", t:"text", r:1 }, { n:"value", l:"Value", t:"text", r:1 } ],
  cols: ["key","value"] });

M("notifications", { title: "Notifications", group: "Admin",
  fields: [
    { n:"title", l:"Title", t:"text", r:1 }, { n:"message", l:"Message", t:"textarea", r:1 },
    { n:"audience", l:"Audience", t:"select", o:["All","Doctors","Nurses","Admin"], r:1 },
    { n:"date", l:"Date", t:"date", r:1 }, { n:"read", l:"Read?", t:"select", o:["Yes","No"] } ],
  cols: ["title","audience","date","read"],
  filters: [{ field:"audience", label:"Audience", options:["All","Doctors","Nurses","Admin"] }] });

M("auditLog", { title: "Audit log", group: "Admin", readonly: true,
  fields: [
    { n:"time", l:"Time", t:"text" }, { n:"user", l:"User", t:"text" }, { n:"action", l:"Action", t:"text" },
    { n:"module", l:"Module", t:"text" }, { n:"recordId", l:"Record ID", t:"text" }, { n:"detail", l:"Detail", t:"text" } ],
  cols: ["time","user","action","module","recordId","detail"] });

M("messages", { title: "Contact messages", group: "Admin",
  fields: [
    { n:"name", l:"From name", t:"text", r:1 }, { n:"email", l:"From email", t:"email", r:1 },
    { n:"subject", l:"Subject", t:"text", r:1 }, { n:"message", l:"Message", t:"textarea", r:1 },
    { n:"date", l:"Date", t:"date", r:1 },
    { n:"status", l:"Status", t:"select", o:["New","Replied"] } ],
  cols: ["name","subject","date","status"],
  filters: [{ field:"status", label:"Status", options:["New","Replied"] }] });

/* SaaS */
M("tenants", { title: "Tenants", group: "SaaS",
  fields: [
    { n:"name", l:"Hospital name", t:"text", r:1 }, { n:"subdomain", l:"Subdomain", t:"text", r:1 },
    { n:"plan", l:"Plan", t:"select", o:["Starter","Standard","Enterprise"], r:1 },
    { n:"status", l:"Status", t:"select", o:["Active","Suspended"] } ],
  cols: ["name","subdomain","plan","status"],
  filters: [{ field:"status", label:"Status", options:["Active","Suspended"] }] });

M("plans", { title: "Plans", group: "SaaS",
  fields: [
    { n:"name", l:"Plan name", t:"text", r:1 }, { n:"pricePkr", l:"Price (PKR / month)", t:"number", r:1 },
    { n:"features", l:"Features", t:"textarea", r:1 },
    { n:"active", l:"Active?", t:"select", o:["Yes","No"] } ],
  cols: ["name","pricePkr","active"] });

M("subscriptions", { title: "Subscriptions", group: "SaaS", protect: true,
  fields: [
    { n:"tenantId", l:"Tenant ID", t:"number", r:1 },
    { n:"plan", l:"Plan", t:"select", o:["Starter","Standard","Enterprise"], r:1 },
    { n:"startDate", l:"Start date", t:"date", r:1 }, { n:"endDate", l:"End date", t:"date", r:1 },
    { n:"status", l:"Status", t:"select", o:["Active","Expired","Cancelled","Reversed"] } ],
  cols: ["tenantId","plan","startDate","endDate","status"],
  filters: [{ field:"status", label:"Status", options:["Active","Expired","Cancelled","Reversed"] }] });

M("subPayments", { title: "Subscription payments", group: "SaaS", protect: true,
  fields: [
    { n:"subscriptionId", l:"Subscription ID", t:"number", r:1 }, { n:"amount", l:"Amount (PKR)", t:"number", r:1 },
    { n:"method", l:"Method", t:"select", o:["Bank transfer","Card","Cheque"], r:1 },
    { n:"payDate", l:"Payment date", t:"date", r:1 },
    { n:"status", l:"Status", t:"select", o:["Completed","Cancelled","Reversed"] } ],
  cols: ["subscriptionId","amount","method","payDate","status"],
  filters: [{ field:"status", label:"Status", options:["Completed","Cancelled","Reversed"] }] });

})();
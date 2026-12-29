/* seed.js — realistic demo data. Labelled DEMO everywhere it is shown. */
function seedAll(force) {
  if (!force && localStorage.getItem("hms.seeded.v1")) return;
  var S = function (mod, rows) { localStorage.setItem("hms.v1." + mod, JSON.stringify(rows)); };
  var i, id;
  function mk(n, base) { var a = []; for (i = 1; i <= n; i++) a.push(Object.assign({ id: i, createdAt: "2025-01-" + (10 + i) + "T09:00:00Z" }, base, typeof base === "function" ? {} : {})); return a; }

  S("patients", [
    { id: 1, createdAt: "2025-01-10T09:00:00Z", name: "Ayesha Khan", gender: "Female", age: 34, phone: "0300-1112233", email: "ayesha@example.com", address: "House 12, Street 4, Lahore", bloodGroup: "B+", status: "Active" },
    { id: 2, createdAt: "2025-01-11T09:00:00Z", name: "Bilal Ahmed", gender: "Male", age: 51, phone: "0321-4445566", email: "bilal@example.com", address: "Flat 3B, Gulberg, Lahore", bloodGroup: "O+", status: "Active" },
    { id: 3, createdAt: "2025-01-12T09:00:00Z", name: "Sana Malik", gender: "Female", age: 27, phone: "0333-7778899", email: "sana@example.com", address: "9-D, F-11, Islamabad", bloodGroup: "A+", status: "Active" },
    { id: 4, createdAt: "2025-01-13T09:00:00Z", name: "Usman Tariq", gender: "Male", age: 8, phone: "0345-2223344", email: "usman.family@example.com", address: "Model Town, Lahore", bloodGroup: "AB+", status: "Active" }
  ]);
  S("doctors", [
    { id: 1, createdAt: "2025-01-10T09:00:00Z", name: "Dr. Farah Siddiqui", department: "Medicine", specialization: "Cardiology", phone: "0301-1234567", email: "farah@hospital.example", fee: 2000, status: "Active" },
    { id: 2, createdAt: "2025-01-10T09:00:00Z", name: "Dr. Hamza Raza", department: "Surgery", specialization: "Orthopaedic", phone: "0302-2345678", email: "hamza@hospital.example", fee: 2500, status: "Active" },
    { id: 3, createdAt: "2025-01-10T09:00:00Z", name: "Dr. Nida Aslam", department: "Paediatrics", specialization: "General paediatrics", phone: "0303-3456789", email: "nida@hospital.example", fee: 1500, status: "On leave" }
  ]);
  S("staff", [
    { id: 1, createdAt: "2025-01-10T09:00:00Z", name: "Nurse Rabia Noor", role: "Nurse", department: "Medicine", phone: "0311-1110001", shift: "Morning", status: "Active" },
    { id: 2, createdAt: "2025-01-10T09:00:00Z", name: "Kashif Iqbal", role: "Lab Technician", department: "Laboratory", phone: "0311-1110002", shift: "Evening", status: "Active" },
    { id: 3, createdAt: "2025-01-10T09:00:00Z", name: "Hina Baig", role: "Cashier", department: "Billing", phone: "0311-1110003", shift: "Morning", status: "Active" }
  ]);
  S("departments", [
    { id: 1, createdAt: "2025-01-10T09:00:00Z", name: "Medicine", head: "Dr. Farah Siddiqui", floor: 1, phone: "042-1110001", description: "General medicine and cardiology OPD.", status: "Active" },
    { id: 2, createdAt: "2025-01-10T09:00:00Z", name: "Surgery", head: "Dr. Hamza Raza", floor: 2, phone: "042-1110002", description: "General and orthopaedic surgery, OT on floor 2.", status: "Active" },
    { id: 3, createdAt: "2025-01-10T09:00:00Z", name: "Paediatrics", head: "Dr. Nida Aslam", floor: 3, phone: "042-1110003", description: "Children's ward and vaccination clinic.", status: "Active" }
  ]);
  S("opdVisits", [
    { id: 1, createdAt: "2025-01-14T09:00:00Z", patientId: 1, doctorId: 1, visitDate: "2025-01-14", complaint: "Chest pain on exertion", fee: 2000, status: "Open" },
    { id: 2, createdAt: "2025-01-14T10:00:00Z", patientId: 2, doctorId: 2, visitDate: "2025-01-14", complaint: "Knee pain after fall", fee: 2500, status: "Closed" },
    { id: 3, createdAt: "2025-01-15T09:30:00Z", patientId: 4, doctorId: 3, visitDate: "2025-01-15", complaint: "Fever for two days", fee: 1500, status: "Open" }
  ]);
  S("emergency", [
    { id: 1, createdAt: "2025-01-14T02:00:00Z", patientName: "Unknown male (brought by ambulance)", arrivalTime: "2025-01-14 02:10", condition: "Road traffic accident, leg injury", triage: "Red", attendedBy: "Dr. Hamza Raza", status: "Admitted" },
    { id: 2, createdAt: "2025-01-14T13:00:00Z", patientName: "Maryam Bibi", arrivalTime: "2025-01-14 13:20", condition: "High fever, dehydration", triage: "Yellow", attendedBy: "Dr. Farah Siddiqui", status: "Discharged" },
    { id: 3, createdAt: "2025-01-15T08:00:00Z", patientName: "Ali Hassan", arrivalTime: "2025-01-15 08:05", condition: "Minor cut on hand", triage: "Green", attendedBy: "Duty MO", status: "Discharged" }
  ]);
  S("appointments", [
    { id: 1, createdAt: "2025-01-13T09:00:00Z", patientId: 1, doctorId: 1, date: "2025-01-16", time: "10:00", status: "Scheduled" },
    { id: 2, createdAt: "2025-01-13T09:30:00Z", patientId: 3, doctorId: 3, date: "2025-01-16", time: "11:30", status: "Scheduled" },
    { id: 3, createdAt: "2025-01-12T09:00:00Z", patientId: 2, doctorId: 2, date: "2025-01-14", time: "09:00", status: "Completed" }
  ]);
  S("wards", [
    { id: 1, createdAt: "2025-01-10T09:00:00Z", name: "General Ward A", type: "General", floor: 1, capacity: 20, chargePerDay: 3000, status: "Active" },
    { id: 2, createdAt: "2025-01-10T09:00:00Z", name: "Private Rooms", type: "Private", floor: 2, capacity: 8, chargePerDay: 12000, status: "Active" },
    { id: 3, createdAt: "2025-01-10T09:00:00Z", name: "Intensive Care Unit", type: "ICU", floor: 2, capacity: 6, chargePerDay: 25000, status: "Active" }
  ]);
  S("beds", [
    { id: 1, createdAt: "2025-01-10T09:00:00Z", wardId: 1, code: "GA-01", type: "General", status: "Occupied" },
    { id: 2, createdAt: "2025-01-10T09:00:00Z", wardId: 1, code: "GA-02", type: "General", status: "Vacant" },
    { id: 3, createdAt: "2025-01-10T09:00:00Z", wardId: 2, code: "PR-01", type: "Private", status: "Vacant" },
    { id: 4, createdAt: "2025-01-10T09:00:00Z", wardId: 3, code: "ICU-01", type: "ICU", status: "Occupied" },
    { id: 5, createdAt: "2025-01-10T09:00:00Z", wardId: 3, code: "ICU-02", type: "ICU", status: "Maintenance" }
  ]);
  S("admissions", [
    { id: 1, createdAt: "2025-01-14T09:00:00Z", patientId: 2, wardId: 1, bedId: 1, admitDate: "2025-01-14", doctorId: 2, reason: "Knee surgery post-op care", status: "Admitted", dischargeDate: "" },
    { id: 2, createdAt: "2025-01-14T03:00:00Z", patientName: "Unknown male (RTA)", wardId: 3, bedId: 4, admitDate: "2025-01-14", doctorId: 2, reason: "Road traffic accident, observation", status: "Admitted", dischargeDate: "" }
  ]);
  S("nursingNotes", [
    { id: 1, createdAt: "2025-01-14T10:00:00Z", admissionId: 1, nurseId: 1, noteTime: "2025-01-14 10:00", vitals: "BP 128/84, pulse 78, temp 98.6F", note: "Patient comfortable, pain 3/10, dressing clean.", status: "Active" },
    { id: 2, createdAt: "2025-01-14T18:00:00Z", admissionId: 1, nurseId: 1, noteTime: "2025-01-14 18:00", vitals: "BP 122/80, pulse 74, temp 98.2F", note: "Ate dinner, slept well.", status: "Active" },
    { id: 3, createdAt: "2025-01-14T06:00:00Z", admissionId: 2, nurseId: 1, noteTime: "2025-01-14 06:00", vitals: "BP 110/70, pulse 96, temp 99.1F", note: "IV fluids running, conscious and responsive.", status: "Active" }
  ]);
  S("ot", [
    { id: 1, createdAt: "2025-01-13T09:00:00Z", patientName: "Bilal Ahmed", surgeonId: 2, otRoom: "OT-1", surgeryDate: "2025-01-14", durationHrs: 2, status: "Completed" },
    { id: 2, createdAt: "2025-01-15T09:00:00Z", patientName: "Sana Malik", surgeonId: 2, otRoom: "OT-2", surgeryDate: "2025-01-18", durationHrs: 1, status: "Scheduled" }
  ]);
  S("labTests", [
    { id: 1, createdAt: "2025-01-14T09:00:00Z", patientId: 1, testName: "Troponin I", sampleType: "Blood", requestedBy: "Dr. Farah Siddiqui", date: "2025-01-14", result: "0.02 ng/mL (normal)", status: "Completed" },
    { id: 2, createdAt: "2025-01-14T10:00:00Z", patientId: 2, testName: "CBC", sampleType: "Blood", requestedBy: "Dr. Hamza Raza", date: "2025-01-14", result: "", status: "Pending" },
    { id: 3, createdAt: "2025-01-15T09:00:00Z", patientId: 4, testName: "Urine complete exam", sampleType: "Urine", requestedBy: "Dr. Nida Aslam", date: "2025-01-15", result: "", status: "Pending" }
  ]);
  S("radiology", [
    { id: 1, createdAt: "2025-01-14T09:00:00Z", patientId: 2, scanType: "X-ray", date: "2025-01-14", radiologist: "Dr. Imran Shah", findings: "No fracture seen, joint effusion present.", status: "Completed" },
    { id: 2, createdAt: "2025-01-14T11:00:00Z", patientId: 1, scanType: "ECG", date: "2025-01-14", radiologist: "Dr. Imran Shah", findings: "", status: "Pending" }
  ]);
  S("pharmacy", [
    { id: 1, createdAt: "2025-01-10T09:00:00Z", itemName: "Paracetamol 500mg", category: "Analgesic", batchNo: "PCM-2201", quantity: 500, unitPrice: 15, expiry: "2026-06-30", supplier: "Getz Pharma", status: "Active" },
    { id: 2, createdAt: "2025-01-10T09:00:00Z", itemName: "Amoxicillin 500mg", category: "Antibiotic", batchNo: "AMX-1180", quantity: 120, unitPrice: 42, expiry: "2025-09-30", supplier: "Abbott", status: "Active" },
    { id: 3, createdAt: "2025-01-10T09:00:00Z", itemName: "Normal Saline 500ml", category: "IV Fluid", batchNo: "NS-7741", quantity: 60, unitPrice: 110, expiry: "2027-01-31", supplier: "Otsuka", status: "Active" }
  ]);
  S("bloodBank", [
    { id: 1, createdAt: "2025-01-12T09:00:00Z", donorName: "Kamran Yousaf", bloodGroup: "O+", units: 1, collectionDate: "2025-01-12", expiryDate: "2025-02-09", status: "Available" },
    { id: 2, createdAt: "2025-01-13T09:00:00Z", donorName: "Rukhsana Javed", bloodGroup: "B+", units: 2, collectionDate: "2025-01-13", expiryDate: "2025-02-10", status: "Available" },
    { id: 3, createdAt: "2025-01-10T09:00:00Z", donorName: "Anonymous donor", bloodGroup: "A-", units: 1, collectionDate: "2025-01-10", expiryDate: "2025-02-07", status: "Used" }
  ]);
  S("ambulance", [
    { id: 1, createdAt: "2025-01-10T09:00:00Z", vehicleNo: "LEA-4471", driver: "Rashid Mehmood", phone: "0300-9990001", type: "ALS", status: "Available" },
    { id: 2, createdAt: "2025-01-10T09:00:00Z", vehicleNo: "LEA-8823", driver: "Sajid Ali", phone: "0300-9990002", type: "BLS", status: "On trip" },
    { id: 3, createdAt: "2025-01-10T09:00:00Z", vehicleNo: "LZX-1120", driver: "Naveed Akhtar", phone: "0300-9990003", type: "Patient transport", status: "Maintenance" }
  ]);
  S("insurance", [
    { id: 1, createdAt: "2025-01-14T09:00:00Z", patientId: 2, provider: "State Life", policyNo: "SL-88123", claimAmount: 85000, claimDate: "2025-01-14", status: "Submitted" },
    { id: 2, createdAt: "2025-01-12T09:00:00Z", patientId: 1, provider: "Jubilee Life", policyNo: "JL-40517", claimAmount: 42000, claimDate: "2025-01-12", status: "Approved" }
  ]);
  S("discharges", [
    { id: 1, createdAt: "2025-01-13T09:00:00Z", admissionId: 0, patientId: 3, summaryDate: "2025-01-13", diagnosis: "Acute gastroenteritis", treatment: "IV fluids, antibiotics, antiemetics for 3 days.", followUp: "OPD review after 1 week.", status: "Active" }
  ]);
  S("bills", [
    { id: 1, createdAt: "2025-01-14T09:00:00Z", patientId: 2, billDate: "2025-01-14", consultation: 2500, lab: 1800, pharmacy: 2400, room: 3000, other: 500, total: 10200, status: "Unpaid" },
    { id: 2, createdAt: "2025-01-12T09:00:00Z", patientId: 1, billDate: "2025-01-12", consultation: 2000, lab: 3200, pharmacy: 900, room: 0, other: 0, total: 6100, status: "Paid" }
  ]);
  S("payments", [
    { id: 1, createdAt: "2025-01-12T10:00:00Z", billId: 2, amount: 6100, method: "Card", payDate: "2025-01-12", receivedBy: "Hina Baig", status: "Completed" }
  ]);
  S("birthDeath", [
    { id: 1, createdAt: "2025-01-11T09:00:00Z", type: "Birth", patientName: "Baby girl of Farah Zaidi", date: "2025-01-11", details: "Normal delivery, 3.1 kg, healthy.", certifiedBy: "Dr. Nida Aslam", status: "Registered" },
    { id: 2, createdAt: "2025-01-12T09:00:00Z", type: "Death", patientName: "Ghulam Rasool", date: "2025-01-12", details: "Natural causes, age 88.", certifiedBy: "Dr. Farah Siddiqui", status: "Registered" }
  ]);
  S("users", [
    { id: 1, createdAt: "2025-01-10T09:00:00Z", name: "Admin User", email: "admin@hospital.example", role: "Admin", branchId: 1, status: "Active" },
    { id: 2, createdAt: "2025-01-10T09:00:00Z", name: "Dr. Farah Siddiqui", email: "farah@hospital.example", role: "Doctor", branchId: 1, status: "Active" },
    { id: 3, createdAt: "2025-01-10T09:00:00Z", name: "Nurse Rabia Noor", email: "rabia@hospital.example", role: "Nurse", branchId: 1, status: "Active" }
  ]);
  S("branches", [
    { id: 1, createdAt: "2025-01-10T09:00:00Z", name: "Jinnah Road Main", city: "Lahore", address: "12 Jinnah Road, Lahore", phone: "042-111222333", incharge: "Mr. Adnan Sheikh", status: "Active" },
    { id: 2, createdAt: "2025-01-10T09:00:00Z", name: "Blue Area Clinic", city: "Islamabad", address: "5 Blue Area, Islamabad", phone: "051-444555666", incharge: "Dr. Kausar Perveen", status: "Active" }
  ]);
  S("settings", [
    { id: 1, createdAt: "2025-01-10T09:00:00Z", key: "hospitalName", value: "Al-Shifa General Hospital (demo)" },
    { id: 2, createdAt: "2025-01-10T09:00:00Z", key: "currency", value: "PKR" },
    { id: 3, createdAt: "2025-01-10T09:00:00Z", key: "opdFeeDefault", value: "1500" }
  ]);
  S("notifications", [
    { id: 1, createdAt: "2025-01-15T09:00:00Z", title: "Blood stock low", message: "O- units are below the minimum level in the blood bank.", audience: "All", date: "2025-01-15", read: "No" },
    { id: 2, createdAt: "2025-01-14T09:00:00Z", title: "OT slot change", message: "OT-2 slot on 18 Jan moved to 14:00.", audience: "Doctors", date: "2025-01-14", read: "Yes" }
  ]);
  S("auditLog", [
    { id: 1, time: "2025-01-15T09:00:00Z", user: "system seed", action: "seed", module: "system", recordId: "-", detail: "Demo data loaded" }
  ]);
  S("messages", [
    { id: 1, createdAt: "2025-01-13T09:00:00Z", name: "Ahmed Nawaz", email: "ahmed@example.com", subject: "Cardiology appointment", message: "I want to book a cardiology consultation for my father.", date: "2025-01-13", status: "New" }
  ]);
  S("tenants", [
    { id: 1, createdAt: "2025-01-10T09:00:00Z", name: "Al-Shifa General (demo)", subdomain: "alshifa", plan: "Standard", status: "Active" },
    { id: 2, createdAt: "2025-01-10T09:00:00Z", name: "City Care Clinic (demo)", subdomain: "citycare", plan: "Starter", status: "Active" }
  ]);
  S("plans", [
    { id: 1, createdAt: "2025-01-10T09:00:00Z", name: "Starter", pricePkr: 6000, features: "1 branch, 10 users, OPD and billing", active: "Yes" },
    { id: 2, createdAt: "2025-01-10T09:00:00Z", name: "Standard", pricePkr: 6000, features: "3 branches, 50 users, all modules", active: "Yes" },
    { id: 3, createdAt: "2025-01-10T09:00:00Z", name: "Enterprise", pricePkr: 6000, features: "Unlimited branches, priority support", active: "No" }
  ]);
  S("subscriptions", [
    { id: 1, createdAt: "2025-01-10T09:00:00Z", tenantId: 1, plan: "Standard", startDate: "2025-01-01", endDate: "2025-01-31", status: "Active" },
    { id: 2, createdAt: "2025-01-10T09:00:00Z", tenantId: 2, plan: "Starter", startDate: "2025-01-01", endDate: "2025-01-31", status: "Active" }
  ]);
  S("subPayments", [
    { id: 1, createdAt: "2025-01-01T09:00:00Z", subscriptionId: 1, amount: 6000, method: "Bank transfer", payDate: "2025-01-01", status: "Completed" },
    { id: 2, createdAt: "2025-01-01T09:00:00Z", subscriptionId: 2, amount: 6000, method: "Card", payDate: "2025-01-01", status: "Completed" }
  ]);

  localStorage.setItem("hms.seeded.v1", "1");
}
seedAll(false);
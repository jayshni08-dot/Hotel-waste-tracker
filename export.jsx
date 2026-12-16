import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";


// ==============================
// 📄 PDF EXPORT (SAFE + CLEAN)
// ==============================
export const exportPDF = (wasteData = []) => {
  const doc = new jsPDF();

  // 🏷️ HEADER
  doc.setFontSize(18);
  doc.text("🍽 Hotel Waste Report", 14, 15);

  doc.setFontSize(11);
  doc.text(`Generated: ${new Date().toLocaleDateString()}`, 14, 23);

  // 📊 EMPTY CHECK FIRST
  if (!wasteData || wasteData.length === 0) {
    doc.setFontSize(12);
    doc.text("No data available", 14, 40);
    doc.save("waste-report.pdf");
    return;
  }

  // 📊 TOTAL CALCULATIONS
  const totalWaste = wasteData.reduce(
    (sum, item) => sum + Number(item.wasteKg || 0),
    0
  );

  const totalEntries = wasteData.length;

  const highestWaste = wasteData.length
    ? wasteData.reduce((max, item) =>
        Number(item.wasteKg || 0) > Number(max.wasteKg || 0)
          ? item
          : max
      )
    : null;

  // 📌 SUMMARY SECTION
  doc.setFontSize(12);
  doc.text(`Total Entries: ${totalEntries}`, 14, 35);
  doc.text(`Total Waste: ${totalWaste} KG`, 14, 42);
  doc.text(
    `Highest Waste Food: ${highestWaste?.foodName || "N/A"}`,
    14,
    49
  );

  // 📋 TABLE DATA
  const tableData = wasteData.map((item) => [
    item.foodName || "N/A",
    item.wasteKg || 0,
    item.reason || "N/A",
    item.date ? new Date(item.date).toLocaleDateString() : "N/A",
  ]);

  // 📊 TABLE
  autoTable(doc, {
    startY: 60,
    head: [["Food Name", "Waste KG", "Reason", "Date"]],
    body: tableData,
    theme: "grid",
    styles: {
      fontSize: 10,
      cellPadding: 3,
    },
    headStyles: {
      fillColor: [34, 197, 94],
    },
  });

  // 💾 SAVE PDF
  doc.save("Hotel_Waste_Report.pdf");
};


// ==============================
// 📊 EXCEL EXPORT (CLEAN FORMAT)
// ==============================
export const exportExcel = (wasteData = []) => {
  const formattedData = wasteData.map((item) => ({
    "Food Name": item.foodName || "N/A",
    "Waste KG": item.wasteKg || 0,
    "Reason": item.reason || "N/A",
    "Date": item.date
      ? new Date(item.date).toLocaleDateString()
      : "N/A",
  }));

  const worksheet = XLSX.utils.json_to_sheet(formattedData);

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Waste Report");

  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });

  const data = new Blob([excelBuffer], {
    type: "application/octet-stream",
  });

  saveAs(data, "Hotel_Waste_Report.xlsx");
};
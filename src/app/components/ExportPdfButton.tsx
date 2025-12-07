import React from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function ExportPdfButton({
  targetId = "plan-content",
}: {
  targetId?: string;
}) {
  const exportPdf = async () => {
    const el = document.getElementById(targetId);
    if (!el) return alert("No content to export");
    const canvas = await html2canvas(el, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("fitness-plan.pdf");
  };

  return (
    <button className="px-3 py-1 border rounded" onClick={exportPdf}>
      Export PDF
    </button>
  );
}

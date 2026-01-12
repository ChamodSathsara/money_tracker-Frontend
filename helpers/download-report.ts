// helpers/download-report.ts
import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"

export function downloadReport({
  transactions,
  totals,
  topExpenses,
}: any) {
  const doc = new jsPDF()

  doc.setFontSize(18)
  doc.text("Monthly Money Report", 14, 20)

  doc.setFontSize(12)
  doc.text(`Income: ${totals.income}`, 14, 35)
  doc.text(`Expenses: ${totals.expenses}`, 14, 42)
  doc.text(`Balance: ${totals.balance}`, 14, 49)

  autoTable(doc, {
    startY: 60,
    head: [["Date", "Type", "Category", "Amount"]],
    body: transactions.map((t: any) => [
      t.date,
      t.type,
      t.category,
      t.amount,
    ]),
  })

  autoTable(doc, {
    startY: doc.lastAutoTable.finalY + 10,
    head: [["Top Expense Category", "Amount"]],
    body: topExpenses.map((e: any) => [e.category, e.amount]),
  })

  doc.save("monthly-report.pdf")
}

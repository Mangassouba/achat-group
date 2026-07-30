import { jsPDF } from "jspdf";
import { formatPrice } from "./currency.js";

export function downloadOrderReceipt(order) {
  const doc = new jsPDF();
  const marginX = 15;
  let y = 20;

  doc.setFontSize(18);
  doc.text("Achat Group", marginX, y);
  doc.setFontSize(11);
  doc.text("Reçu de commande", marginX, (y += 8));

  doc.setDrawColor(200);
  doc.line(marginX, (y += 4), 195, y);

  doc.setFontSize(10);
  y += 8;
  doc.text(`Commande : ${order.orderNumber}`, marginX, y);
  doc.text(`Date : ${new Date(order.createdAt).toLocaleString("fr-FR")}`, 120, y);

  y += 6;
  doc.text(`Client : ${order.customerName}`, marginX, y);
  y += 6;
  doc.text(`Téléphone : ${order.customerPhone}`, marginX, y);
  if (order.customerEmail) {
    y += 6;
    doc.text(`Email : ${order.customerEmail}`, marginX, y);
  }
  y += 6;
  doc.text(
    order.fulfillmentMethod === "PICKUP" ? "Mode de réception : Retrait sur place" : `Adresse de livraison : ${order.deliveryAddress}`,
    marginX,
    y
  );

  y += 10;
  doc.setFontSize(11);
  doc.text("Articles", marginX, y);
  y += 4;
  doc.line(marginX, y, 195, y);

  doc.setFontSize(10);
  y += 7;
  doc.text("Produit", marginX, y);
  doc.text("Qté", 130, y);
  doc.text("Prix unit.", 150, y);
  doc.text("Total", 178, y);
  y += 2;
  doc.line(marginX, y, 195, y);

  order.items?.forEach((item) => {
    y += 8;
    if (y > 270) {
      doc.addPage();
      y = 20;
    }
    doc.text(item.productName, marginX, y, { maxWidth: 105 });
    doc.text(String(item.quantity), 130, y);
    doc.text(formatPrice(item.unitPrice), 150, y);
    doc.text(formatPrice(item.lineTotal), 178, y);
  });

  y += 6;
  doc.line(marginX, y, 195, y);
  y += 10;
  doc.setFontSize(13);
  doc.text(`Total : ${formatPrice(order.total)}`, 150, y);

  y += 14;
  doc.setFontSize(9);
  doc.setTextColor(120);
  doc.text("Merci pour votre commande sur Achat Group.", marginX, y);

  doc.save(`recu-${order.orderNumber}.pdf`);
}

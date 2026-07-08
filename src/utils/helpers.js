import jsPDF from 'jspdf';

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
  }).format(amount);
};

export const calculateTax = (subtotal, ratePercent = 5) => {
  return parseFloat(((subtotal * ratePercent) / 100).toFixed(2));
};

export const generateOrderId = () => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const randomStr = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `QB-${timestamp}-${randomStr}`;
};

export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

export const downloadInvoice = (order) => {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text('QuickBite Invoice', 40, 56);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Order ID: ${order?.id || 'QB-000'}`, 40, 82);
  doc.text(`Customer: ${order?.customer || 'Guest'}`, 40, 100);
  doc.text(`Payment: ${order?.paymentMethod || 'COD'}`, 40, 118);
  doc.text(`Status: ${order?.status || 'Placed'}`, 40, 136);
  doc.text(`Delivery: ${order?.address?.line1 || 'Address pending'}`, 40, 154);

  let y = 188;
  doc.setFont('helvetica', 'bold');
  doc.text('Item', 40, y);
  doc.text('Qty', 260, y);
  doc.text('Amount', 360, y);
  doc.setFont('helvetica', 'normal');
  y += 18;
  (order?.items || []).forEach((item) => {
    doc.text(item.name, 40, y);
    doc.text(String(item.quantity), 260, y);
    doc.text(formatCurrency(item.discountPrice * item.quantity), 360, y);
    y += 18;
  });
  y += 12;
  doc.setFont('helvetica', 'bold');
  doc.text(`Grand Total: ${formatCurrency(order?.total || 0)}`, 40, y);
  doc.save(`${order?.id || 'quickbite-invoice'}.pdf`);
};

import React, { useState } from "react";

const generateTransactionCode = () => "TX" + Math.floor(100000 + Math.random() * 900000);

const initialTransactions = Array.from({ length: 100 }, (_, i) => ({
  id: generateTransactionCode(),
  date: new Date(Date.now() - i * 86400000).toLocaleDateString(),
  amount: 3000,
  to: `Cuenta ${i + 1}`,
}));

export default function IQBankDashboard() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [balance, setBalance] = useState(3000 * 100);
  const [amount, setAmount] = useState(0);
  const [recipient, setRecipient] = useState("");

  const handleTransfer = () => {
    const parsed = parseFloat(amount);
    if (!recipient || parsed <= 0 || parsed > balance) return alert("Datos inválidos o saldo insuficiente");

    const newTransaction = {
      id: generateTransactionCode(),
      date: new Date().toLocaleDateString(),
      amount: parsed,
      to: recipient,
    };
    setTransactions([newTransaction, ...transactions]);
    setBalance(balance - parsed);
    setAmount(0);
    setRecipient("");
  };

  const printTransactions = () => {
    const printWindow = window.open("", "", "width=800,height=600");
    const html = `
      <html>
        <head>
          <style>
            body {
              background: linear-gradient(135deg, #556B2F, #6B8E23);
              font-family: Arial;
              color: white;
              position: relative;
            }
            .watermark {
              position: absolute;
              top: 0;
              left: 0;
              width: 100%;
              height: 100%;
              background-image: repeating-linear-gradient(
                45deg,
                rgba(255,255,255,0.05),
                rgba(255,255,255,0.05) 20px,
                transparent 20px,
                transparent 40px
              );
              content: "IQBANK";
              font-size: 5em;
              color: rgba(255,255,255,0.1);
              display: flex;
              justify-content: center;
              align-items: center;
              z-index: -1;
            }
            table {
              width: 100%;
              border-collapse: collapse;
            }
            th, td {
              border: 1px solid white;
              padding: 8px;
              text-align: center;
            }
            .footer-note {
              margin-top: 20px;
              font-size: 0.8rem;
            }
          </style>
        </head>
        <body>
          <div class="watermark"></div>
          <h1>Historial de Transferencias - IQBANK</h1>
          <table>
            <thead>
              <tr><th>Código</th><th>Fecha</th><th>Monto</th><th>Destino</th></tr>
            </thead>
            <tbody>
              ${transactions.map(t => `<tr><td>${t.id}</td><td>${t.date}</td><td>$${t.amount}</td><td>${t.to}</td></tr>`).join("")}
            </tbody>
          </table>
          <div class="footer-note">NOTA: AL SER UNA TRANSFERENCIA INTERNACIONAL, SU DINERO ESTARÁ DISPONIBLE EN 24 HORAS.</div>
        </body>
      </html>
    `;
    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Banco E EC</h1>
      <div className="bg-white rounded-2xl shadow p-4 space-y-2">
        <p className="text-xl">Saldo actual: <span className="font-semibold text-green-600">${balance.toFixed(2)}</span></p>
        <div className="flex flex-col sm:flex-row gap-2">
          <input type="number" className="border p-2 rounded w-full" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Monto a transferir" />
          <input type="text" className="border p-2 rounded w-full" value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="Cuenta destino" />
          <button className="bg-blue-600 text-white px-4 py-2 rounded" onClick={handleTransfer}>Transferir</button>
          <button className="border border-gray-400 text-gray-700 px-4 py-2 rounded" onClick={printTransactions}>Imprimir</button>
        </div>
      </div>

      <div className="overflow-auto rounded-xl shadow">
        <table className="min-w-full divide-y divide-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Código</th>
              <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Fecha</th>
              <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Monto</th>
              <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Destino</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {transactions.map((t) => (
              <tr key={t.id}>
                <td className="px-4 py-2 whitespace-nowrap">{t.id}</td>
                <td className="px-4 py-2 whitespace-nowrap">{t.date}</td>
                <td className="px-4 py-2 whitespace-nowrap">${t.amount}</td>
                <td className="px-4 py-2 whitespace-nowrap">{t.to}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

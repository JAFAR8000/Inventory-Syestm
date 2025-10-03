import React from "react";
import { formatDate } from "../../utils/formatDate";

interface TransactionTableProps {
  transactions: any[];
}

const TransactionTable: React.FC<TransactionTableProps> = ({
  transactions,
}) => {
  return (
    <table className="w-full mt-5 rounded-xl overflow-hidden">
      <thead>
        <tr className="bg-gray-200 sm:text-sm text-xs">
          <th className="py-2">
            <span className="hidden sm:inline-block">Transaction ID</span>
            <span className="sm:hidden inline-block"> ID</span>
          </th>
          <th className="py-2">Method</th>
          <th className="py-2">Date & Time</th>
          <th className="py-2">Total</th>
          <th className="py-2">Profit </th>
        </tr>
      </thead>
      <tbody className="w-full sm:text-sm text-xs text-center">
        {transactions.map((transaction, index) => (
          <tr
            className="sm:text-sm text-xs text-slate-900 bg-gray-50 text-center border-b border-slate-200"
            key={index}
          >
            <td className="py-3">
              <span className="hidden sm:inline-block">{transaction.id}</span>
              <span className="sm:hidden inline-block">
                {transaction.id.slice(0, 4)}...
              </span>
            </td>
            <td className="py-2 w-1/5 sm:w-auto ">
              {transaction?.paymentMethod?.method
                ? transaction?.paymentMethod?.method
                : ""}
            </td>
            <td className="py-3">{formatDate(transaction.timestamp)}</td>
            <td className="py-3">${transaction.totalPrice}</td>
            <td className="py-3">${transaction.profite}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TransactionTable;

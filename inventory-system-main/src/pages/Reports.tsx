import React, { useEffect, useState } from "react";
import Heading from "../components/Heading";
import { GrDocumentPerformance } from "react-icons/gr";
import { TbAlarmAverage, TbTransactionDollar } from "react-icons/tb";
import { getProducts } from "../firebase/db";
import { useApp } from "../context/AppContext";

const Reports: React.FC = () => {
  const [transaction, setTransaction] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useApp();
  const [days, setDays] = useState<any>("all");
  const filterTrasactionByDays = () => {
    if (days === "all") {
      setTransaction(transaction);
      return;
    }
    const currentTime = Date.now();
    const pastTime = currentTime - days * 24 * 60 * 60 * 1000;
    setTransaction((prev) => prev.filter((val) => val.timestamp >= pastTime));
    return;
  };
  useEffect(() => {
    async function getAllTransaction() {
      setIsLoading(true);
      const data = await getProducts("transactions", user.uid);
      setTransaction(data);
      setIsLoading(false);
    }
    filterTrasactionByDays();
    getAllTransaction();
  }, [user.uid, days]);
  if (isLoading) return <h1>Loading...</h1>;
  const totalRevenue = transaction?.reduce(
    (sum: number, trans: { totalPrice: number }) => sum + trans.totalPrice,
    0
  );
  const totalprofit = transaction?.reduce(
    (sum: number, trans: { profite: number }) => sum + trans.profite,
    0
  );
  const numberOfTransactions = transaction?.length;

  return (
    <section className="py-5 px-3">
      <div className="flex gap-3 flex-col sm:flex-row items-center">
        <Heading text="Sales Reports" className="mr-auto sm:mr-0" />
        <select
          name=""
          id=""
          className="shadow rounded p-1 border border-slate-300 text-sm ml-auto sm:ml-0 outline-none"
          value={days}
          onChange={(e) => setDays(e.target.value)}
        >
          <option value="all">All</option>
          <option value="30">30 days</option>
          <option value="15">15 days</option>
          <option value="7">7 days</option>
        </select>
        {/* <span className="inline-block shadow ml-auto sm:ml-0 bg-color-gradiant rounded-md text-white p-1">
          <RiFilterLine size={20} />
        </span> */}
      </div>
      <div className="mt-5 grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1  gap-2">
        <div className="p-7  bg-[#d4edda] rounded-lg text-[#155724] border border-[#c3e6cb] relative">
          <h2 className="text-base font-bold">Total Sales</h2>
          <h1 className="text-4xl font-bold mt-3 ">${totalRevenue} </h1>
          <GrDocumentPerformance
            size={100}
            className="absolute bottom-1 right-1 opacity-55"
          />
        </div>
        {/* tow */}
        <div className="p-7  bg-[#d1ecf1] rounded-lg text-[#0c5460] border border-[#bee5eb] relative">
          <h2 className="text-base font-bold">Number of Transactions</h2>
          <h1 className="text-4xl font-bold mt-3 ">{numberOfTransactions} </h1>
          <TbTransactionDollar
            size={100}
            className="absolute bottom-1 right-1 opacity-55"
          />
        </div>
        {/* third */}
        <div className="p-7  bg-[#fff3cd] rounded-lg text-[#856404] border border-[#ffeeba] relative">
          <h2 className="text-base font-bold ">Total Profit</h2>
          <h1 className="text-4xl font-bold mt-3 ">${totalprofit}</h1>
          <TbAlarmAverage
            size={100}
            className="absolute bottom-1 right-1 opacity-55"
          />
        </div>
      </div>
      {/* <Heading text="Detailed Sales Table" className="mt-5" /> */}
      {/* <table className="w-full mt-3 text-sm rounded-xl overflow-hidden">
        <thead className="bg-gray-300 text-slate-900">
          <tr>
            <th className="py-2">Transaction ID</th>
            <th className="py-2">Date & Time</th>
            <th className="py-2">Customer</th>
            <th className="py-2">Amount </th>
          </tr>
        </thead>
        <tbody className="w-full text-center bg-gray-50">
          {[1, 2, 3, 4, 2].map((value) => (
            <tr key={value} className="border-b border-b-gray-300">
              <td className="py-2">TXN123</td>
              <td className="py-2">01 Jan 2025, 10AM</td>
              <td className="py-2">John Doe</td>
              <td className="py-2">$250</td>
            </tr>
          ))}
        </tbody>
      </table> */}
    </section>
  );
};

export default Reports;

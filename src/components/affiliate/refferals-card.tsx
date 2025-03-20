// import { Download } from "lucide-react";

// function Referrals() {
//     const referralCode = "REF123456";
    
//     return (
//       <div className="space-y-6">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm"
//         >
//           <div className="flex items-center justify-between mb-6">
//             <h2 className="text-lg font-semibold dark:text-white">Your Referral Link</h2>
//             <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
//               <Share2 className="h-4 w-4" />
//               Share
//             </button>
//           </div>
//           <div className="flex items-center gap-4 bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
//             <code className="flex-1 font-mono dark:text-white">{`https://example.com/ref/${referralCode}`}</code>
//             <button className="text-indigo-600 dark:text-indigo-400 font-medium">Copy</button>
//           </div>
//         </motion.div>
  
//         <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
//           <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
//             <h2 className="text-lg font-semibold dark:text-white">Referral History</h2>
//             <div className="flex flex-wrap items-center gap-3">
//               <SearchBar />
//               <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-white">
//                 <Filter className="h-4 w-4" />
//                 Filter
//               </button>
//               <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-white">
//                 <Download className="h-4 w-4" />
//                 Export
//               </button>
//             </div>
//           </div>
          
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="border-b border-gray-200 dark:border-gray-700">
//                   <th className="text-left py-3 px-4 dark:text-gray-400">User</th>
//                   <th className="text-left py-3 px-4 dark:text-gray-400">Date</th>
//                   <th className="text-left py-3 px-4 dark:text-gray-400">Status</th>
//                   <th className="text-right py-3 px-4 dark:text-gray-400">Commission</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr className="border-b border-gray-100 dark:border-gray-700">
//                   <td className="py-3 px-4 dark:text-white">John Doe</td>
//                   <td className="py-3 px-4 dark:text-gray-300">Mar 15, 2024</td>
//                   <td className="py-3 px-4">
//                     <span className="bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-400 px-2 py-1 rounded-full text-sm">
//                       Completed
//                     </span>
//                   </td>
//                   <td className="py-3 px-4 text-right dark:text-white">$50.00</td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     );
//   }
  
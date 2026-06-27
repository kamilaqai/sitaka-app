import { ReactNode } from "react";

interface CardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  alert?: boolean;
}

export default function Card({ title, value, icon, alert }: CardProps) {
  return (
    <div className={`p-6 rounded-xl border bg-white shadow-sm flex items-center space-x-4 ${alert ? 'border-red-500 bg-red-50' : 'border-gray-100'}`}>
      <div className={`p-3 rounded-full ${alert ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <h3 className={`text-2xl font-bold ${alert ? 'text-red-700' : 'text-gray-800'}`}>{value}</h3>
      </div>
    </div>
  );
} 
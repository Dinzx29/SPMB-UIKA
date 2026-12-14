// src/components/common/Breadcrumb.jsx

import { Link } from "react-router-dom";

export default function Breadcrumb({ items }) {
  return (
    <div className="bg-coklat-900 rounded-lg max-w-7xl mx-auto px-2 py-2 text-sm">
      <div className=" rounded-lg px-5 py-3">
        <div className="flex items-center gap-2 text-sm">
          {items.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              {item.active ? (
                <span className="text-white font-medium">{item.label}</span>
              ) : (
                <Link 
                  to={item.href} 
                  className="text-white hover:underline"
                >
                  {item.label}
                </Link>
              )}
              {index < items.length - 1 && (
                <span className="text-gray-400">›</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
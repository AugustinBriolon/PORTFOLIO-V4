import React from 'react';

export default function Container({
  children,
  title,
  number,
  className,
}: {
  children: React.ReactNode;
  title: string;
  number?: number;
  className?: string;
}) {
  return (
    <div className={`text-default grid-cols-section col-start-2 grid w-full ${className}`}>
      <div className="pl-x-default col-start-2 flex flex-col pr-1">
        <h2 className="text-default mb-2 font-sans font-medium text-gray-500">
          {title}
          {number && <sup className="ml-1">{number}</sup>}
        </h2>
        {children}
      </div>
    </div>
  );
}

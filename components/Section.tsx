import React from 'react';

export default function Section({
  children,
  title,
  className,
}: {
  children: React.ReactNode;
  title: string;
  className?: string;
}) {
  return (
    <div className={`px-x-double-default col-start-2 ml-45 flex flex-col ${className}`}>
      <h2 className="mb-2 font-sans font-medium text-gray-500">{title}</h2>
      {children}
    </div>
  );
}

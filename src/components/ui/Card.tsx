import React from 'react';
interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}
export function Card({
  children,
  className = '',
  onClick,
  hoverable = false
}: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`
        bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden
        ${hoverable || onClick ? 'cursor-pointer hover:shadow-md hover:border-blue-200 transition-all duration-200' : ''}
        ${className}
      `}>

      {children}
    </div>);

}
export function CardHeader({
  children,
  className = ''



}: {children: React.ReactNode;className?: string;}) {
  return (
    <div className={`p-6 border-b border-slate-100 ${className}`}>
      {children}
    </div>);

}
export function CardBody({
  children,
  className = ''



}: {children: React.ReactNode;className?: string;}) {
  return <div className={`p-6 ${className}`}>{children}</div>;
}
export function CardFooter({
  children,
  className = ''



}: {children: React.ReactNode;className?: string;}) {
  return (
    <div className={`p-6 bg-slate-50 border-t border-slate-100 ${className}`}>
      {children}
    </div>);

}
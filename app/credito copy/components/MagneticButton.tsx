 'use client';
 
 import Link from 'next/link';
 import { useRef } from 'react';
 
 type MagneticButtonProps = {
   href?: string;
   className?: string;
   children: React.ReactNode;
 };
 
 export default function MagneticButton({ href, className, children }: MagneticButtonProps) {
   const ref = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);
 
   function handleMove(e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) {
     const node = ref.current;
     if (!node) return;
     const rect = node.getBoundingClientRect();
     const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
     const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
     node.style.transform = `translate(${x}px, ${y}px)`;
   }
 
   function handleLeave() {
     const node = ref.current;
     if (!node) return;
     node.style.transform = 'translate(0, 0)';
   }
 
   const commonProps = {
     ref,
     className,
     onMouseMove: handleMove,
     onMouseLeave: handleLeave,
   } as const;
 
   if (href) {
     return (
       <Link href={href} {...(commonProps as any)}>
         {children}
       </Link>
     );
   }
 
   return (
     <button type="button" {...(commonProps as any)}>
       {children}
     </button>
   );
 }
 

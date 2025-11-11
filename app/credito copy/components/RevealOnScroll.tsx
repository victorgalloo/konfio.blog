 'use client';
 
 import { useEffect, useRef, type PropsWithChildren } from 'react';
 
 type RevealOnScrollProps = PropsWithChildren<{
   className?: string;
   rootMargin?: string;
 }>;
 
 export default function RevealOnScroll({ children, className, rootMargin = '0px 0px -10% 0px' }: RevealOnScrollProps) {
   const ref = useRef<HTMLDivElement | null>(null);
 
   useEffect(() => {
     const node = ref.current;
     if (!node) return;
 
     const observer = new IntersectionObserver(
       (entries) => {
         entries.forEach((entry) => {
           if (entry.isIntersecting) {
             node.classList.remove('opacity-0', 'translate-y-3');
             node.classList.add('motion-safe:animate-fade-in-up');
             observer.unobserve(node);
           }
         });
       },
       { root: null, rootMargin, threshold: 0.1 }
     );
 
     node.classList.add('opacity-0', 'translate-y-3', 'transition');
     observer.observe(node);
     return () => observer.disconnect();
   }, [rootMargin]);
 
   return (
     <div ref={ref} className={className}>
       {children}
     </div>
   );
 }
 

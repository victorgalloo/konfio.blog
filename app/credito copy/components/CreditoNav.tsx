'use client';

import { useEffect, useState } from 'react';

export function CreditoNav() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY || 0;
      setScrolled(y > 8);
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      const current = total > 0 ? y / total : 0;
      setProgress(current);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`transition-all sticky top-0 left-0 z-[100] backdrop-blur-md ${scrolled ? 'bg-white/90 shadow-2xl' : 'bg-[rgba(255,255,255,0.7)]'}`}>
      <div className="absolute top-0 left-0 right-0 h-[2px]">
        <div
          className="h-full origin-left scale-x-0 bg-gradient-to-r from-blue-600 to-sky-400"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
      <div className="px-4 lg-up:px-10  py-4 flex justify-between items-center lg-up:max-w-[1536px] md-down:container mx-auto h-16">
        <div className="flex items-center justify-start">
          <div data-track="true">
            <a aria-label="Volver al sitio principal de Konfío" href="/">
              <svg className="w-32" fill="none" height="100%" viewBox="0 0 124 31" width="100%" xmlns="http://www.w3.org/2000/svg">
                <path className="fill-current transition-all ease-in duration-100 text-neutral-black" d="M24.0107 19.7946C24.0107 13.6646 28.8344 8.94141 34.8639 8.94141C40.8935 8.94141 45.7171 13.6646 45.7171 19.7946C45.7171 25.9247 40.8935 30.6478 34.8639 30.6478C28.8344 30.6478 24.0107 25.9247 24.0107 19.7946ZM40.391 19.7946C40.391 16.4784 37.9792 14.167 34.7635 14.167C31.6482 14.167 29.2364 16.4784 29.2364 19.7946C29.2364 23.1109 31.6482 25.4222 34.7635 25.4222C37.9792 25.4222 40.391 23.1109 40.391 19.7946Z" />
                <path className="fill-current transition-all ease-in duration-100 text-neutral-black" d="M68.1267 17.3828V29.9444H62.8006V18.0862C62.8006 15.2724 61.0922 13.8655 58.7809 13.8655C56.1681 13.8655 54.2587 15.3729 54.2587 18.9907V30.0449H48.9326V9.54436H54.2587V11.8557C55.4646 10.0468 57.575 8.94141 60.3888 8.94141C64.71 8.94141 68.1267 11.9562 68.1267 17.3828Z" />
                <path className="fill-current transition-all ease-in duration-100 text-neutral-black" d="M79.382 9.34373V9.54472H83.7032V14.6698H79.382V30.0452H74.0559V14.5693H71.1416V9.54472H74.0559V9.34373C74.0559 3.71615 77.1712 0.39989 83.7032 0.801861V5.92698C80.9899 5.62551 79.382 6.52994 79.382 9.34373Z" />
                <path className="fill-current transition-all ease-in duration-100 text-neutral-black" d="M92.6464 9.54443H87.3203V30.0449H92.6464V9.54443Z" />
                <path className="fill-current transition-all ease-in duration-100 text-neutral-black" d="M92.4454 7.23326L95.1587 1.3042H89.0287L87.3203 7.23326H92.4454Z" />
                <path className="fill-current transition-all ease-in duration-100 text-neutral-black" d="M96.3652 19.7946C96.3652 13.6646 101.189 8.94141 107.218 8.94141C113.248 8.94141 118.072 13.6646 118.072 19.7946C118.072 25.9247 113.248 30.6478 107.218 30.6478C101.189 30.5473 96.3652 25.9247 96.3652 19.7946ZM112.746 19.7946C112.746 16.4784 110.334 14.167 107.118 14.167C104.003 14.167 101.591 16.4784 101.591 19.7946C101.591 23.1109 104.003 25.4222 107.118 25.4222C110.334 25.4222 112.746 23.1109 112.746 19.7946Z" />
                <path className="fill-current transition-all ease-in duration-100 text-neutral-black" d="M6.02221 0.701172H0.495117V29.9445H6.02221V0.701172Z" />
                <path className="fill-current transition-all ease-in duration-100 text-neutral-black" d="M22.302 0.701172C22.0005 4.11792 21.2971 6.83122 20.0912 9.04206C18.8852 11.2529 17.1769 12.9613 14.8655 14.3682C14.4636 14.6696 14.1621 14.8706 14.1621 15.1721C14.1621 15.3731 14.3631 15.5741 14.8655 15.8756C17.0764 17.182 18.8852 18.8903 20.1916 21.1012C21.498 23.2115 22.4025 26.2263 22.9049 30.045H16.8754C16.7749 27.0302 16.1719 24.7189 15.167 23.0105C14.1621 21.4026 12.5542 19.9958 10.4439 18.8903C8.73549 17.9859 7.83105 16.8805 7.83105 15.5741C7.83105 14.2677 8.635 12.9613 10.3434 11.6549C12.5542 9.94649 14.1621 8.33861 14.966 6.83122C15.77 5.32383 16.2724 3.41447 16.2724 0.801664H22.302V0.701172Z" />
                <path className="fill-current transition-all ease-in duration-100 text-primary" d="M116.162 4.319C116.162 2.40964 117.669 0.801758 119.679 0.801758C121.589 0.801758 123.197 2.30915 123.197 4.319C123.197 6.32885 121.689 7.83624 119.679 7.83624C117.77 7.83624 116.162 6.32885 116.162 4.319Z" />
              </svg>
            </a>
          </div>
          <ul className="flex flex-row gap-9 ml-12 custom-md-down:hidden">
            <li>
              <button className="flex justify-start items-center group text-ne-dark-weak me-co-button1 hover:text-primary ">
                <span className="mr-2.5">Productos</span>
                <svg width="12" height="12" fill="none" xmlns="http://www.w3.org/2000/svg" color="#732ed5">
                  <path d="M10.5 3.81 6.199 8.113a.3.3 0 0 1-.426 0L1.472 3.81" stroke="#732ed5" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </button>
            </li>
            <li>
              <a className="flex justify-start items-center group text-ne-dark-weak hover:text-primary me-co-button1" href="/credito/simulador/">Simulador de crédito</a>
            </li>
            <li>
              <button className="flex justify-start items-center group text-ne-dark-weak me-co-button1 hover:text-primary ">
                <span className="mr-2.5">Industrias</span>
                <svg width="12" height="12" fill="none" xmlns="http://www.w3.org/2000/svg" color="#732ed5">
                  <path d="M10.5 3.81 6.199 8.113a.3.3 0 0 1-.426 0L1.472 3.81" stroke="#732ed5" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </button>
            </li>
            <li>
              <a className="flex justify-start items-center group text-ne-dark-weak hover:text-primary me-co-button1" href="https://konfio.mx/blog/" target="_blank" rel="nofollow noopener noreferrer">Blog</a>
            </li>
            <li>
              <button className="flex justify-start items-center group text-ne-dark-weak me-co-button1 hover:text-primary ">
                <span className="mr-2.5">Sobre Konfío</span>
                <svg width="12" height="12" fill="none" xmlns="http://www.w3.org/2000/svg" color="#732ed5">
                  <path d="M10.5 3.81 6.199 8.113a.3.3 0 0 1-.426 0L1.472 3.81" stroke="#732ed5" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </button>
            </li>
          </ul>
        </div>
        <div className="flex items-center justify-end">
          <a className="text-primary underline font-semibold" href="/mi/login">Ingresar</a>
          <a className="ml-4 hidden md-down:hidden custom-md-down:hidden" href="/mi/registro/tipo-cuenta?producto=credito">Contratar crédito</a>
          <button aria-label="Mostrar menu" className="w-6 ml-4 block custom-lg-up:hidden" id="navbarMenu">
            <div className="w-full bg-primary h-[2.5px] mb-[5px] origin-top-left rounded "></div>
            <div className="w-full bg-primary h-[2.5px] mb-[5px] rounded "></div>
            <div className="w-full bg-primary h-[2.5px] origin-bottom-left rounded "></div>
          </button>
        </div>
      </div>
    </nav>
  );
}



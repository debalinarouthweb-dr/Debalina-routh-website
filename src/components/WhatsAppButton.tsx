'use client';

import { PRACTICE_INFO } from '../data/practiceData';

export function WhatsAppButton() {
  return (
    <a
      href={PRACTICE_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      title="Chat on WhatsApp"
      aria-label={`Message ${PRACTICE_INFO.doctorName}'s office on WhatsApp`}
      className="fixed right-4 bottom-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#20934F] text-white shadow-[0_8px_24px_rgba(23,28,26,0.18)] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#197B41] active:translate-y-0 sm:right-6 sm:bottom-6 sm:h-14 sm:w-14"
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 32 32"
        fill="currentColor"
        aria-hidden="true"
        className="h-6 w-6 sm:h-[26px] sm:w-[26px]"
      >
        <path d="M16.004 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.59 4.458 1.712 6.398L3.1 29.02l6.794-1.782A12.74 12.74 0 0 0 16.004 28.8c7.058 0 12.8-5.742 12.8-12.8s-5.742-12.8-12.8-12.8Zm0 23.442c-1.996 0-3.954-.536-5.662-1.55l-.406-.242-4.032 1.058 1.076-3.93-.264-.42a10.578 10.578 0 0 1-1.63-5.558c0-5.864 4.772-10.636 10.638-10.636 2.842 0 5.512 1.108 7.52 3.116a10.57 10.57 0 0 1 3.116 7.52c0 5.864-4.772 10.642-10.356 10.642Zm5.834-7.964c-.32-.16-1.89-.932-2.184-1.038-.292-.106-.506-.16-.718.16-.214.32-.824 1.038-1.01 1.252-.186.212-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.586-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.492.14-.652.144-.144.32-.372.48-.56.16-.186.212-.32.32-.532.106-.214.054-.4-.026-.56-.08-.16-.718-1.732-.984-2.37-.26-.622-.524-.538-.718-.548-.186-.01-.4-.012-.612-.012a1.174 1.174 0 0 0-.852.4c-.292.32-1.118 1.092-1.118 2.662s1.144 3.088 1.304 3.3c.16.214 2.252 3.438 5.456 4.82.762.33 1.358.526 1.822.674.766.244 1.462.21 2.012.126.614-.092 1.89-.772 2.156-1.518.266-.746.266-1.386.186-1.518-.08-.134-.292-.214-.612-.374Z" />
      </svg>
    </a>
  );
}

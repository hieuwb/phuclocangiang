'use client';

import React from 'react';
import Link from 'next/link';
import { NextStudio } from 'next-sanity/studio';
import config from '../../../../sanity.config';

interface StudioClientProps {
  isConfigured: boolean;
}

export function StudioClient({ isConfigured }: StudioClientProps) {
  if (!isConfigured) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAF7] px-4 py-12 text-[#14261B]">
        <div className="w-full max-w-xl rounded-2xl border border-[#E2EAE3] bg-[#FFFFFF] p-7 shadow-sm sm:p-9">
          <div className="inline-flex items-center rounded-full border border-[#C9A24B]/50 bg-[#F8FAF7] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1B4D2E]">
            Sanity CMS Setup
          </div>

          <h1 className="mt-4 text-2xl font-extrabold text-[#1B4D2E]">
            Chưa cấu hình Sanity Project ID
          </h1>

          <p className="mt-2.5 text-sm leading-relaxed text-[#485C50]">
            Để kích hoạt Sanity Studio tại <code className="rounded bg-[#F8FAF7] px-1.5 py-0.5 font-semibold text-[#1B4D2E]">/studio</code>, hãy tạo file{' '}
            <code className="rounded bg-[#F8FAF7] px-1.5 py-0.5 font-semibold text-[#1B4D2E]">.env.local</code> tại thư mục gốc dự án và điền Project ID của bạn:
          </p>

          <pre className="mt-4 overflow-x-auto rounded-xl border border-[#E2EAE3] bg-[#F8FAF7] p-4 text-xs leading-relaxed text-[#14261B]">
            {`NEXT_PUBLIC_SANITY_PROJECT_ID=ma_project_id_cua_ban\nNEXT_PUBLIC_SANITY_DATASET=production\nNEXT_PUBLIC_SANITY_API_VERSION=2026-01-01`}
          </pre>

          <p className="mt-4 text-xs leading-relaxed text-[#485C50]">
            Sau khi lưu file <code className="font-semibold text-[#1B4D2E]">.env.local</code>, hãy khởi động lại lệnh{' '}
            <code className="font-semibold text-[#1B4D2E]">npm run dev</code> và tải lại trang này.
          </p>

          <div className="mt-6">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-lg bg-[#F4A922] px-5 py-2.5 text-sm font-bold text-[#1B4D2E] transition-colors hover:bg-[#DE9516]"
            >
              Quay về Trang chủ
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <NextStudio config={config} />;
}

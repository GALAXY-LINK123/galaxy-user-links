"use client";

import {
  Phone,
  MessageSquare,
  ExternalLink,
  LogIn,
  FileText,
  HelpCircle,
  Info,
  ChevronRight,
} from "lucide-react";

interface LinkItem {
  title: string;
  description: string;
  url: string;
  icon: React.ReactNode;
  badge?: string;
}

function LinkCard({ title, description, url, icon, badge }: LinkItem) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center rounded-2xl bg-white p-4 shadow-sm border border-gray-100 active:bg-gray-50 transition-colors"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 flex-shrink-0">
        {icon}
      </div>
      <div className="ml-3 flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-base font-semibold text-gray-900 leading-tight">{title}</p>
          {badge && (
            <span className="inline-block rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
              {badge}
            </span>
          )}
        </div>
        <p className="mt-0.5 text-sm text-gray-500">{description}</p>
      </div>
      <ExternalLink className="h-4 w-4 text-gray-400 flex-shrink-0 ml-2" aria-hidden="true" />
    </a>
  );
}

export default function UserPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* ヘッダー */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white shadow-md">
        <div className="mx-auto max-w-md px-4 pt-10 pb-8 text-center">
          <div className="mb-3 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20">
              <span className="text-3xl">📱</span>
            </div>
          </div>
          <h1 className="text-2xl font-bold">GALAXY通信</h1>
          <p className="mt-1 text-lg font-medium text-green-100">ユーザーサポート</p>
          <p className="mt-2 text-sm text-green-200">dmobileご利用のお客様向けリンク集</p>
        </div>
      </div>

      <div className="mx-auto max-w-md px-4 py-6 space-y-6">

        {/* お電話でのお問い合わせ */}
        <div className="rounded-2xl bg-white p-5 shadow-sm border border-gray-100">
          <div className="flex items-center mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100">
              <Phone className="h-6 w-6 text-green-600" aria-hidden="true" />
            </div>
            <div className="ml-3">
              <p className="text-xs text-gray-500 font-medium">dmobile ユーザーサポート</p>
              <p className="text-2xl font-bold text-green-700 tracking-wide">050-3310-6875</p>
            </div>
          </div>
          <div className="rounded-xl bg-green-50 px-4 py-3 mb-4">
            <p className="text-sm text-green-800 font-medium">
              📅 受付時間：平日 10:00〜17:00
            </p>
            <p className="text-xs text-green-600 mt-1">
              土日祝・年末年始はお休みです
            </p>
          </div>
          <div className="flex gap-3">
            <a
              href="tel:050-3310-6875"
              className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-green-600 py-3 text-white font-semibold text-sm active:bg-green-700 transition-colors shadow-sm"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              電話する
            </a>
            <a
              href="https://help.dmobile.jp/hc/ja/requests/new"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 rounded-xl border-2 border-green-600 py-3 text-green-600 font-semibold text-sm active:bg-green-50 transition-colors"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              メールで問い合わせ
            </a>
          </div>
        </div>

        {/* マイページ・手続き */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-green-100">
              <LogIn className="h-4 w-4 text-green-600" aria-hidden="true" />
            </div>
            <h2 className="text-base font-bold text-gray-700">マイページ・各種手続き</h2>
          </div>
          <div className="space-y-2">
            <LinkCard
              title="ユーザーマイページ"
              description="ログイン・料金確認・各種手続き"
              url="https://mypage.dmobile.jp/?act=login"
              icon={<LogIn className="h-6 w-6 text-green-600" />}
              badge="ログイン"
            />
          </div>
        </div>

        {/* サポート・よくある質問 */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100">
              <HelpCircle className="h-4 w-4 text-blue-600" aria-hidden="true" />
            </div>
            <h2 className="text-base font-bold text-gray-700">サポート・よくある質問</h2>
          </div>
          <div className="space-y-2">
            <LinkCard
              title="ユーザーサポートデスク"
              description="よくある質問・使い方・トラブル解決"
              url="https://help.dmobile.jp/hc/ja"
              icon={<FileText className="h-6 w-6 text-blue-600" />}
            />
            <LinkCard
              title="メールでのお問い合わせ"
              description="お問い合わせフォームはこちら"
              url="https://help.dmobile.jp/hc/ja/requests/new"
              icon={<MessageSquare className="h-6 w-6 text-blue-600" />}
            />
          </div>
        </div>

        {/* 重要なお知らせ */}
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4">
          <div className="flex items-start gap-3">
            <Info className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-amber-800">ご利用にあたって</p>
              <p className="mt-1 text-xs text-amber-700 leading-relaxed">
                各リンクをタップすると外部サービスに移動します。
                マイページへのログインにはご契約時のメールアドレスとパスワードが必要です。
              </p>
            </div>
          </div>
        </div>

        {/* 簡単アクセスボタン */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-100">
              <ChevronRight className="h-4 w-4 text-purple-600" aria-hidden="true" />
            </div>
            <h2 className="text-base font-bold text-gray-700">クイックアクセス</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <a
              href="https://mypage.dmobile.jp/?act=login"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center rounded-2xl bg-white border border-gray-100 shadow-sm p-4 gap-2 active:bg-gray-50 transition-colors"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100">
                <LogIn className="h-6 w-6 text-green-600" aria-hidden="true" />
              </div>
              <p className="text-sm font-semibold text-gray-800 text-center leading-tight">マイページ<br />ログイン</p>
            </a>
            <a
              href="https://help.dmobile.jp/hc/ja"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center rounded-2xl bg-white border border-gray-100 shadow-sm p-4 gap-2 active:bg-gray-50 transition-colors"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
                <HelpCircle className="h-6 w-6 text-blue-600" aria-hidden="true" />
              </div>
              <p className="text-sm font-semibold text-gray-800 text-center leading-tight">よくある<br />質問</p>
            </a>
            <a
              href="tel:050-3310-6875"
              className="flex flex-col items-center justify-center rounded-2xl bg-white border border-gray-100 shadow-sm p-4 gap-2 active:bg-gray-50 transition-colors"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100">
                <Phone className="h-6 w-6 text-green-600" aria-hidden="true" />
              </div>
              <p className="text-sm font-semibold text-gray-800 text-center leading-tight">電話で<br />問い合わせ</p>
            </a>
            <a
              href="https://help.dmobile.jp/hc/ja/requests/new"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center rounded-2xl bg-white border border-gray-100 shadow-sm p-4 gap-2 active:bg-gray-50 transition-colors"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
                <MessageSquare className="h-6 w-6 text-blue-600" aria-hidden="true" />
              </div>
              <p className="text-sm font-semibold text-gray-800 text-center leading-tight">メールで<br />問い合わせ</p>
            </a>
          </div>
        </div>

      </div>

      {/* フッター */}
      <div className="pb-10 pt-2 text-center">
        <p className="text-sm text-gray-400">GALAXY通信代理店</p>
        <p className="mt-1 text-xs text-gray-300">dmobile ユーザーサポートリンク集</p>
      </div>
    </div>
  );
}

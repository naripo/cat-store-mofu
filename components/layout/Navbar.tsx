"use client"

import { useState } from "react"
import Link from "next/link"
import {
  MagnifyingGlass,
  ShoppingBag,
  Star,
  Question,
  Info,
  ShoppingCart,
  List,
  X,
} from "@phosphor-icons/react"
import { Logo } from "@/components/common/Logo"

const NAV_ITEMS = [
  { label: "買い物", href: "/shop", Icon: ShoppingBag },
  { label: "おすすめ", href: "/recommended", Icon: Star },
  { label: "FAQ", href: "/faq", Icon: Question },
  { label: "会社情報", href: "/about", Icon: Info },
]

const BROWN = "#5D4037"
const ZEN = { fontFamily: "var(--font-zen-maru-gothic)" }

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header style={{ backgroundColor: "#FFF9F5" }} className="w-full">
      {/* Main bar */}
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-space-24 px-space-24">
        {/* Logo */}
        <Logo className="h-8 w-auto shrink-0 transition-opacity duration-200 hover:opacity-80" />

        {/* Search box — desktop only */}
        <div className="hidden flex-1 md:block">
          <label className="flex items-center gap-space-8 rounded-radius-8 border border-stone-200 bg-white px-space-12 py-space-6 transition-colors focus-within:border-stone-400">
            <MagnifyingGlass size={16} color={BROWN} weight="bold" />
            <input
              type="search"
              placeholder="キーワードで検索"
              style={{ color: BROWN, ...ZEN }}
              className="w-full bg-transparent text-sm outline-none placeholder:text-stone-500"
            />
          </label>
        </div>

        {/* Desktop nav */}
        <nav className="ml-auto hidden items-center gap-space-20 md:flex">
          {NAV_ITEMS.map(({ label, href, Icon }) => (
            <Link
              key={label}
              href={href}
              style={{ color: BROWN, ...ZEN }}
              className="flex items-center gap-space-6 text-sm font-semibold transition-opacity duration-200 hover:opacity-60"
            >
              <Icon size={16} weight="bold" />
              {label}
            </Link>
          ))}

          {/* Cart — separated */}
          <Link
            href="/cart"
            aria-label="カート"
            style={{ color: BROWN }}
            className="ml-space-8 flex items-center gap-space-6 rounded-radius-8 border border-stone-200 bg-white px-space-12 py-space-6 text-sm font-semibold transition-opacity duration-200 hover:opacity-60"
          >
            <ShoppingCart size={18} weight="bold" />
            <span style={ZEN}>カート</span>
          </Link>
        </nav>

        {/* Mobile: hamburger toggle */}
        <button
          type="button"
          aria-label={isOpen ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          style={{ color: BROWN }}
          className="ml-auto transition-opacity duration-200 hover:opacity-60 md:hidden"
        >
          {isOpen ? <X size={24} weight="bold" /> : <List size={24} weight="bold" />}
        </button>
      </div>

      {/* Mobile drawer — accordion */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
          isOpen ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div
          style={{ backgroundColor: "#FFF9F5", borderTop: "1px solid #e7e5e4" }}
          className="px-space-24 pb-space-24 pt-space-16"
        >
          {/* Search box */}
          <label className="flex items-center gap-space-8 rounded-radius-8 border border-stone-200 bg-white px-space-12 py-space-8 transition-colors focus-within:border-stone-400">
            <MagnifyingGlass size={16} color={BROWN} weight="bold" />
            <input
              type="search"
              placeholder="キーワードで検索"
              style={{ color: BROWN, ...ZEN }}
              className="w-full bg-transparent text-sm outline-none placeholder:text-stone-500"
            />
          </label>

          {/* Nav items */}
          <nav className="mt-space-16 flex flex-col gap-space-4">
            {NAV_ITEMS.map(({ label, href, Icon }) => (
              <Link
                key={label}
                href={href}
                onClick={() => setIsOpen(false)}
                style={{ color: BROWN, ...ZEN }}
                className="flex items-center gap-space-12 rounded-radius-8 px-space-12 py-space-12 text-sm font-semibold transition-colors hover:bg-stone-100"
              >
                <Icon size={18} weight="bold" />
                {label}
              </Link>
            ))}

            {/* Cart */}
            <Link
              href="/cart"
              onClick={() => setIsOpen(false)}
              style={{ color: BROWN, ...ZEN }}
              className="mt-space-8 flex items-center gap-space-12 rounded-radius-8 border border-stone-200 bg-white px-space-12 py-space-12 text-sm font-semibold transition-colors hover:bg-stone-50"
            >
              <ShoppingCart size={18} weight="bold" />
              カート
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}

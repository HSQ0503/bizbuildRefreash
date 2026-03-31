"use client";

import Button from "@/components/Button";
import Logo from "@/components/Logo";
import MainContainer from "@/components/MainContainer";
import config from "@/config/config.json";
import menu from "@/config/menu.json";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState, useTransition } from "react";

//  child navigation link interface
export interface IChildNavigationLink {
  name: string;
  url: string;
}

// navigation link interface
export interface INavigationLink {
  name: string;
  url: string;
  hasChildren?: boolean;
  children?: IChildNavigationLink[];
}

const Header = () => {
  // destructuring the main menu from menu object
  const { main }: { main: INavigationLink[] } = menu;
  const { navigation_button, settings } = config;
  // get current path
  const pathname = usePathname();
  // isOpenMenu
  const [isOpenMenu, setIsOpenMenu] = useState(false);

  const [_, startTransition] = useTransition();

  // scroll to top on route change
  useEffect(() => {
    window.scroll(0, 0);
  }, [pathname]);

  // menu change in mobile screen handler
  const handleMenuChange = () => {
    setIsOpenMenu(!isOpenMenu);
  };

  // toggle small background + blur after a little scroll
  const [isScrolled, setIsScrolled] = useState(false);
  const [isInHero, setIsInHero] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isHome = pathname === "/";
    let ticking = false;
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(y > 24);
          setIsInHero(isHome && y < window.innerHeight - 100);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    startTransition(() => {
      setIsOpenMenu(false);
    });

    const navToggle = document.getElementById("nav-toggle") as HTMLInputElement;
    if (navToggle) navToggle.checked = false;
  }, [pathname]);

  return (
    <header
      className={`header z-30 absolute top-0 w-full ${settings.sticky_header ? "fixed" : ""} ${
        isOpenMenu
          ? "bg-body"
          : isScrolled && !isInHero
            ? "bg-light/40 backdrop-blur-2xl shadow-sm"
            : ""
      } ${isInHero && !isOpenMenu ? "header-hero" : ""}`}
    >
      <MainContainer>
        <nav className="navbar container">
          {/* logo */}
          <div className="order-0">
            <Logo />
          </div>
          {/* navbar toggler */}
          <input
            id="nav-toggle"
            type="checkbox"
            className="hidden"
            onChange={handleMenuChange}
          />
          <label
            htmlFor="nav-toggle"
            className="order-3 cursor-pointer flex items-center lg:hidden text-text-dark  lg:order-1"
          >
            <svg
              id="show-button"
              className="h-6 fill-current block"
              viewBox="0 0 20 20"
            >
              <title>Menu Open</title>
              <path d="M0 3h20v2H0V3z m0 6h20v2H0V9z m0 6h20v2H0V0z"></path>
            </svg>
            <svg
              id="hide-button"
              className="h-6 fill-current hidden"
              viewBox="0 0 20 20"
            >
              <title>Menu Close</title>
              <polygon
                points="11 9 22 9 22 11 11 11 11 22 9 22 9 11 -2 11 -2 9 9 9 9 -2 11 -2"
                transform="rotate(45 10 10)"
              ></polygon>
            </svg>
          </label>
          {/* /navbar toggler */}

          <ul
            id="nav-menu"
            className="navbar-nav order-3 hidden w-full pb-6 lg:order-1 lg:flex lg:w-auto lg:space-x-1 lg:pb-0 xl:space-x-4 space-y-2 lg:space-y-0"
          >
            {main.map((menu, i) => (
              <React.Fragment key={`menu-${i}`}>
                {menu.hasChildren ? (
                  <li className="nav-item nav-dropdown group relative">
                    <input
                      type="checkbox"
                      id={`submenu-${menu.name}`}
                      className="peer hidden lg:hidden"
                    />
                    <label
                      htmlFor={`submenu-${menu.name}`}
                      className={`nav-link flex items-center justify-center lg:justify-stretch ${
                        menu.children
                          ?.map(({ url }) => url)
                          .includes(pathname) ||
                        menu.children
                          ?.map(({ url }) => `${url}/`)
                          .includes(pathname)
                          ? "active"
                          : ""
                      }`}
                    >
                      {menu.name}
                      <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                      </svg>
                    </label>
                    <div className="hidden peer-checked:block lg:invisible lg:absolute lg:block lg:opacity-0 lg:group-hover:visible lg:group-hover:opacity-100 ">
                      <ul className="nav-dropdown-list mt-4">
                        {menu.children?.map((child, i) => (
                          <li
                            className="nav-dropdown-item"
                            key={`children-${i}`}
                          >
                            <Link
                              href={child.url}
                              className={`nav-dropdown-link block ${
                                (pathname === `${child.url}/` ||
                                  pathname === child.url) &&
                                "active"
                              }`}
                            >
                              {child.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ) : (
                  <li className="nav-item">
                    <Link
                      href={menu.url}
                      className={`nav-link block ${
                        (pathname === `${menu.url}/` ||
                          pathname === menu.url) &&
                        "active"
                      }`}
                    >
                      {menu.name}
                    </Link>
                  </li>
                )}
              </React.Fragment>
            ))}
            {navigation_button.enable && (
              <li className="mt-4 inline-block lg:hidden">
                <Button
                  href={navigation_button.link}
                  classNames="btn btn-primary"
                >
                  {navigation_button.label}
                </Button>
              </li>
            )}
          </ul>
          <div className="order-1 ml-auto  items-center md:order-2 lg:ml-0 hidden lg:flex">
            {navigation_button.enable && (
              <Button
                href={navigation_button.link}
                classNames="btn btn-primary"
              >
                {navigation_button.label}
              </Button>
            )}
          </div>
        </nav>
      </MainContainer>
    </header>
  );
};

export default Header;

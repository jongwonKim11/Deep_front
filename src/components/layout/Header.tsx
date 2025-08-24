import { css } from "@emotion/react";
import { palette } from "@styles/palette";
import { alphaToHex } from "@utils/commons";
import { useEffect, useState } from "react";

const Header = () => {
  const [isTop, setIsTop] = useState<boolean>(window.scrollY === 0);
  
  const handleScroll = () => {
    setIsTop(window.scrollY === 0);
  }

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [])

  return (
    <div className="header" css={headerCss(isTop)}>
      <div className="logo">
        <img src="/guitar_ic.svg" alt="logo" />
      </div>
      <div className="nav-wrap"></div>
      <div className="user-wrap"></div>
    </div>
  );
}

const headerCss = (isTop: boolean) => css`
  display: flex;
  justify-content: space-between;
  padding: ${isTop ? 2.4 : 1}rem 3rem;
  background-color: ${palette.background[100] + alphaToHex(isTop ? 0 : 1)};

  .logo img {
    width: ${isTop ? 4.8 : 3.8}rem;
    height: ${isTop ? 4.8 : 3.8}rem;
  }
`

export default Header;
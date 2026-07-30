import React from "react";
import { Container, Logo, LogoutBtn } from "../index";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function Header() {
  const authStatus = useSelector((state) => state.auth.status);
  const navigate = useNavigate();

  const navItems = [
    {
      name: "Home",
      slug: "/",
      active: true,
    },
    {
      name: "Login",
      slug: "/login",
      active: !authStatus,
    },
    {
      name: "Signup",
      slug: "/signup",
      active: !authStatus,
    },
    {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus,
    },
    {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus,
    },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#F2F0EA] shadow-lg border-b border-[#F9B9B7]">
      <Container>
        <nav className="flex">
          <div className="mr-4">
            <Link to="/">
              <Logo width="140px" />
            </Link>
          </div>
          <ul className="flex items-center ml-auto gap-3">
            {navItems.map((item) =>
              item.active ? (
                <li key={item.name}>
                  {/* we could have make a link here, coz after all button is being clicked */}
                  <button
                    onClick={() => navigate(item.slug)}
                    className="px-5 py-2 rounded-full  font-medium text-[#05299E] transition-all duration-300 hover:bg-[#F06C9B] hover:text-white"
                  >
                    {item.name}
                  </button>
                </li>
              ) : null
            )}
            {/* only when authStatus is true */}
            {authStatus && (
              <li>
                <LogoutBtn />
              </li>
            )}
          </ul>
        </nav>
      </Container>
    </header>
  );
}

export default Header;

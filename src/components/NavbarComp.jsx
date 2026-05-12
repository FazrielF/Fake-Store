import {
  Avatar,
  Button,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
  Badge,
} from "flowbite-react";
import imgLogo from "../assets/store.png";
import { FcPaid } from "react-icons/fc";
import { Link, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { CartContext } from "../contexts/CartContext";

export default function NavbarComp() {
  const {isLogin, logout} = useContext(AuthContext);
  const navigate = useNavigate();
  const {cart} = useContext(CartContext);

  function handleClickLogout() {
    logout();
    navigate("/login");
  }
  return (
    <Navbar fluid rounded>
      <NavbarBrand href="https://flowbite-react.com">
        <img
          src={imgLogo}
          className="mr-3 h-6 sm:h-9"
          alt="Flowbite React Logo"
        />
        <Link to={"/"}>
          <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">
            Platzi Fake Store
          </span>
        </Link>
      </NavbarBrand>
      <div className="flex md:order-2">
        <div className="relative">
          <Badge color="failure" className="rounded-full absolute top-0 left-0">{cart.length}</Badge>
          <Link to={"/cart"}>
            <FcPaid className="me-2 text-4xl mt-1" />
          </Link>
        </div>
        <Dropdown
          arrowIcon={false}
          inline
          label={
            <Avatar
              alt="User settings"
              img="https://i.imgur.com/LDOO4Qs.jpg"
              rounded
            />
          }
        >
          <DropdownHeader>
            <span className="block text-sm">Bonnie Green</span>
            <span className="block truncate text-sm font-medium">
              name@flowbite.com
            </span>
          </DropdownHeader>
          <Link to="/dashboard"><DropdownItem>Dashboard</DropdownItem></Link>
          <DropdownItem>Settings</DropdownItem>
          <DropdownItem>Earnings</DropdownItem>
          <DropdownDivider />
          <DropdownItem>Sign out</DropdownItem>
        </Dropdown>
        {
          isLogin != null  && (
            <Button color="red" className="ms-2" onClick={handleClickLogout}>Logout</Button>
          )
        }
        <NavbarToggle />
      </div>
    </Navbar>
  );
}

import React, { useState } from "react";
import { MdInventory } from "react-icons/md";
import { navigation } from "../data/Navigation";
import { Link, useNavigate } from "react-router";
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross2 } from "react-icons/rx";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";
import { useApp } from "../context/AppContext";
const Navigation: React.FC = () => {
  const [open, setOpen] = useState(false);
  const { setUser } = useApp();
  const navigate = useNavigate();
  const handleSignOut = async () => {
    await signOut(auth);
    navigate("/login");
    localStorage.removeItem("user");
    setUser(null);
    alert("logout Sucessfully");
  };
  return (
    <>
      <GiHamburgerMenu
        size={20}
        className="absolute top-5 right-5 cursor-pointer lg:hidden"
        onClick={() => setOpen(!open)}
      />
      <header
        className={`bg-color-gradiant py-5  row-span-full ${
          open ? "left-0" : "!-left-full"
        } lg:!left-0 transition-all duration-500 max-h-full min-h-screen  fixed lg:relative w-full lg:w-full z-10  lg:inline-block`}
      >
        <RxCross2
          size={20}
          className="absolute top-5 text-white right-5 cursor-pointer lg:hidden"
          onClick={() => setOpen(!open)}
        />
        <div className="flex gap-1 items-center justify-center">
          <MdInventory size={25} className="text-white" />
          <span className="uppercase text-xl font-bold text-white">
            inventory
          </span>
        </div>
        <nav className="mt-10">
          <div className="flex flex-col gap-2 w-full">
            {navigation.map((item, index) => {
              const Icon = item.icon;
              return (
                <>
                  <Link
                    to={item.path}
                    key={index}
                    className="flex text-sm gap-2 w-full rounded-xl text-white items-center  px-2 py-3"
                    onClick={() => setOpen(!open)}
                  >
                    <Icon size={18} /> {item.name}
                  </Link>
                  <hr />
                </>
              );
            })}
          </div>
        </nav>
        <button
          className="mt-10 text-sm bg-white px-3 py-2 text-green-500 rounded-lg text-center ml-3"
          onClick={handleSignOut}
        >
          Logout
        </button>
      </header>
    </>
  );
};

export default Navigation;

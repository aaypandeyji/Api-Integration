import { NavLink } from "react-router-dom";
import { navTabs } from "../models/constants";

const Navbar = () => {
  
  const loginData = (navTabs?.find(nav => nav.to === "login"));
    
  return (
    <>
      <nav className="flex w-full  justify-between bg-black text-white p-4">
        <div className="flex gap-6">
          {navTabs?.map((navObj) => {
            if(navObj.to === "login"){
              return;
            }
            return (
              <NavLink
                key={navObj?.name}
                className={(e) => {
                  return e.isActive ? "border-b border-green-500" : "hover:text-green-500";
                }}
                to={navObj?.to}
              >
                <li>{navObj?.name}</li>
              </NavLink>
            );
          })}

          {/* <NavLink className={(e) => { return e.isActive ? "border-b border-red-600" : "" }} to='about'><li>About</li></NavLink>
            <NavLink className={(e) => { return e.isActive ? "border-b border-red-600" : "" }} to='user'><li>User</li></NavLink> */}
        </div>
        <NavLink
          className={(e) => {
            return e.isActive
              ? "border-b border-red-600 flex gap-[34px] justify-end bg-black text-white"
              : "hover:text-red-600";
            }}
             to= {loginData?.to || "login"}
            >
              {loginData?.name}
        </NavLink>
      </nav>
    </>
  );
};

export default Navbar;

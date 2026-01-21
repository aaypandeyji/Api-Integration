import { NavLink, Outlet } from "react-router-dom"
import { userTabs } from "../models/constants"

const User = () => {

  return (
    <div className="flex h-full">
      <div className="w-[30%] bg-slate-200 gap-2 p-4 flex flex-col">
        {userTabs?.map((userObj)=>{
          return(
            <NavLink
            key={userObj?.name}
            className={(e) => {
              return e.isActive ? "border-b border-green-500 w-12" : "border-b border-transparent w-12";
            }}
            to={userObj.to}
            >
              <li>{userObj?.name}</li>
            </NavLink>
          );
        })}
      </div>
      <div className='w-[70%] '>
        <Outlet />
      </div>
    </div>
  )
}

export default User;

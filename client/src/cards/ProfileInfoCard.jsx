import React from 'react'
import { useContext } from 'react'
import { UserContext } from '../context/userContext'
import { useNavigate } from 'react-router-dom'


const ProfileInfoCard = () => {
    const {user, clearUser} = useContext(UserContext)

    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.clear();
        clearUser();
        navigate("/")
    }
  return (
    user && (
        <div className='flex items-center'>
            <img
                src={user.profileImageUrl}
                alt=""
                className="w-7 h-7 md:w-11 md:h-11 bg-gray-300 rounded-full mr-3"
            />
            <div>
                <div className='text-[14px] md:text-[15px] font-bold leading-3'>{user.name || ""}</div>
                <button
                    className='text-purple-500 text-sm font-semibold cursor-pointer hover:underline'
                    onClick={handleLogout}
                >Logout</button>
            </div>
        </div>
    )
)}

export default ProfileInfoCard
import React from 'react'
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const CaptainProtectWrapper = ({children}) => {
    const navigate = useNavigate();
    const { data } = useSelector((state) => state.captainReducer);
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/captains/login"); // redirect if not logged in
        }
      }, [navigate, data]);
  return (
    <>
        {children}
    </>
  )
}

export default CaptainProtectWrapper

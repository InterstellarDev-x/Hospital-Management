import { useEffect, useState } from "react";
import { useGetDoctorQuery } from "../api/doctorApi";
import { useGetPatientQuery } from "../api/patientApi";
import { getUserInfo } from '../../service/auth.service';
import { useGetStaffQuery } from "../api/staffApi";

export default function useAuthCheck() {
    const [authChecked, setAuthChecked] = useState(false);
    const [userId, setUserId] = useState('');
    const [isSkip, setIsSkip] = useState(true);
    const [data, setData] = useState({});
    const [role, setRole] = useState("");
    const { data: doctorData, isError, isSuccess: dIsSuccess } = useGetDoctorQuery(userId, { skip: isSkip || role !== 'doctor' });
    const { data: patientData, isError: pIsError, isSuccess: pIsSuccess } = useGetPatientQuery(userId, { skip: isSkip || role !== 'patient' });
    const { data: staffData, isError: sIsError, isSuccess: sIsSuccess } = useGetStaffQuery(userId, { skip: isSkip || role !== 'staff' });

    useEffect(() => {
        const localAuth = getUserInfo();

        if (localAuth && localAuth !== null) {
            setUserId(localAuth?.userId);
            setIsSkip(false);
            setRole(localAuth.role);

            if (localAuth.role === 'patient') {
                setData(patientData);
                setAuthChecked(pIsSuccess && !pIsError);
            } else if (localAuth.role === 'doctor') {
                setData(doctorData);
                setAuthChecked(dIsSuccess && !isError);
            } else if (localAuth.role === 'staff') {
                setData(staffData);
                setAuthChecked(sIsSuccess && !sIsError);
            }
        }
    }, [patientData, doctorData, staffData, isError, dIsSuccess, pIsError, pIsSuccess, sIsSuccess, sIsError]);

    return {
        authChecked,
        data,
        role
    };
}
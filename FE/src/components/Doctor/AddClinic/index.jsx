import DoctorDashCard from '../Dashboard/doctor/DoctorDashCard';
import useAuthCheck from '../../../redux/hooks/useAuthCheck';
import DashboardLayout from '../DashboardLayout/DashboardLayout';
import ClinicForm from './ClinicForm';

export default function AddClinic() {
    const { role } = useAuthCheck();

    return (
        <>
            <DashboardLayout>
                {role === 'doctor' && <DoctorDashCard />}

                <div className="row">

                    {role === 'doctor' &&
                        <div className="col-md-12 rounded" style={{ background: '#f8f9fa' }}>
                            <h5 className="text-title py-3">Add Clinic</h5>
                            <ClinicForm />
                        </div>
                    }

                </div>
            </DashboardLayout>
        </>
    )
}

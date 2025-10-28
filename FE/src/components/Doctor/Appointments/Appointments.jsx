import React, {useState, useEffect } from 'react';
import DashboardLayout from '../DashboardLayout/DashboardLayout';
import img from '../../../images/avatar.jpg';

import './Appointments.css';
import { useGetDoctorAppointmentsQuery, useUpdateAppointmentMutation } from '../../../redux/api/appointmentApi';
import moment from 'moment';
import { Button, Empty, message, Tag, Tooltip,Modal,Input } from 'antd';
import { FaEye, FaCheck, FaTimes } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { FaClock, FaEnvelope, FaLocationArrow, FaPhoneAlt, FaBriefcaseMedical } from "react-icons/fa";
import { clickToCopyClipBoard } from '../../../utils/copyClipBoard';

const { TextArea } = Input;

const Appointments = () => {
    const { data, isError, isLoading } = useGetDoctorAppointmentsQuery({});
    const [updateAppointment, { isError: updateIsError, isSuccess, error }] = useUpdateAppointmentMutation();

    const [isModalVisible, setIsModalVisible] = useState(false);
    const [cancelReason, setCancelReason] = useState('');
    const [currentAppointmentId, setCurrentAppointmentId] = useState(null);

    const updatedApppointmentStatus = (id, type) => {
        const changeObj = {
            status: type
        }
        const reason= cancelReason;
        if (id) {
            updateAppointment({ id, data: changeObj , reason:reason })
        }
    }

    useEffect(() => {
        if (isSuccess) {
            message.success("Succcessfully Appointment Updated")
        }
        if (isError) {
            message.error(error?.data?.message);
        }
    }, [isSuccess, updateIsError, error])

    const getInitPatientName = (item) => {
        const fullName = `${item?.firstName ?? ''} ${item?.lastName ?? ''}`;
        return fullName.trim() || "Private Patient";
    }

    const handleCancelClick = (id) => {
        setCurrentAppointmentId(id);
        setIsModalVisible(true);
    }

    const handleOk = () => {
        updatedApppointmentStatus(currentAppointmentId, 'cancel');
        setIsModalVisible(false);
    }

    const handleCancel = () => {
        setIsModalVisible(false);
        setCancelReason('');
    }

    let content = null;
    if (!isLoading && isError) content = <div>Something Went Wrong !</div>
    if (!isLoading && !isError && data?.length === 0) content = <Empty />
    if (!isLoading && !isError && data?.length > 0) content =
        <>
            {
                data && data.map((item) => (
                    <div className="d-block d-md-flex w-100 mb-3 rounded p-3" style={{ background: '#f8f9fa' }} key={item.id}>
                        <div className="d-block d-md-flex justify-content-between align-items-center gap-5">
                            <div className="d-block d-md-flex flex-wrap align-items-center gap-3">
                                <Link to={`/`} className="patient-img">
                                    <img src={data?.patient?.img ? data?.patient?.img : img} alt="" />
                                </Link>
                                <div className="patients-info">
                                    <h5>{getInitPatientName(item)}</h5>
                                    <Tooltip title="Copy Tracking Id">
                                        <Button>
                                            <h6>Tracking<Tag color="#87d068" className='ms-2 text-uppercase' onClick={() => clickToCopyClipBoard(item?.trackingId)}>{item?.trackingId}</Tag></h6>
                                        </Button>
                                    </Tooltip>

                                    <div className="info mt-2">
                                        <p><FaClock className='icon' /> {moment(item?.scheduleDate).format("MMM Do YY")} </p>
                                        {item?.address && <p><FaLocationArrow className='icon' /> {item?.address}</p>}
                                        {item?.email && <p><FaEnvelope className='icon' /> {item?.email}</p>}
                                        {item?.phone && <p><FaPhoneAlt className='icon' />{item?.phone}</p>}

                                    </div>
                                </div>
                                <div className='appointment-status card p-3 border-primary' style={{overflow: 'hidden', wordWrap: 'break-word'}}>
                                    <p>Current Status - <span><Tag color="#f50" className='text-uppercase'>{item?.status}</Tag></span></p>
                                    <p>Patient Status - <span><Tag color="#2db7f5" className='text-uppercase'>{item?.patientType}</Tag></span></p>
                                    <p>Is Follow Up - <span><Tag color="#f50" className='text-uppercase'>{item?.isFollowUp ? "Yes" : "No"}</Tag></span></p>
                                    <p> Is Paid - <span><Tag color="#87d068" className='text-uppercase'>{item?.paymentStatus}</Tag></span></p>
                                    <p> Prescribed - <span><Tag color="#2db7f5" className='text-uppercase'>{item?.prescriptionStatus}</Tag></span></p>
                                </div>
                            </div>
                            <div className='d-block d-md-flex gap-2 flex-column m-2 '>
                                <Link to={`/dashboard/appointments/${item?.id}`}>
                                    <Button style={{width: '100px', margin: '2px'}} type="primary" icon={<FaEye />} size="small">View</Button>
                                </Link>
                                {
                                    item.prescriptionStatus === 'notIssued'
                                        ?
                                        <Link to={`/dashboard/appointment/treatment/${item?.id}`}>
                                            <Button style={{width: '100px', margin: '2px'}} type="primary" icon={<FaBriefcaseMedical />} size="small">Treatment</Button>
                                        </Link>
                                        :
                                        <Link to={`/dashboard/prescription/${item?.prescription[0]?.id}`}>
                                            <Button style={{width: '100px', margin: '2px'}} type="primary" icon={<FaEye />} size="small" >Prescription</Button>
                                        </Link>
                                }
                                {
                                    item?.isFollowUp && <Link to={`/dashboard/appointment/treatment/edit/${item?.prescription[0]?.id}`}>
                                        <Button style={{width: '100px', margin: '2px'}} type="primary" icon={<FaBriefcaseMedical />} size="small">Follow Up</Button>
                                    </Link>
                                }
                                {
                                    item?.status === 'pending' &&
                                    <>
                                        <Button style={{width: '100px', margin: '2px'}} type="primary" icon={<FaCheck />} size="small" onClick={() => updatedApppointmentStatus(item.id, 'scheduled')}>Accept</Button>
                                        <Button style={{width: '100px', margin: '2px'}} type='primary' icon={<FaTimes />} size="small" danger onClick={() => handleCancelClick(item.id)}>Cancel</Button>
                                    </>
                                }
                            </div>
                        </div>
                    </div>
                ))
            }
        </>
    return (
        <DashboardLayout>
            {content}
            <Modal
                title="Cancel Appointment"
                visible={isModalVisible}
                onOk={handleOk}
                onCancel={handleCancel}
            >
                <p>Please provide a reason for canceling the appointment:</p>
                <TextArea rows={4} value={cancelReason} onChange={(e) => setCancelReason(e.target.value)} />
            </Modal>
        </DashboardLayout>
    )
}

export default Appointments
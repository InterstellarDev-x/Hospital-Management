import React, { useCallback, useEffect, useState } from "react";
import Footer from "../../Shared/Footer/Footer";
import img from "../../../images/doc/doctor 3.jpg";
import "./index.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Empty, Button, message, Steps } from "antd";
import { useGetDoctorQuery } from "../../../redux/api/doctorApi";
import { FaArchway } from "react-icons/fa";
import { useLazyGetAppointmentTimeQuery } from "../../../redux/api/timeSlotApi";
import moment from "moment";
import EditDateTime from "./EditDateTime";
import PersonalinfoEdit from "./PersonalinfoEdit";
// import CheckoutPage from '../BookingCheckout/CheckoutPage';
import {
  useGetSingleAppointmentQuery,
  useUpdateAppointmentMutation,
} from "../../../redux/api/appointmentApi";
import { useDispatch } from "react-redux";
import { addInvoice } from "../../../redux/feature/invoiceSlice";
import Header from "../../Shared/Header/Header";
import useAuthCheck from "../../../redux/hooks/useAuthCheck";
import { userRole } from "../../../constant/role";
import { useGetAppointmentQuery } from "../../../redux/api/staffApi";
import { toFormData } from "axios";
import { validate } from "../../../utils/personalInformation";

const EditAppointmetn = () => {
  const { appointmentId: ida } = useParams();
  const { data: aptdata } = useGetAppointmentQuery(ida);
 

  // useEffect(()=>{

  // },[id])
  const dispatch = useDispatch();
  let initialValue = {
    paymentMethod: "Offline",
    paymentType: "Cash",
    firstName: aptdata?.firstName,
    lastName: aptdata?.lastName,
    email: aptdata?.email,
    phone: aptdata?.phone,
    reasonForVisit: aptdata?.reasonForVisit,
    description: aptdata?.description,
    address: aptdata?.address,
    nameOnCard: "",
    cardNumber: "",
    expiredMonth: "",
    cardExpiredYear: "",
    cvv: "",
    sex: aptdata?.sex, // Added sex
    age: aptdata?.age, // Added age

    weight: aptdata?.weight, // Added weight
  };
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const date = new Date(aptdata?.scheduleDate);

  // const { data: loggedInUser, role } = useAuthCheck();
  const [current, setCurrent] = useState(0);
  const [selectedDate, setSelectedDate] = useState(aptdata?.scheduleDate);
  const [selectDay, setSelecDay] = useState(days[date?.getDay()]);
  const [clinicId, setClinicId] = useState(aptdata?.clinicId);
  const [selectTime, setSelectTime] = useState(aptdata?.scheduleTime);
  const [isCheck, setIsChecked] = useState(false);
  const [patientId, setPatientId] = useState(aptdata?.patientId);
useEffect(()=>{
    setSelectedDate(aptdata?.scheduleDate)
    setSelecDay(days[date?.getDay()])
    setClinicId(aptdata?.clinicId)
    setSelectTime(aptdata?.scheduleTime)
    setPatientId(aptdata?.patientId)
},[aptdata])
  const [
    updateAppointment,
    {
      data: appointmentData,
      isSuccess: createIsSuccess,
      isError: createIsError,
      error: createError,
      isLoading: createIsLoading,
    },
  ] = useUpdateAppointmentMutation();
  const [doctorId, setDoctorId] = useState(aptdata?.doctorId);
  useEffect(() => {
    setDoctorId(aptdata?.doctorId);
  }, [aptdata]);
  const navigation = useNavigate();
  const { data, isLoading, isError, error } = useGetDoctorQuery(doctorId);

  const [
    trigger,
    {
      data: time,
      refetch,
      isLoading: dIsLoading,
      isError: dIsError,
      error: dError,
      isSuccess: appointmentTimesSuccess,
    },
  ] = useLazyGetAppointmentTimeQuery();

  const [selectValue, setSelectValue] = useState(initialValue);
  const [IsdDisable, setIsDisable] = useState(true);
  const [IsConfirmDisable, setIsConfirmDisable] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  const handleChange = (e) => {
    setSelectValue({ ...selectValue, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    if (aptdata) {
      setSelectValue({
        ...initialValue,
        firstName: aptdata?.firstName || '',
        lastName: aptdata?.lastName || '',
        email: aptdata?.email || '',
        phone: aptdata?.phone || '',
        reasonForVisit: aptdata?.reasonForVisit || '',
        description: aptdata?.description || '',
        address: aptdata?.address || '',
        sex: aptdata?.sex || '',
        age: aptdata?.age || '',
        weight: aptdata?.weight || ''
      });
    }
  }, [aptdata]);

  useEffect(() => {
    const {
      firstName,
      lastName,
      email,
      phone,
      reasonForVisit,
      sex,
      age,
      weight,
    } = selectValue;
    
    const isInputEmpty =
      !firstName ||
      !lastName ||
      !email ||
      !phone ||
      !reasonForVisit ||
      !sex ||
      !age ||
      !weight;

    setIsDisable(isInputEmpty);
  }, [selectValue]);

  const handleDateChange = async (_date, dateString) => {
    setSelectedDate(dateString);
    setSelecDay(() => moment(dateString).format("dddd").toLowerCase());
    trigger({
      day: dateString,
      id: doctorId,
      clinicId: clinicId,
    });
  };

  const handleClinicChange = (clinicId) => {
    setClinicId(clinicId);
    trigger({ day: selectedDate, id: doctorId, clinicId: clinicId });
  };

  const disabledDateTime = (current) =>
    current &&
    (current < moment().add(1, "day").startOf("day") ||
      current > moment().add(8, "days").startOf("day"));
  const handleSelectTime = (date) => {
    setSelectTime(date);
  };

  const next = () => {
    setCurrent(current + 1);
  };
  const prev = () => {
    setCurrent(current - 1);
  };

  // function for validation of data in the form
  const [validation, setValidation] = useState(false);
  const handleDataFromChild = useCallback((childData) => {
    setValidation(childData);
  }, []);

  let dContent = null;
  if (dIsLoading) dContent = <div>Loading ...</div>;
  if (!dIsLoading && dIsError) dContent = <div>Something went Wrong!</div>;
  if (!dIsLoading && !dIsError && time?.length === 0)
    dContent = <Empty children="Doctor Is not Available" />;
  if (!dIsLoading && !dIsError && time?.length > 0)
    dContent = (
      <>
        {time &&
          time.map((item, id) => (
            <div className="col-md-4" key={id + 155}>
              <Button
                type={item?.slot?.time === selectTime ? "primary" : "default"}
                shape="round"
                size="large"
                className="mb-3"
                onClick={() => handleSelectTime(item?.slot?.time)}
              >
                {" "}
                {item?.slot?.time}{" "}
              </Button>
            </div>
          ))}
      </>
    );

  //What to render
  let content = null;
  if (!isLoading && isError) content = <div>Something Went Wrong!</div>;
  if (!isLoading && !isError && data?.id === undefined) content = <Empty />;
  if (!isLoading && !isError && data?.id)
    content = (
      <>
        <div className="booking-doc-img my-3 mb-3 rounded">
          <Link to={`/doctors/profile/${data?.id}`}>
            <img src={data?.img} alt="" />
          </Link>
          <div className="text-start">
            <Link
              to={`/doctors/profile/${data?.id}`}
              style={{ textDecoration: "none" }}
            >
              Dr. {data?.firstName + " " + data?.lastName}
            </Link>
            <p className="form-text mb-0">
              <FaArchway />{" "}
              {data?.specialization + " ," + data?.experienceHospitalName}
            </p>
          </div>
        </div>
      </>
    );
  const steps = [
    {
      title: "Select Appointment Date & Time",
      content: (
        <EditDateTime
          content={content}
          handleDateChange={handleDateChange}
          handleClinicChange={handleClinicChange}
          disabledDateTime={disabledDateTime}
          selectedDate={selectedDate}
          dContent={dContent}
          selectTime={selectTime}
          doctorId={doctorId}
        />
      ),
    },
    {
      title: "Patient Information",
      content: (
        <PersonalinfoEdit
          handleChange={handleChange}
          selectValue={selectValue}
          setPatientId={setPatientId}
          errors={formErrors}
        />
      ),
    },
    // {
    //     title: 'Payment',
    //     content: <CheckoutPage
    //         handleChange={handleChange}
    //         selectValue={selectValue}
    //         isCheck={isCheck}
    //         setIsChecked={setIsChecked}
    //         data={data}
    //         selectedDate={selectedDate}
    //         selectTime={selectTime}
    //     />,
    // },
  ];

  const items = steps.map((item) => ({
    key: item.title,
    title: item.title,
  }));

  const handleConfirmSchedule = () => {
    const { firstName, lastName, email, phone, reasonForVisit, description, address, sex, age, weight } = selectValue;

    // Validate all fields
    if (!validate(firstName, lastName, email, phone, reasonForVisit, description, address, sex, age, weight, setFormErrors)) {
      message.error('Please fill all required fields correctly');
      return;
    }

    const appointmentData = {
      firstName: selectValue.firstName,
      lastName: selectValue.lastName,
      email: selectValue.email,
      phone: selectValue.phone,
      scheduleDate: selectedDate,
      scheduleTime: selectTime,
      doctorId: doctorId,
      sex: selectValue.sex,
      age: selectValue.age,
      weight: selectValue.weight,
      reasonForVisit: selectValue.reasonForVisit,
      description: selectValue.description,
      address: selectValue.address,
      patientId: aptdata?.patientId,
      clinicId: clinicId,
    };

    try {
      updateAppointment({
        data: appointmentData,
        id: aptdata?.id,
        Reason: selectValue?.reason,
      });
    } catch (error) {
      console.log(error);
      message.error('Failed to update appointment');
    }
  };

  useEffect(() => {
    if (createIsSuccess) {
      message.success("Succcessfully Appointment Scheduled");
      setSelectValue(initialValue);
      dispatch(addInvoice({ ...appointmentData }));
      navigation(`/booking/success/${appointmentData.id}`);
    }
    if (createIsError) {
      message.error(error?.data?.message);
    }
  }, [createIsSuccess, createError]);

  return (
    <>
      <Header />
      <div
        className="container"
        style={{ marginBottom: "12rem", marginTop: "8rem" }}
      >
        <Steps current={current} items={items} />
        <div className="mb-5 mt-3 mx-3">{steps[current].content}</div>
        <div className="text-end mx-3">
          {current < steps.length - 1 && (
            <Button
              type="primary"
              disabled={current === 0 ? !selectTime : IsdDisable}
              onClick={() => next()}
            >
              Next
            </Button>
          )}

          {current === steps.length - 1 && (
            <Button
              type="primary"
              loading={createIsLoading}
              onClick={handleConfirmSchedule}
            >
              Confirm
            </Button>
          )}
          {current > 0 && (
            <Button style={{ margin: "0 8px" }} onClick={() => prev()}>
              Previous
            </Button>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default EditAppointmetn;

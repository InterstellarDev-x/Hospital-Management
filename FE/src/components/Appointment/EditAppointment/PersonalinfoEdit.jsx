import { Checkbox, message } from 'antd';
import { useEffect, useState } from 'react';
import { validate } from '../../../utils/personalInformation';


const PersonalinfoEdit = ({ handleChange, selectValue, setPatientId, errors = {} }) => {
    const { firstName, lastName, email, phone, reasonForVisit, description, address, sex, age, weight } = selectValue;

    // useEffect(() => {
    //     if (checked) {
    //         if (data.id) {
    //             setPatientId(data.id);
    //             // message.success("User Has Found !")
    //         } else {
    //             // message.error("User is not Found, Please Login!")
    //         }
    //     }
    // }, [checked, data, setPatientId])

    return (
        <div className="card">
            <div className="card-body">
                <form>
                    <div className="row">
                        {/* <Checkbox checked={checked} onChange={onChange}>
                            Allready Have an Account ?
                        </Checkbox> */}

                        <div className="col-md-6 col-sm-12">
                            <div className="form-group card-label mb-3">
                                <label>First Name</label>
                                <input 
                                    onChange={handleChange} 
                                    name='firstName' 
                                    value={selectValue.firstName || ''} 
                                    className="form-control" 
                                    type="text" 
                                />
                                {errors.firstName && <span className="text-danger">{errors.firstName}</span>}
                            </div>
                        </div>
                        <div className="col-md-6 col-sm-12">
                            <div className="form-group card-label mb-3">
                                <label>Last Name</label>
                                <input onChange={(e) => handleChange(e)} name='lastName' value={lastName || ''} className="form-control" type="text" />
                                {errors.lastName && <span className="text-danger">{errors.lastName}</span>}
                            </div>
                        </div>
                        <div className="col-md-6 col-sm-12">
                            <div className="form-group card-label mb-3">
                                <label>Email</label>
                                <input onChange={(e) => handleChange(e)} name='email' value={email || ''} className="form-control" type="email" />
                                {errors.email && <span className="text-danger">{errors.email}</span>}
                            </div>
                        </div>
                        <div className="col-md-6 col-sm-12">
                            <div className="form-group card-label mb-3">
                                <label>Phone</label>
                                <input onChange={(e) => handleChange(e)} name='phone' value={phone || ''} className="form-control" type="text" />
                                {errors.phone && <span className="text-danger">{errors.phone}</span>}
                            </div>
                        </div>
                        <div className="col-md-6 col-sm-12">
                            <div className="form-group card-label mb-3">
                                <label>Reason For Visit</label>
                                <textarea rows={8} onChange={(e) => handleChange(e)} name='reasonForVisit' value={reasonForVisit || ''} className="form-control" type="text" />
                                {errors.reasonForVisit && <span className="text-danger">{errors.reasonForVisit}</span>}
                            </div>
                        </div>
                        <div className="col-md-6 col-sm-12">
                            <div className="form-group card-label mb-3">
                                <label>Description</label>
                                <textarea rows={8} onChange={(e) => handleChange(e)} name='description' value={description || ''} className="form-control" type="text" />
                                {errors.description && <span className="text-danger">{errors.description}</span>}
                            </div>
                        </div>
                        <div className="col-md-6 col-sm-12">
                            <div className="form-group card-label mb-3">
                                <label>Address</label>
                                <input onChange={(e) => handleChange(e)} name='address' value={address || ''} className="form-control" type="text" />
                                {errors.address && <span className="text-danger">{errors.address}</span>}
                            </div>
                        </div>
                        <div className="col-md-6 col-sm-12">
                            <div className="form-group card-label mb-3">
                                <label>Sex</label>
                                <select name="sex" onChange={(e)=>{handleChange(e)}} value={sex} id="sex"  className='form-select h-100'>
                                    <option value="">Select</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                                {errors.sex && <span className="text-danger">{errors.sex}</span>}
                            </div>
                        </div>
                        <div className="col-md-6 col-sm-12">
                            <div className="form-group card-label mb-3">
                                <label>Age</label>
                                <input onChange={(e) => handleChange(e)} name='age' value={age || ''} className="form-control" type="number" />
                                {errors.age && <span className="text-danger">{errors.age}</span>}
                            </div>
                        </div>
                        <div className="col-md-6 col-sm-12">
                            <div className="form-group card-label mb-3">
                                <label>Weight</label>
                                <input onChange={(e) => handleChange(e)} name='weight' value={weight || ''} className="form-control" type="number" />
                                {errors.weight && <span className="text-danger">{errors.weight}</span>}
                            </div>
                        </div>

                    </div>
                </form>
            </div>
        </div>
    )
}

export default PersonalinfoEdit;
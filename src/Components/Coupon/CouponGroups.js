import React, { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom"
import DataTable from 'react-data-table-component';
import { Variables } from "../../Variations/Variations"
import { BiTrash, BiEdit, BiShowAlt, BiHide } from 'react-icons/bi'
import { ToastContainer, toast } from 'react-toastify';
import Util from "../../Classes/Util";
import { AiOutlineRight } from "react-icons/ai";
const CouponGroups = () => {
    const [groups, setGroups] = useState([]);
    const permissions = Util.decrypt(localStorage.getItem("Permissions"));
    async function TooglePublishCouponGroup(id) {
        let response = await fetch(
            Variables.API_URL + "CouponGroup/TooglePublishCouponGroup/" + id,
            {
                method: "Put",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                    "Access-Control-Allow-Origin": Variables.API_URL,
                },
            }
        );
        let result = await response.json();
        if (response.ok) {
            toast.success(result);
            GetCoupons();
        } else {
            toast.error(result);
        }
    }

    const columns = [

        {
            name: 'ID',
            selector: row => row.CouponGroupId,
            sortable: true,
            reorder: true,
        },
        {
            name: 'Coupon Group Name',
            selector: row => row.Name,
            sortable: true,
            reorder: true,
        },
        {
            name: 'Options',
            selector: row => <div>
                {permissions.PublishCouponGroup && (<button className="btn btn-outline-secondary btn-sm" onClick={() => TooglePublishCouponGroup(row.CouponGroupId)}>{row.IsPublished ? <BiHide /> : <BiShowAlt />} </button>)}
                {permissions.ManageCouponGroup && (<NavLink to={"/admin/gazelle/CouponGroups/" + row.CouponGroupId} className="btn btn-outline-warning btn-sm ms-2" ><BiEdit /></NavLink>)}

            </div>,
        }
    ];

    async function GetCoupons() {
        const URL = Variables.API_URL + "CouponGroup/GetCouponGroups";
        const response = await fetch(URL)
        if (!response.ok) throw Error("Did Not Receive expected data");
        const listItems = await response.json();
        setGroups(listItems);
    }


    //#region Use Effect 
    useEffect(() => {
        GetCoupons();
    }, [])
    //#endregion Use Effect 
    return (
        <div className="rightSide">
            <div className="container-fluid mt-3">
                <div className="row">
                    <div className="col-12">
                        <h2>List Coupons Groups</h2>
                        <ul className="portalPath">
                            <li>Home <AiOutlineRight /></li>
                            <li>List Coupons Groups</li>
                        </ul>
                    </div>
                </div>
                <div className="row">
                    <div className="col-12">
                        <div className="card">
                            <div className="card-body">
                            {permissions.ManageCouponGroup && (<div className="mb-3 text-right">
                                        <NavLink to='/CouponGroups/0' className="btn btn-primary">New Coupon Group</NavLink>
                                    </div>)}
                                <div className="portalTable">
                                    <DataTable
                                        columns={columns}
                                        data={groups}
                                        pagination
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <ToastContainer position="top-right"
                    autoClose={5000}
                    hideProgressBar={true}
                    newestOnTop={false}
                    closeOnClick />
            </div>
        </div>
    )
}
export default CouponGroups;
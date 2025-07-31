import React, { useState, useEffect } from "react";
import DataTable from 'react-data-table-component';
import { Link, NavLink } from "react-router-dom"
import { Variables } from "../../Variations/Variations"
import { BiEdit } from 'react-icons/bi'
import { ToastContainer, toast } from 'react-toastify';
import { Tooltip as ReactTooltip } from 'react-tooltip'
import { RiDeleteBinLine } from 'react-icons/ri';
import { AiOutlineClose, AiOutlineCheck, AiOutlineRight } from 'react-icons/ai';
import { BsClipboardMinus, BsClipboardCheck } from "react-icons/bs";
const Smtps = () => {
  const [smtps, setsmtps] = useState();

  const columns = [
    {
      name: 'ID',
      selector: row => row.SmtpId
    },
    {
      name: 'Outgoing Email',
      selector: row => row.Email,
      sortable: true,
      reorder: true,
    },
    {
      name: 'Outgoing Server',
      selector: row => row.Server,
      sortable: true,
      reorder: true,
    },
    {
      name: 'Outgoing Port',
      selector: row => row.Port,
      sortable: true,
      reorder: true,
    },
    {
      name: 'Default',
      selector: row => row.IsDefault ? <AiOutlineCheck /> : <AiOutlineClose />,
      sortable: true,
      reorder: true,
    },
    {
      name: 'Options',
      selector: row => <div>
        <button className="btn btn-icon" onClick={() => ToggleDefault(row.SmtpId)}>{row.IsDefault ? <BsClipboardMinus data-tip="Not Default" /> : <BsClipboardCheck data-tip="Default" />} </button>
        <ReactTooltip place="bottom" className="tooltip" effect="solid" />
        <NavLink to={"/admin/gazelle/Smtps/" + row.SmtpId} className="btn btn-icon" ><BiEdit /></NavLink>
        <ReactTooltip place="bottom" className="tooltip" effect="solid" />
        <button className="btn btn-icon" onClick={() => DeleteSmtp(row.SmtpId)}> <RiDeleteBinLine data-tip={"Delete "} /></button>
      </div>,
    }
  ];

  const DeleteSmtp = async (SmtpId) => {
    let response = await fetch(
      Variables.API_URL + "Smtp/DeleteSmtp/" + SmtpId,
      {
        method: "Delete",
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
      GetSmtps();
    } else {
      toast.error(result);
    }
  };
  const ToggleDefault = async (SmtpId) => {
    let response = await fetch(
      Variables.API_URL + "Smtp/ToggleDefault/" + SmtpId,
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
      GetSmtps();
    } else {
      toast.error(result);
    }
  };
  async function GetSmtps() {
    const URL = Variables.API_URL + "Smtp/GetSMTPS";
    const response = await fetch(URL)
    if (!response.ok) throw Error("Did Not Receive expected data");
    const listItems = await response.json();
    setsmtps(listItems);
  }
  //#region Use Effect 
  useEffect(() => {
    GetSmtps();
  }, [])
  //#endregion Use Effect 
  return (
    <div className="rightSide">
      <div className="container-fluid mt-3">
        <div className="row">
          <div className="col-12">
            <h2>List Smtps</h2>
            <ul className="portalPath">
              <li>Home <AiOutlineRight /></li>
              <li><Link to="/admin/gazelle/Settings">Settings <AiOutlineRight /></Link></li>
              <li>List Smtps</li>
            </ul>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-body">
                <div className="mb-3 text-right">
                  <NavLink to='/Smtps/0' className='btn btn-primary'>Add Smtp</NavLink>
                </div>
                <div className="portalTable">
                  <DataTable
                    columns={columns}
                    data={smtps}
                    pagination />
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
export default Smtps;
import React, { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom"
import DataTable from 'react-data-table-component';
import { Variables } from "../../Variations/Variations"
import { BiTrash, BiEdit, BiShowAlt, BiHide } from 'react-icons/bi'
import { ToastContainer, toast } from 'react-toastify';
const ListPosts = () => {
    const [listCategories, setCategories] = useState([]);
    const [filterText, setFilterText] = React.useState('');

    // function TooglePublishCategory(categoryID) {
    //     const URL = Variables.API_URL + "Category/TooglePublishCategory/" + categoryID;
    //     fetch(URL, {
    //         method: 'PUT',
    //         headers: {
    //             'Accept': 'application/json',
    //             'Content-Type': 'application/json',
    //         }
    //     }).then(response => {
    //         if (response.ok) {
    //             GetCategories();
    //             toast.success("Action Done")
    //         }
    //         else {
    //             toast.error("Error, please check with administrator");
    //         }
    //     });
    // }
    // function DeleteCategory(categoryID) {
    //     const URL = Variables.API_URL + "Category/DeleteCategory/" + categoryID;
    //     fetch(URL, {
    //         method: 'DELETE',
    //         headers: {
    //             'Accept': 'application/json',
    //             'Content-Type': 'application/json',
    //         }
    //     }).then(response => {
    //         if (response.ok) {
    //             GetCategories();
    //             toast.success("Category Deleted")
    //         }
    //         else {
    //             toast.error("Error, please check with administrator");
    //         }
    //     });
    // }
    const columns = [
        {
            name: 'Title',
            selector: row => row.Post,
            sortable: true,
            reorder: true,
        },
        {
            name: 'Order',
            selector: row => row.OrderNum,
            sortable: true,
            reorder: true,
        },
        {
            name: 'Options',
            selector: row => <div>
                <button className="btn btn-outline-success mr-5" onClick={() => TooglePublishCategory(row.CategoryId)}>{row.IsPublished ? <BiShowAlt /> : <BiHide />} </button>
                <NavLink to={"/admin/gazelle/Category/" + row.CategoryId} className="btn btn-outline-info mr-5" ><BiEdit /></NavLink>
                <button className="btn btn-outline-danger" onClick={() => DeleteCategory(row.CategoryId)}><BiTrash /></button>
            </div>,
        }
    ];

    async function GetPosts() {
        const URL = Variables.API_URL + "Category/GetListCategories";
        const response = await fetch(URL)
        if (!response.ok) throw Error("Did Not Receive expected data");
        const listItems = await response.json();
        setCategories(listItems);
    }

    // const [resetPaginationToggle, setResetPaginationToggle] = React.useState(false);

    // const filteredItems = listCategories.filter(

    //     item => item.CategoryName && item.CategoryName.toLowerCase().includes(filterText.toLowerCase()),

    // );

    // const ExpandedComponent = ({ data }) =>  <DataTable className="ml-3"  columns={columns} data={data.SubCategory} expandableRows
    // expandableRowsComponent={ExpandedComponent} noHeader noTableHead/>;



    //#region Use Effect 
    useEffect(() => {
        GetPosts();
    }, [])
    //#endregion Use Effect 
    return (
        <div className="container-fluid mt-3">
            <div className="row">
                <div className="col-12">
                    <div className="card">
                        <div className="card-header">
                            <div className="row">
                                <div className="col-8">
                                    <h3>List Posts</h3>
                                </div>
                                <div className="col-4 text-right">
                                    <NavLink to='/Post/0' className="btn btn-primary">New Post</NavLink>
                                </div>
                            </div>

                        </div>
                        <div className="card-body">
                            <DataTable
                                columns={columns}
                                data={listCategories}
                                pagination />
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
    )
}
export default ListPosts;
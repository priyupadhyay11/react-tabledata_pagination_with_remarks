import React, { Component } from "react";
import  "./TableComponent.css";
import { FaEdit, FaTrash, FaCheckCircle, FaTimesCircle,FaCalendarAlt  } from "react-icons/fa";

class TableComponent extends Component {
  state = {
    data: [
      {
        id: 1,
        customerName: "Dell",
        contactName: "John AA",
        designation: "Executive Group President",
        zone: "EURCE",
        location: "Zurich, Switzerland",
        spoc: "Albert Flores",
        requester: "CVK",
        objective: "Lorem Ipsum text",
        remarks: "Lorem Ipsum text",
        status: "Approved",
        meetingDate: "15-Jan-2026",
      },
      {
        id: 2,
        customerName: "AAE",
        contactName: "Jim CC",
        designation: "Chief Executive Officer",
        zone: "EURUK",
        location: "London, UK",
        spoc: "Kate DD",
        requester: "CVK",
        objective: "Lorem Ipsum text",
        remarks: "Lorem Ipsum text",
        status: "Proposed",
        meetingDate: "15-Jan-2026",
      },
      {
        id: 3,
        customerName: "AAE",
        contactName: "Jim CC",
        designation: "Chief Executive Officer",
        zone: "EURCE",
        location: "Amsterdam, Netherlands",
        spoc: "Cameron Williamson",
        requester: "Pawan",
        objective: "Lorem Ipsum text",
        remarks: "Lorem Ipsum text",
        status: "Declined",
        meetingDate: "15-Jan-2026",
      },
    ],
      showModal: false,
  selectedRow: null,
    currentPage: 1,
  pageSize: 10,
  remarks: ""
  };
  handleEdit = (item) => {
     let formattedDate = item.meetingDate;
  if (formattedDate) {
    const d = new Date(formattedDate);
    if (!isNaN(d.getTime())) {
      formattedDate = d.toISOString().split("T")[0]; // YYYY-MM-DD
    }
  }
  this.setState({
    showModal: true,
    selectedRow: {
      ...item,
      meetingDate: formattedDate,
    },
  });
};
handleModalChange = (e) => {
  const { name, value } = e.target;

  this.setState((prev) => ({
    selectedRow: {
      ...prev.selectedRow,
      [name]: value,
    }
  }));
};
getPaginatedData = () => {
  const { data, currentPage, pageSize } = this.state;

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  return data.slice(startIndex, endIndex);
};

changePage = (page) => {
  this.setState({ currentPage: page });
};

changePageSize = (e) => {
  this.setState({
    pageSize: Number(e.target.value),
    currentPage: 1, // reset
  });
};
  handleModalSave = () => {
  const updated = this.state.data.map((row) =>
    row.id === this.state.selectedRow.id
      ? this.state.selectedRow
      : row
  );

  this.setState({
    data: updated,
    showModal: false,
    selectedRow: null,
  });
};
closeModal = () => {
  this.setState({ showModal: false, selectedRow: null });
};
  handleDelete = (id) => {
    const updated = this.state.data.filter((row) => row.id !== id);
    this.setState({ data: updated });
  };
renderMeetingDate = (item) => {
  
  if (item.status === "Declined") {
    return <span className="no-date">—</span>;
  }


  return (
    <input
      type="date"
      value={this.formatDateToInput(item.meetingDate)}
      onChange={(e) => this.handleDateChange(item.id, e.target.value)}
      className="meeting-date-input"
    />
  );
};
handleDateChange = (id, newDate) => {
  const updatedData = this.state.data.map((row) =>
    row.id === id ? { ...row, meetingDate: newDate } : row
  );

  this.setState({ data: updatedData });
};
formatDateToInput = (dateString) => {
  if (!dateString) return "";

  const date = new Date(dateString);
  if (isNaN(date)) return "";

  return date.toISOString().split("T")[0]; // yyyy-mm-dd
};
 

  renderActions = (item) => {
    if (item.status === "Approved") {
      return (
        <div className="action-icons">
          <FaEdit
            className="icon edit"
            onClick={() => this.handleEdit(item)}
          />
        </div>
      );
    }

    return (
      <div className="action-icons">
        <FaCheckCircle className="icon approve" />
        <FaTimesCircle className="icon reject" />
        <FaEdit
          className="icon edit"
          onClick={() => this.handleEdit(item)}
        />
          <FaTrash
        className="icon delete"
        onClick={() => this.handleDelete(item.id)}
      />
      </div>
    );
  };
  render() {
    return (
      <>
      <div className="table-container table-responsive">
        <table className="customer-table ">
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Contact Name</th>
              <th>Designation</th>
              <th>Zone</th>
              <th>Location</th>
              <th>SPOC</th>
              <th>Requester</th>
              <th>Objective</th>
              <th>Remarks</th>
              <th>Status</th>
              <th>Meeting Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {this.state.data.map((item) => (
              <tr key={item.id}>
                <td>{item.customerName}</td>
                <td>{item.contactName}</td>
                <td>{item.designation}</td>
                <td>{item.zone}</td>
                <td>{item.location}</td>
                <td>{item.spoc}</td>
                <td>{item.requester}</td>
                <td>{item.objective}</td>
                <td>{item.remarks}</td>

                <td
                  className={
                    item.status === "Approved"
                      ? "green"
                      : item.status === "Declined"
                      ? "red"
                      : "orange"
                  }
                >
                  {item.status}
                </td>

                 <td>{this.renderMeetingDate(item)}</td>

                <td>{this.renderActions(item)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
{/* PAGINATION */}
<div className="pagination-container">

  {/* Showing entries */}
  <div className="showing-text">
    Showing {(this.state.currentPage - 1) * this.state.pageSize + 1}
    {" "}to{" "}
    {Math.min(this.state.currentPage * this.state.pageSize, this.state.data.length)}
    {" "}of{" "}
    {this.state.data.length} entries
  </div>

  {/* Page size dropdown */}
  <select
    className="page-size"
    value={this.state.pageSize}
    onChange={this.changePageSize}
  >
    <option value={10}>10</option>
    <option value={25}>25</option>
    <option value={50}>50</option>
  </select>

  {/* Page buttons */}
  <div className="pagination-buttons">
    {/* Prev */}
    <button
      disabled={this.state.currentPage === 1}
      onClick={() => this.changePage(this.state.currentPage - 1)}
    >
      {"<"}
    </button>

    {/* Page numbers */}
    {Array.from(
      { length: Math.ceil(this.state.data.length / this.state.pageSize) },
      (_, i) => i + 1
    ).map((num) => (
      <button
        key={num}
        className={num === this.state.currentPage ? "active" : ""}
        onClick={() => this.changePage(num)}
      >
        {num}
      </button>
    ))}

    <button
      disabled={
        this.state.currentPage ===
        Math.ceil(this.state.data.length / this.state.pageSize)
      }
      onClick={() => this.changePage(this.state.currentPage + 1)}
    >
      {">"}
    </button>
  </div>
</div>

<div className="form-group mt-3">
  <label className="form-label">Remarks</label>

  <div style={{ display: "flex", justifyContent: "flex-end", fontSize: 12 }}>
    ({this.state.remarks.length}/500)
  </div>

  <textarea
    className="form-control"
    placeholder="Type Here..."
    maxLength={500}
    rows={4}
    value={this.state.remarks}
    onChange={(e) => this.setState({ remarks: e.target.value })}
    style={{ resize: "none" }}
  ></textarea>
</div>



      {this.state.showModal && (
  <div className="modal fade show d-block" tabIndex="-1">
    <div className="modal-dialog modal-lg">
      <div className="modal-content">

        <div className="modal-header">
          <h5 className="modal-title">Edit Row</h5>
          <button type="button" className="btn-close" onClick={this.closeModal}></button>
        </div>

        <div className="modal-body">

          <div className="row g-3">

            <div className="col-6">
              <label>Customer Name</label>
              <input
                type="text"
                className="form-control"
                name="customerName"
                value={this.state.selectedRow.customerName}
                onChange={this.handleModalChange}
              />
            </div>

            <div className="col-6">
              <label>Contact Name</label>
              <input
                type="text"
                className="form-control"
                name="contactName"
                value={this.state.selectedRow.contactName}
                onChange={this.handleModalChange}
              />
            </div>

            <div className="col-6">
              <label>Status</label>
              <select
                name="status"
                className="form-control"
                value={this.state.selectedRow.status}
                onChange={this.handleModalChange}
              >
                <option>Approved</option>
                <option>Proposed</option>
                <option>Declined</option>
              </select>
            </div>

            <div className="col-6">
              <label>Meeting Date</label>
              <input
                type="date"
                className="form-control"
                name="meetingDate"
                value={this.state.selectedRow.meetingDate}
                onChange={this.handleModalChange}
                disabled={this.state.selectedRow.status === "Declined"}
              />
            </div>

          </div>

        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={this.closeModal}>
            Cancel
          </button>

          <button className="btn btn-primary" onClick={this.handleModalSave}>
            Save
          </button>
        </div>

      </div>
    </div>
  </div>
)}
 </>
    );
  }
}

export default TableComponent;

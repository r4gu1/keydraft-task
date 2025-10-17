import React, { useState, useEffect } from "react";
import "./MastersPage.css";
import Navbar from "./Navbar/Navbar";

// API base URL (use REACT_APP_API_BASE in .env for CRA, fallback to localhost:5001)
const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5001';

function emptyBank() {
  return { accountNumber: "", holderName: "" };
}

function MastersPage() {
  const [query, setQuery] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [branches, setBranches] = useState([]);

  const [form, setForm] = useState({
    branchCode: "",
    branchName: "",
    ifsc: "",
    address: "",
    pincode: "",
    street: "",
    state: "",
    city: "",
    banks: [emptyBank()],
  });
  const [editingId, setEditingId] = useState(null);

  function openModal() {
    setForm({
      branchCode: "",
      branchName: "",
      ifsc: "",
      address: "",
      pincode: "",
      street: "",
      state: "",
      city: "",
      banks: [emptyBank()],
    });
    setShowModal(true);
  }

  function openEditModal(branch) {
    setEditingId(branch.id || branch._id);
    setForm({
      branchCode: branch.branchCode || "",
      branchName: branch.branchName || "",
      ifsc: branch.ifsc || "",
      address: branch.address || "",
      pincode: branch.pincode || "",
      street: branch.street || "",
      state: branch.state || "",
      city: branch.city || "",
      banks: (branch.banks && branch.banks.length) ? branch.banks : [emptyBank()],
    });
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
  }

  function updateBank(index, key, value) {
    setForm((f) => {
      const banks = f.banks.map((b, i) => (i === index ? { ...b, [key]: value } : b));
      return { ...f, banks };
    });
  }

  function addBankRow() {
    setForm((f) => ({ ...f, banks: [...f.banks, emptyBank()] }));
  }

  function removeBankRow(index) {
    setForm((f) => ({ ...f, banks: f.banks.filter((_, i) => i !== index) }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.branchCode || !form.branchName) {
      alert("Please enter branch code and name");
      return;
    }
    if (editingId) {
      
  fetch(`${API_BASE}/api/branches/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
        .then((r) => {
          if (!r.ok) throw new Error("Server error");
          return r.json();
        })
        .then((updated) => {
          setBranches((prev) => prev.map((b) => (b.id === editingId || b._id === editingId ? updated : b)));
          setShowModal(false);
          setEditingId(null);
        })
        .catch((err) => {
          console.error(err);
          alert('Update failed');
        });
      return;
    }

  fetch(`${API_BASE}/api/branches`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((r) => {
        if (!r.ok) return r.json().then(x=>{throw new Error(x.error || 'Server error')});
        return r.json();
      })
      .then((saved) => {
        setBranches((prev) => [saved, ...prev]);
        setShowModal(false);
      })
      .catch((err) => {
        console.error(err);
        alert('Save failed: ' + err.message);
      });
  }

  function handleDelete(id) {
    if (!window.confirm('Delete this branch?')) return;
  fetch(`${API_BASE}/api/branches/${id}`, { method: 'DELETE' })
      .then((r) => {
        if (!r.ok) throw new Error('Delete failed');
        return r.json();
      })
      .then(() => setBranches((prev) => prev.filter((b) => b._id !== id && b.id !== id)))
      .catch((err) => { console.error(err); alert('Delete failed'); });
  }

  const filtered = branches.filter((b) => {
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      (b.branchName || "").toLowerCase().includes(q) ||
      (b.branchCode || "").toLowerCase().includes(q) ||
      ((b.city || "") + " " + (b.street || "")).toLowerCase().includes(q)
    );
  });

  useEffect(() => {
    
  fetch(`${API_BASE}/api/branches`)
      .then((r) => r.json())
      .then((data) => setBranches(data))
      .catch((err) => console.warn("Failed to load branches from server, using local state", err));
  }, []);

  return (
    <div className="app-layout" style={{ display: "flex", minHeight: "100vh" }}>
      <Navbar />

      <main style={{ flex: 1, padding: "22px 26px" }}>
        <div className="masters-container">
      <header className="masters-header">
        <div>
          <h2>Branch</h2>
        </div>

        <div className="masters-controls">
          <button className="primary-btn" onClick={openModal} title="Add">
            + Add
          </button>

          <div className="search-wrap">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
            />
          </div>
        </div>
      </header>

      <div className="masters-table-wrap">
        <table className="masters-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Branch Name</th>
              <th>Branch Code</th>
              <th>Branch Short Name</th>
              <th>Locality</th>
              <th>City</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: "center", padding: "20px" }}>
                  No branches.
                </td>
              </tr>
            ) : (
              filtered.map((b, idx) => (
                <tr key={b.id || b._id}>
                  <td>{idx + 1}</td>
                  <td>{b.branchName}</td>
                  <td>{b.branchCode}</td>
                  <td>{b.branchName ? b.branchName.split(" ").slice(0,2).map(w=>w[0]).join("") : ""}</td>
                  <td>{b.street || b.address}</td>
                  <td>{b.city}</td>
                  <td style={{ textAlign: 'right' }}>
                    <button className="secondary-btn" onClick={()=>openEditModal(b)} style={{marginRight:8}}>Edit</button>
                    <button className="remove-btn" onClick={()=>handleDelete(b._id || b.id)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Add Branch</h3>

            <form onSubmit={handleSubmit} className="branch-form">
              <section className="form-section">
                <h4>Branch Details</h4>
                <div className="row">
                  <label>
                    Branch Code
                    <input value={form.branchCode} onChange={(e)=>setForm(f=>({...f,branchCode:e.target.value}))} />
                  </label>
                  <label>
                    Branch Name
                    <input value={form.branchName} onChange={(e)=>setForm(f=>({...f,branchName:e.target.value}))} />
                  </label>
                </div>

                <div className="row">
                  <label>
                    IFSC
                    <input value={form.ifsc} onChange={(e)=>setForm(f=>({...f,ifsc:e.target.value}))} />
                  </label>
                  <label>
                    Pincode
                    <input value={form.pincode} onChange={(e)=>setForm(f=>({...f,pincode:e.target.value}))} />
                  </label>
                </div>

                <label>
                  Address
                  <input value={form.address} onChange={(e)=>setForm(f=>({...f,address:e.target.value}))} />
                </label>

                <div className="row">
                  <label>
                    Street
                    <input value={form.street} onChange={(e)=>setForm(f=>({...f,street:e.target.value}))} />
                  </label>
                  <label>
                    State
                    <input value={form.state} onChange={(e)=>setForm(f=>({...f,state:e.target.value}))} />
                  </label>
                  <label>
                    City
                    <input value={form.city} onChange={(e)=>setForm(f=>({...f,city:e.target.value}))} />
                  </label>
                </div>
              </section>

              <section className="form-section">
                <h4>Bank Details</h4>
                <div className="bank-rows">
                  {form.banks.map((b, i) => (
                    <div className="bank-row" key={i}>
                      <input
                        placeholder="Account number"
                        value={b.accountNumber}
                        onChange={(e)=>updateBank(i, "accountNumber", e.target.value)}
                      />
                      <input
                        placeholder="Holder name"
                        value={b.holderName}
                        onChange={(e)=>updateBank(i, "holderName", e.target.value)}
                      />
                      <button type="button" className="remove-btn" onClick={()=>removeBankRow(i)}>
                        Remove
                      </button>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 8 }}>
                  <button type="button" className="secondary-btn" onClick={addBankRow}>
                    + Add Bank
                  </button>
                </div>
              </section>

              <div className="form-actions">
                <button type="button" className="secondary-btn" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="primary-btn">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
        </div>
      </main>
    </div>
  );
}

export default MastersPage;

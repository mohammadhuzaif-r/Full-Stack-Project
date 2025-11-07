import React, { useState, useEffect } from "react";
import { FiX } from "react-icons/fi";
import { Country, State, City } from "country-state-city";
import "./CustomComponents.css";

function CustomComponents({
  isOpen = false,
  onClose = () => {},
  onCreate = () => {},
  initialData = null,
  onUpdate = () => {},
}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    state: "",
    city: "",
    password: "",
    confirmPassword: "",
    organization: "",
    role: "",
    avatarName: "",
    cvName: "",
  });

  const [countries, setCountries] = useState([]);
  const [statesList, setStatesList] = useState([]);
  const [citiesList, setCitiesList] = useState([]);

  useEffect(() => {
    if (initialData) setForm((s) => ({ ...s, ...initialData }));
    else
      setForm({
        name: "",
        email: "",
        phone: "",
        country: "",
        state: "",
        city: "",
        password: "",
        confirmPassword: "",
        organization: "",
        role: "",
        avatarName: "",
        cvName: "",
      });
  }, [initialData, isOpen]);

  useEffect(() => {
    const all = Country.getAllCountries();
    setCountries(all || []);
  }, []);

  useEffect(() => {
    if (form.country) {
      const list = State.getStatesOfCountry(form.country);
      setStatesList(list || []);
    } else {
      setStatesList([]);
    }
    setForm((s) => ({ ...s, state: "", city: "" }));
    setCitiesList([]);
  }, [form.country]);

  useEffect(() => {
    if (form.country && form.state) {
      const list = City.getCitiesOfState(form.country, form.state);
      setCitiesList(list || []);
    } else {
      setCitiesList([]);
    }
    setForm((s) => ({ ...s, city: "" }));
  }, [form.state, form.country]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      const fileName = files[0] ? files[0].name : "";
      setForm((s) => ({ ...s, [name]: fileName }));
      return;
    }
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleCreate = () => {
    const { name, email, password, confirmPassword, role } = form;

    if (!name || !email || !password || !role) {
      alert("Please fill all required fields");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const payload = { ...form };
    if (initialData) onUpdate(payload);
    else onCreate(payload);

    setForm({
      name: "",
      email: "",
      phone: "",
      country: "",
      state: "",
      city: "",
      password: "",
      confirmPassword: "",
      organization: "",
      role: "",
      avatarName: "",
      cvName: "",
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{initialData ? "Edit User" : "Add User"}</h2>
          <button className="close-btn" onClick={onClose}>
            <FiX size={24} />
          </button>
        </div>

        <div className="modal-body">
          <form className="form-grid">
            <div className="form-group">
              <label>
                Name <span className="required">*</span>
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                type="text"
                required
              />
            </div>

            <div className="form-group">
              <label>
                Email <span className="required">*</span>
              </label>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                type="email"
                required
              />
            </div>

            <div className="form-group">
              <label>
                Phone <span className="required">*</span>
              </label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                type="tel"
                required
                className={!form.phone ? "error" : ""}
              />
              {!form.phone && (
                <small className="error-text">Phone is required</small>
              )}
            </div>

            <div className="form-group">
              <label>
                Country <span className="required">*</span>
              </label>
              <select
                name="country"
                value={form.country}
                onChange={handleChange}
              >
                <option value="">Select country</option>
                {countries.map((c) => (
                  <option key={c.isoCode} value={c.isoCode}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>
                State <span className="required">*</span>
              </label>
              <select
                name="state"
                value={form.state}
                onChange={handleChange}
              >
                <option value="">Select state</option>
                {statesList.map((s) => (
                  <option key={s.isoCode} value={s.isoCode}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>
                City <span className="required">*</span>
              </label>
              <select name="city" value={form.city} onChange={handleChange}>
                <option value="">Select city</option>
                {citiesList.map((ct) => (
                  <option key={ct.name} value={ct.name}>
                    {ct.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>
                Password <span className="required">*</span>
              </label>
              <input
                name="password"
                value={form.password}
                onChange={handleChange}
                type="password"
              />
            </div>

            <div className="form-group">
              <label>
                Confirm Password <span className="required">*</span>
              </label>
              <input
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                type="password"
              />
            </div>

            <div className="form-group">
              <label>
                Organization <span className="required">*</span>
              </label>
              <input
                name="organization"
                value={form.organization}
                onChange={handleChange}
                type="text"
              />
            </div>

            <div className="form-group">
              <label>
                Role <span className="required">*</span>
              </label>
              <select name="role" value={form.role} onChange={handleChange}>
                <option value="">Select role</option>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div className="form-group">
              <label>Avatar (optional)</label>
              <div className="file-upload">
                <input
                  type="file"
                  name="avatarName"
                  onChange={handleChange}
                />
                <span>{form.avatarName || "No file chosen"}</span>
              </div>
            </div>

            <div className="form-group">
              <label>Upload CV (optional)</label>
              <div className="file-upload">
                <input type="file" name="cvName" onChange={handleChange} />
                <span>{form.cvName || "No file chosen"}</span>
              </div>
            </div>
          </form>
        </div>
        <div className="modal-footer">
          <button className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
          <button className="create-btn" onClick={handleCreate}>
            {initialData ? "Update" : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default CustomComponents;

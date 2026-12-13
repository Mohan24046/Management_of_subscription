
import { useState } from "react";
import { addSubscription } from "./service/subscriptionservice.js";
import "./Tempsublist.css";

function Tempsublist() {

  const [formData, setFormData] = useState({
    subscription_name: "",
    amount: "",
    starting_date: "",
    validity_value: "",
    validity_type: "Months",
    validity_months: "",
    end_date: ""
  });

  const [loading, setLoading] = useState(false);

  // Convert Year into Months and calculate End Date
  const calculateEndDate = (startDate, totalMonths) => {
    if (!startDate || !totalMonths || Number(totalMonths) < 1) {
      return "";
    }

    const date = new Date(startDate + "T00:00:00");
    const originalDay = date.getDate();

    date.setDate(1);
    date.setMonth(date.getMonth() + Number(totalMonths));

    const lastDay = new Date(
      date.getFullYear(),
      date.getMonth() + 1,
      0
    ).getDate();

    date.setDate(Math.min(originalDay, lastDay));

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      const updatedData = {
        ...prev,
        [name]: value
      };

      const validityValue = Number(updatedData.validity_value);

      const totalMonths =
        updatedData.validity_type === "Years"
          ? validityValue * 12
          : validityValue;

      updatedData.validity_months =
        updatedData.validity_value && validityValue > 0
          ? totalMonths
          : "";

      updatedData.end_date = calculateEndDate(
        updatedData.starting_date,
        updatedData.validity_months
      );

      return updatedData;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (
      !formData.subscription_name ||
      !formData.amount ||
      !formData.starting_date ||
      !formData.validity_value ||
      !formData.end_date
    ) {
      alert("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);

      // Send only fields required by Django model
      const finalData = {
        subscription_name: formData.subscription_name,
        amount: Number(formData.amount),
        starting_date: formData.starting_date,
        validity_months: Number(formData.validity_months),
        end_date: formData.end_date
      };

      const response = await addSubscription(finalData);

      alert("Subscription Added Successfully!");

      console.log("Saved Data:", response);

      setFormData({
        subscription_name: "",
        amount: "",
        starting_date: "",
        validity_value: "",
        validity_type: "Months",
        validity_months: "",
        end_date: ""
      });

    } catch (error) {
      console.error("Submit Error:", error);
      alert("Failed to add subscription: " + error.message);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="subscription-form-container">
      <div className="subscription-form-card">
        <div className="form-heading">
          <span>New record</span>
          <h2>Add Subscription</h2>
        </div>

        <form className="subscription-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="subscription_name">Subscription Name</label>
            <input
              id="subscription_name"
              type="text"
              name="subscription_name"
              className="form-control"
              value={formData.subscription_name}
              onChange={handleChange}
              placeholder="Enter subscription name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="amount">Amount</label>
            <input
              id="amount"
              type="number"
              name="amount"
              className="form-control"
              value={formData.amount}
              onChange={handleChange}
              placeholder="Enter amount"
              min="0.01"
              step="0.01"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="starting_date">Starting Date</label>
            <input
              id="starting_date"
              type="date"
              name="starting_date"
              className="form-control"
              value={formData.starting_date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Validity</label>
            <div className="validity-row">

              <input
                type="number"
                name="validity_value"
                className="form-control"
                value={formData.validity_value}
                onChange={handleChange}
                placeholder="Enter validity"
                min="1"
                required
              />

              <select
                name="validity_type"
                className="form-control"
                value={formData.validity_type}
                onChange={handleChange}
              >
                <option value="Months">Months</option>
                <option value="Years">Years</option>
              </select>

            </div>
          </div>

          <div className="form-group">
            <label htmlFor="end_date">End Date</label>
            <input
              id="end_date"
              type="date"
              name="end_date"
              className="form-control"
              value={formData.end_date}
              readOnly
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="save-btn" disabled={loading}>
              {loading ? "Saving..." : "Submit Subscription"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Tempsublist;

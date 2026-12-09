import { useState } from "react";
import PropTypes from "prop-types";
import "./GroceryItemForm.css";
import ProductSelect from "./ProductSelect.jsx";

function GroceryItemForm({ onAdd }) {
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (!name) {
      setError("Choose a product.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      await onAdd(name);
      setName("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="grocery-form" onSubmit={handleSubmit}>
      <label htmlFor="grocery-item-name" className="grocery-form__label">
        Add an item to your list
      </label>
      <div className="grocery-form__row">
        <ProductSelect
          id="grocery-item-name"
          value={name}
          onChange={setName}
          disabled={saving}
        />
        <button type="submit" disabled={saving}>
          {saving ? "Adding…" : "Add to list"}
        </button>
      </div>
      {error && (
        <p className="grocery-form__error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

GroceryItemForm.propTypes = {
  onAdd: PropTypes.func.isRequired,
};

export default GroceryItemForm;

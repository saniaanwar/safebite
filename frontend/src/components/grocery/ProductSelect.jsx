import PropTypes from "prop-types";
import { GROCERY_PRODUCTS } from "./products.js";

function ProductSelect({ id, value, onChange, disabled }) {
  return (
    <select
      id={id}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      disabled={disabled}
      required
    >
      <option value="">Choose a product</option>
      {Object.entries(GROCERY_PRODUCTS).map(([category, products]) => (
        <optgroup key={category} label={category}>
          {Object.keys(products).map((product) => (
            <option key={product} value={product}>
              {product}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}

ProductSelect.propTypes = {
  id: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};

export default ProductSelect;

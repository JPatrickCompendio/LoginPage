import React from "react";

function InputField({ label, type, placeholder, value, onChange }) {
    return (
        <div className="form-group">
            <label>{label}</label>
            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required
            />
        </div>
    );
}

export default InputField;

// ===== Capa Components: campo de formulario reutilizable =====
function FormField({ label, type = "text", value, onChange, placeholder, min }) {
    return (
        <label>
            {label}
            <input
                type={type}
                value={value}
                min={min}
                placeholder={placeholder}
                onChange={(e) => onChange(e.target.value)}
            />
        </label>
    )
}

export default FormField

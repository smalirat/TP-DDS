import "./Input.css";

export function Checkbox({ checked, name, className, id, onChange, value }) {
  return (
    <input
      checked={checked}
      value={value}
      name={name}
      onChange={onChange}
      type="checkbox"
      className={`${className} input`}
      id={id}
    />
  );
}

export function Password({ className, value, placeholder, id, onChange }) {
  return (
    <input
      type="password"
      placeholder={placeholder}
      className={`${className} input`}
      id={id}
      value={value}
      onChange={(e) => {
        console.log(`Input ${id} cambiado a:`, e.target.value);
        onChange && onChange(e);
      }}
    />
  );
}

export function Label({ className, content, forId = null }) {
  return (
    <label htmlFor={forId} className={className}>
      {content}
    </label>
  );
}

export function Date({ className, id, onChange }) {
  return <input type="date" className={`${className} input`} id={id} onChange={onChange} />;
}

export function Text({ className, value, placeholder, id, onChange }) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      className={`${className} input`}
      id={id}
      value={value}
      onChange={(e) => {
        console.log(`Input ${id} cambiado a:`, e.target.value);
        onChange && onChange(e);
      }}
    />
  );
}

export function Number({ className, value, placeholder, id, onChange, min,max }) {
  return (
    <input
      type="number"
      placeholder={placeholder}
      className={`${className} input`}
      id={id}
      value={value}
      onChange={(e) => {
        console.log(`Input ${id} cambiado a:`, e.target.value);
        onChange && onChange(e);
      }}
      min={min}
      max={max}
    />
  );
}

export function RadioButton({ className, content, group }) {
  return (
    <div className="radio">
      <input
        type="radio"
        id={content}
        name={group}
        className={`${className} input`}
      />
      <Label forId={content} content={content} />
    </div>
  );
}

export function CheckboxLabel({ checked, className, content, onChange, name }) {
  return (
    <div className={`checkbox-label ${className}`}>
      <Checkbox
        checked={checked}
        value={content}
        name={name}
        className={className}
        id={content}
        onChange={onChange}
      ></Checkbox>
      <Label content={content} forId={content} className={className}></Label>
    </div>
  );
}

export function RadioButtonSection({ className, children }) {
  return <fieldset className={className}>{children}</fieldset>;
}

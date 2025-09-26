import style from '../styleComponent/Field.module.css'
const SelectField = ({ label, icon, id, name, value, onChange, options }) => (
  <div className={style.field}>
    <label htmlFor={id}>
      <i className="icon">{icon}</i>{label}
    </label>
    <select id={id} name={name} value={value} onChange={onChange}>
      <option value="">Choose Here</option>
      {options.map((opt, idx) => (                                         
        <option key={idx} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  </div>
);

export default SelectField;

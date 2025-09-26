import styles from '../styleComponent/Field.module.css'
const InputField = ({ label, icon, type = "text", id, name, value, onChange }) => (   /*Functional react component receiving props via object declaration*/
  <div className={styles.field}>
    <label htmlFor={id}>
      <i className="icon">{icon}</i>{label}
    </label>
    <input
      type={type}
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={type === "text" ? `Enter ${label.toLowerCase()}` : ""}
    />
  </div>
);

export default InputField;

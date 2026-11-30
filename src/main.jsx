/* eslint-disable react/prop-types */
const Input = ({handleChange, hint, value}) => {
  return (
    <div className="input">
      <label htmlFor="input" >
        {hint}
      </label>
      <input
        type="text"
        id="input"
        value={value}
        onChange={handleChange}
      />
    </div>
  );
};

export default Input;

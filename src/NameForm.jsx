import React, { useState } from "react";
import { useId } from "react";

const NameForm = () => {
  const inputId = useId();
  const [name, setName] = useState("");
  function handleChange(e) {
    setName(e.target.value);
  }
  function handleSubmit(e) {
    e.preventDefault();
    console.log(name);
  }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h2>Форма</h2>
        <label htmlFor={inputId}>Введите имя:</label>
        <input type="text" id={inputId} onChange={handleChange} />
        <button>Отправить</button>
      </form>
      <p>Ваше имя: {name}</p>
    </div>
  );
};

export default NameForm;

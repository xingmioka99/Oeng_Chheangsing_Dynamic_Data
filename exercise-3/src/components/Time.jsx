function Time() {
  const now = new Date();

  return (
    <>
      <h2>The date now is:</h2>
      <p>{now.toLocaleTimeString()}</p>
    </>
  );
}

export default Time;

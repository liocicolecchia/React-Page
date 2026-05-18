function Tabs({ buttons, text, buttonsContainer = "menu" }) {
  const ButtonsContainer = buttonsContainer;
  return (
    <>
      <ButtonsContainer>{buttons}</ButtonsContainer>
      {text}
    </>
  );
}

export default Tabs;

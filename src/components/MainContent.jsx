import Card from "./Card";

function MainContent(props) {
  return (
    <main className="main">
      <h2>{props.subtitle}</h2>
      {props.children}
    </main>
  );
}

export default MainContent;

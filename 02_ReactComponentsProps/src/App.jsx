import { useState } from "react";
import UserCard from "./components/UserCard";
import Button from "./components/Button";
import ChildrenCard from "./components/ChildrenCard";
import "./App.css";

function Greeting(props) {
  return <h1>Hello {props.name}</h1>;
}

function Greeting2({ name }) {
  // destrukturiranje propsa u ovaj objekt (novije, ali isto)
  return <h1>Hello {name}</h1>;
}

function Header() {
  return (
    <header>
      <h1>My Application</h1>
    </header>
  );
}

function Footer() {
  return (
    <footer>
      <p>Copyright 2026</p>
    </footer>
  );
}

function App() {
  //  const [count, setCount] = useState(0);

  return (
    <>
      <Header />
      <Greeting name="Pol" />
      <Greeting name="Sara" />
      <Greeting name="Marko" />
      <hr />
      <UserCard name="Marko" age={37} />
      <UserCard name="Sara" age={35} />
      <UserCard name="Pol" age={48} />
      <hr />
      <Button />
      <Button label="Submit" />
      <Button label="Submit" variant="danger" />
      <Button label="Submit" variant="warning" />
      <ChildrenCard>
        <h2>Child 1</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam ipsa
          labore aliquam a neque? Beatae obcaecati animi pariatur nostrum, iure
          neque necessitatibus nam quasi omnis, a corrupti consequuntur magnam
          magni?
        </p>
        <Button />
      </ChildrenCard>
      <ChildrenCard>
        <ul>
          <li>List item 1</li>
          <li>List item 2</li>
          <li>List item 3</li>
        </ul>
      </ChildrenCard>
      <Footer />
    </>
  );
}

export default App;

import "./App.scss";
import Input from "./components/Input";

function App() {
  return (
    <div className="app">
      <header className="app__header">
        <h1>OSS Assessment Toolkit</h1>
      </header>
      <main>
        <Input />
      </main>
    </div>
  );
}

export default App;

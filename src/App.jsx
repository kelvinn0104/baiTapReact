import "./App.css";
import Book from "./Book";

const myBooks = ["Sach hay", "Sach giao khoa", "Sach truyen tranh"];
function App() {
  return (
    <>
      <h1>Danh sach Sach yeu thich</h1>
      <ul>
        {myBooks.map((book, index) => (
          <Book key={index} title={book} />
        ))} 
      </ul>
    </>
  );
}

export default App;

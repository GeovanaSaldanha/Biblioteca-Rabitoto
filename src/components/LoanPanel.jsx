export default function LoanPanel({ borrowedBooks, onReturn }) {
  return (
    <section>
      <h2>Empréstimos ativos</h2>
      {borrowedBooks.length === 0 ? (
        <p>Nenhum empréstimo ativo.</p>
      ) : (
        <ul>
          {borrowedBooks.map((book) => (
            <li key={book.id}>
              <h3>{book.title}</h3>
              <p>Autor: {book.author}</p>
              <button
                type="button"
                onClick={() => onReturn(book.id)}
              >
                Devolver
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
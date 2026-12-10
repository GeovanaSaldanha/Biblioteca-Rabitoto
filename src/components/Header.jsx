import { Button } from "@/components/ui/button";
function Header({libraryName, handleToggleTheme, isDarkMode, borrowedBooks }){
    return(
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
                  <h1 className="text-3xl font-bold text-pink-600">
                    {libraryName}
                  </h1>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleToggleTheme}
                    aria-pressed={isDarkMode}
                  >
                    {isDarkMode ? "Ativar tema claro" : "Ativar tema escuro"}
                  </Button>
                <p className="mb-4 font-medium">
                  Empréstimos ({borrowedBooks.length})
                </p>
                </header>
    )
}
export default Header;
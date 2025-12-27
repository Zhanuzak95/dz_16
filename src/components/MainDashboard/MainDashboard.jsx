import { useState } from "react";
import BoardCard from "../BoardCard/BoardCard";

function MainDashboard() {
  const [boards, setBoards] = useState([
    {
      id: 1,
      title: "Учебная доска",
      description: "Задания по React",
      createdAt: "2025-03-15",
    },
  ]);

  const addBoard = () => {
    const newBoard = {
      id: Date.now(),
      title: "Новая доска",
      description: "Описание доски",
      createdAt: new Date().toISOString().split("T")[0],
    };

    setBoards([...boards, newBoard]);
  };

  const deleteBoard = (id) => {
    setBoards(boards.filter((board) => board.id !== id));
  };

  return (
    <div className="p-4 min-h-screen bg-gradient-to-br from-gray-900 to-slate-900">
      {/* Заголовок и кнопка */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Mock-доски
          </h1>
          <p className="text-gray-400">
            Количество досок: {boards.length}
          </p>
        </div>
        
        <button
          onClick={addBoard}
          className="
            mt-4 sm:mt-0
            px-6 py-3 
            bg-gradient-to-r from-blue-600 to-indigo-600 
            text-white font-medium
            rounded-lg
            hover:from-blue-700 hover:to-indigo-700
            active:scale-95
            transition-all duration-200
            flex items-center gap-2
            shadow-lg hover:shadow-xl
          "
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Добавить доску
        </button>
      </div>

      {/* Сетка карточек */}
      {boards.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {boards.map((board) => (
            <BoardCard
              key={board.id}
              board={board}
              onDelete={() => deleteBoard(board.id)}
            />
          ))}
        </div>
      ) : (
        <div className="
          flex flex-col items-center justify-center 
          py-16 px-4 
          bg-slate-800/50 
          rounded-xl 
          border border-dashed border-gray-700
        ">
          <svg className="w-16 h-16 text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="text-xl font-medium text-gray-400 mb-2">
            Нет созданных досок
          </h3>
          <p className="text-gray-500 text-center max-w-md">
            Нажмите на кнопку "Добавить доску", чтобы создать первую доску
          </p>
        </div>
      )}
    </div>
  );
}

export default MainDashboard;
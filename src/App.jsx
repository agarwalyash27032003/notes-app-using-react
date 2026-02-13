import { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    const copyTask = [...task];

    copyTask.push({ title, details })

    setTask(copyTask)

    setTitle('')
    setDetails('')
  }


  const deleteNote = (idx) => {
    const copyTask = [...task];

    copyTask.splice(idx, 1)

    setTask(copyTask)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white flex flex-col items-center px-4 sm:px-6 py-8">

      {/* HEADER */}
      <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-8 text-center">
        Notes App 📝
      </h1>

      {/* FORM */}
      <form
        onSubmit={submitHandler}
        className="w-full max-w-2xl flex flex-col gap-4 sm:gap-5"
      >
        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="w-full px-4 sm:px-5 py-3 bg-gray-800 border border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition text-sm sm:text-base"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Write Details here"
          className="w-full px-4 sm:px-5 py-3 h-28 sm:h-32 bg-gray-800 border border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none text-sm sm:text-base"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />

        <button className="bg-indigo-600 hover:bg-indigo-700 transition-all active:scale-95 py-3 rounded-xl font-semibold shadow-lg shadow-indigo-900/30 text-sm sm:text-base">
          Add Note
        </button>
      </form>

      {/* NOTES SECTION */}
      <div className="w-full max-w-6xl m-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {task.length === 0 ? (
          <p className="text-gray-400 text-center col-span-full">
            No Notes Yet. Start Adding One! 🚀
          </p>
        ) : (
          task.map((elem, idx) => (
            <div
              key={idx}
              className="bg-gray-800 rounded-2xl p-5 shadow-xl hover:scale-[1.03] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-base sm:text-lg font-bold text-indigo-400 break-words">
                  {elem.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 mt-3 break-words">
                  {elem.details}
                </p>
              </div>

              <button
                onClick={() => deleteNote(idx)}
                className="mt-6 bg-red-600 hover:bg-red-700 transition-all active:scale-95 py-2 rounded-lg text-xs sm:text-sm font-semibold"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>

    </div>
  )



}

export default App